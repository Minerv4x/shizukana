import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getAnilistCached } from "@/actions/anilist";
import { AnimeEpisodes } from "@/components/AnimeEpisodes";
import { AnimeHeader } from "@/components/AnimeHeader";
import { db } from "@/db";
import { animeAnilistMapping } from "@/db/schema";
import { AdminPanel } from "./admin-panel";

async function getAnimeData(slug: string) {
  const res = await fetch(`${process.env.API_LINK}/anime/${slug}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}
const anilist_query = `query ($search: String) {
  Media(
    search: $search
    type: ANIME
  ) {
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

    season
    seasonYear

    nextAiringEpisode {
      episode
      airingAt
      timeUntilAiring
    }

    studios {
      edges {
        node {
          id
          name
        }
      }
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

    characters {
      edges {
        node {
          id

          name {
            full
          }

          image {
            large
          }
        }

        role
      }
    }

    staff {
      edges {
        node {
          id

          name {
            full
          }

          image {
            large
          }
        }

        role
      }
    }
  }
}`;
async function getAniListById(id: number) {
  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: anilist_query,
      variables: { id },
    }),
  });

  const data = await res.json();
  return data?.data?.Media ?? null;
}

async function getAniListData(title: string) {
  const query = ``;
  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: anilist_query,
      variables: { search: title },
    }),
  });

  const data = await res.json();
  return data?.data?.Media ?? null;
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const seriesData = await getAnimeData(slug);

  if (!seriesData?.data) {
    return {
      title: "Anime Not Found",
    };
  }

  const anime = seriesData.data.details;

  const ogImage =
    anime.thumbnail ||
    anime.poster ||
    anime.image ||
    "https://cdn.discordapp.com/attachments/1119689717999484948/1340488352150982829/image.png";

  return {
    title: `Anime - ${anime.title}`,
    description:
      anime.synopsis ??
      anime.description ??
      "Stream and download anime episodes in high quality.",

    openGraph: {
      title: anime.title,
      description:
        anime.synopsis ??
        anime.description ??
        "Stream and download anime episodes in high quality.",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: anime.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: anime.title,
      description:
        anime.synopsis ??
        anime.description ??
        "Stream and download anime episodes in high quality.",
      images: [ogImage],
    },
  };
}
export default async function Page({ params }: any) {
  const { slug } = await params;

  if (!slug) notFound();

  const seriesData = await getAnimeData(slug);
  if (!seriesData?.data) notFound();

  const anime = seriesData.data.details;

  const mapping = await db.query.animeAnilistMapping.findFirst({
    where: eq(animeAnilistMapping.animeSlug, slug),
  });

  let anilistData = null;

  if (mapping?.anilistId) {
    anilistData = await getAnilistCached(mapping.anilistId);
  }

  if (!anilistData) {
    anilistData = await getAniListData(anime.japanese);
  }

  return (
    <div>
      <AdminPanel
        slug={slug}
        mapping={mapping}
        seriesData={seriesData}
        anilistData={anilistData}
      />

      <AnimeHeader anime={anime} anilistData={anilistData} />

      <AnimeEpisodes
        anime={anime}
        anilistData={anilistData}
        seriesData={seriesData}
      />
    </div>
  );
}
