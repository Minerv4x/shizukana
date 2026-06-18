"use server"

import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { db } from "@/db"
import { animeAnilistCache, animeAnilistMapping } from "@/db/schema"

/* -------------------------------------------------------------------------- */
/*                                SAVE MAPPING                                */
/* -------------------------------------------------------------------------- */

export async function saveAnilistMapping(slug: string, anilistId: number) {
    const existing = await db.query.animeAnilistMapping.findFirst({
        where: eq(animeAnilistMapping.animeSlug, slug)
    })

    if (existing) {
        await db
            .update(animeAnilistMapping)
            .set({
                anilistId
            })
            .where(eq(animeAnilistMapping.animeSlug, slug))
    } else {
        await db.insert(animeAnilistMapping).values({
            animeSlug: slug,
            anilistId
        })
    }

    revalidatePath(`/anime/${slug}`)

    return {
        success: true
    }
}

/* -------------------------------------------------------------------------- */
/*                             FETCH ANILIST DATA                             */
/* -------------------------------------------------------------------------- */

export async function fetchAnilistById(anilistId: number) {
    const query = `
    query ($id: Int) {
      Media(id: $id, type: ANIME) {
        id

        title {
          romaji
          english
          native
        }

        description

        episodes
        status
        duration

        genres

        averageScore
        popularity

        season
        seasonYear

        startDate {
          year
          month
          day
        }

        endDate {
          year
          month
          day
        }

        coverImage {
          extraLarge
          large
          medium
          color
        }

        bannerImage

        trailer {
          id
          site
          thumbnail
        }

        streamingEpisodes {
          title
          thumbnail
          url
        }

        externalLinks {
          id
          site
          url
        }

        studios {
          edges {
            node {
              id
              name
            }
          }
        }

        characters {
          edges {
            role

            node {
              id

              name {
                full
              }

              image {
                large
              }
            }
          }
        }
        staff {
          edges {
            role

            node {
              id

              name {
                full
              }

              image {
                large
              }
            }
          }
        }
      }
    }
  `

    try {
        const res = await fetch("https://graphql.anilist.co", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                query,
                variables: {
                    id: anilistId
                }
            })
        })

        if (!res.ok) {
            return null
        }

        const data = await res.json()

        return data?.data?.Media ?? null
    } catch (error) {
        console.error("AniList Fetch Error:", error)

        return null
    }
}

/* -------------------------------------------------------------------------- */
/*                               GET CACHED DATA                              */
/* -------------------------------------------------------------------------- */

export async function getAnilistCached(anilistId: number) {
    const cache = await db.query.animeAnilistCache.findFirst({
        where: eq(animeAnilistCache.anilistId, anilistId)
    })

    const now = new Date()

    if (cache && cache.expiresAt && cache.expiresAt > now) {
        return cache.data
    }

    const freshData = await fetchAnilistById(anilistId)

    if (!freshData) {
        return cache?.data ?? null
    }

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 hari

    if (cache) {
        await db
            .update(animeAnilistCache)
            .set({
                data: freshData,
                updatedAt: new Date(),
                expiresAt
            })
            .where(eq(animeAnilistCache.anilistId, anilistId))
    } else {
        await db.insert(animeAnilistCache).values({
            anilistId,
            data: freshData,
            updatedAt: new Date(),
            expiresAt
        })
    }

    return freshData
}

/* -------------------------------------------------------------------------- */
/*                           REFRESH CACHE MANUALLY                           */
/* -------------------------------------------------------------------------- */
export async function deleteAnilistMapping(slug: string) {
    await db
        .delete(animeAnilistMapping)
        .where(eq(animeAnilistMapping.animeSlug, slug))

    revalidatePath(`/anime/${slug}`)

    return {
        success: true
    }
}
export async function refreshAnilistCache(anilistId: number) {
    const freshData = await fetchAnilistById(anilistId)

    if (!freshData) {
        return {
            success: false,
            message: "Failed to fetch AniList data"
        }
    }

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

    const cache = await db.query.animeAnilistCache.findFirst({
        where: eq(animeAnilistCache.anilistId, anilistId)
    })

    if (cache) {
        await db
            .update(animeAnilistCache)
            .set({
                data: freshData,
                updatedAt: new Date(),
                expiresAt
            })
            .where(eq(animeAnilistCache.anilistId, anilistId))
    } else {
        await db.insert(animeAnilistCache).values({
            anilistId,
            data: freshData,
            updatedAt: new Date(),
            expiresAt
        })
    }

    return {
        success: true,
        message: "AniList cache refreshed successfully"
    }
}
