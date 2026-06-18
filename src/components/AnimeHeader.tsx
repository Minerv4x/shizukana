import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger
} from "@/components/ui/hover-card"

type Props = {
    anime: any
    anilistData: any
}

export function AnimeHeader({ anime, anilistData }: Props) {
    const imageSrc = anilistData?.coverImage?.extraLarge || anime.poster || null
    function formatTimeUntil(seconds: number) {
        const days = Math.floor(seconds / 86400)
        const hours = Math.floor((seconds % 86400) / 3600)
        const minutes = Math.floor((seconds % 3600) / 60)

        return `${days}d ${hours}h ${minutes}m`
    }
    return (
        <div>
            {/* Banner */}
            {anilistData?.bannerImage && (
                <div className="absolute top-0 left-0 -z-10 h-[400px] w-full overflow-hidden">
                    <Image
                        src={anilistData.bannerImage}
                        alt={anime.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                </div>
            )}

            {/* HEADER */}
            <div className="container mx-auto px-4 py-6 pt-[150px]">
                <div className="flex flex-col gap-6 lg:flex-row">
                    {/* Poster */}
                    <div className="mx-auto w-[180px] shrink-0 lg:mx-0">
                        {imageSrc && (
                            <Image
                                src={imageSrc}
                                alt={anime.title}
                                width={450}
                                height={650}
                                priority
                                className="rounded-lg object-cover shadow-lg"
                            />
                        )}
                    </div>

                    {/* INFO */}
                    <div className="flex-1">
                        <h1 className="font-bold text-3xl">
                            {anilistData?.title?.romaji ||
                                anilistData?.title?.english ||
                                anilistData?.title?.native ||
                                anime.title}
                        </h1>

                        <p className="text-muted-foreground italic">
                            {anilistData?.title?.romaji}
                        </p>

                        <p className="text-muted-foreground italic">
                            {anilistData?.title?.native}
                        </p>

                        <div className="mt-3">
                            <span className="font-medium">
                                ⭐ {anilistData?.averageScore ?? "N/A"}/100
                            </span>
                        </div>

                        <div className="mt-3">
                            {anilistData?.nextAiringEpisode ? (
                                <>
                                    <HoverCard openDelay={10} closeDelay={100}>
                                        <HoverCardTrigger asChild>
                                            <Button variant="link">
                                                Airing
                                            </Button>
                                        </HoverCardTrigger>
                                        <HoverCardContent className="flex w-64 flex-col gap-0.5">
                                            <div className="font-semibold" />
                                            <div>
                                                {" "}
                                                Ep{" "}
                                                {
                                                    anilistData
                                                        .nextAiringEpisode
                                                        .episode
                                                }
                                                :{" "}
                                                {formatTimeUntil(
                                                    anilistData
                                                        .nextAiringEpisode
                                                        .timeUntilAiring
                                                )}
                                            </div>
                                        </HoverCardContent>
                                    </HoverCard>
                                </>
                            ) : (
                                <p className="text-muted-foreground">
                                    {anilistData?.status === "FINISHED"
                                        ? "Finished Airing"
                                        : "No airing information"}
                                </p>
                            )}
                        </div>

                        {anime.episodeList?.length > 0 && (
                            <Link
                                href={`/episode/${anime.episodeList[0].episodeId}`}
                            >
                                <Button className="mt-4">
                                    Play Latest Episode
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>

                {/* DESCRIPTION + DETAILS (SEPARATE SECTION) */}
                <div className="mt-8 rounded-lg border p-6">
                    <div
                        dangerouslySetInnerHTML={{
                            __html:
                                anilistData?.description ||
                                anime.synopsis?.paragraphs ||
                                "No description available."
                        }}
                    />

                    <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
                        <p>
                            <strong>Episodes:</strong>{" "}
                            {anilistData?.episodes ?? "-"}
                        </p>
                        <p>
                            <strong>Status:</strong>{" "}
                            {anilistData?.status ?? "-"}
                        </p>
                        <p>
                            <strong>Duration:</strong>{" "}
                            {anilistData?.duration ?? "-"} min
                        </p>
                        <p>
                            <strong>Popularity:</strong>{" "}
                            {anilistData?.popularity?.toLocaleString("id-ID")}
                        </p>
                        <p>
                            <strong>Season:</strong> {anilistData?.season}{" "}
                            {anilistData?.seasonYear}
                        </p>
                        <p>
                            <strong>Score:</strong> {anilistData?.averageScore}
                            /100
                        </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {anime.genreList?.map((genre: any) => (
                            <Link
                                key={genre.genreId}
                                href={`/genres/${genre.genreId}`}
                            >
                                <Button variant="outline" size="sm">
                                    {genre.genreId}
                                </Button>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
