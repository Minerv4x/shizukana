import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

type Props = {
    anime: any
    anilistData: any
    seriesData: any
}

export function AnimeEpisodes({ anime, anilistData, seriesData }: Props) {
    return (
        <div className="container mx-auto px-4 pb-9">
            {anime.batch && (
                <div className="mt-6">
                    <Link href={`/batch/${anime.batch.batchId}`}>
                        <Button variant="outline">{anime.batch.title}</Button>
                    </Link>
                </div>
            )}

            <div className="mt-8">
                <h2 className="mb-4 font-semibold text-2xl">Episodes</h2>

                {anime.episodeList?.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {anime.episodeList.map(
                            (episode: any, index: number) => (
                                <Link
                                    href={`/episode/${episode.episodeId}`}
                                    key={index}
                                    className="group relative overflow-hidden rounded-lg shadow-md transition-transform hover:scale-105"
                                >
                                    <Image
                                        src={
                                            anilistData?.streamingEpisodes?.[
                                                index
                                            ]?.thumbnail ||
                                            anilistData?.bannerImage ||
                                            seriesData.data.poster
                                        }
                                        alt={episode?.title}
                                        width={400}
                                        height={225}
                                        className="h-44 w-full object-cover brightness-90"
                                    />

                                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4">
                                        <h3 className="font-semibold text-lg text-white">
                                            Episode {episode?.title}{" "}
                                            {anilistData?.streamingEpisodes?.[
                                                index
                                            ]?.title?.replace(
                                                /^Episode \d+\s*\s*/,
                                                ""
                                            )}
                                        </h3>
                                    </div>
                                </Link>
                            )
                        )}
                    </div>
                ) : (
                    <p className="text-gray-500">No episodes available.</p>
                )}
            </div>
        </div>
    )
}
