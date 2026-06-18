import Image from "next/image"
import Link from "next/link"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbSeparator
} from "@/components/ui/breadcrumb"
import { Button } from "../ui/button"

async function fetchPosts() {
    const apiUrl = `${process.env.API_LINK}/ongoing`
    const response = await fetch(apiUrl, { cache: "no-store" }) // Disable caching
    if (!response.ok) {
        throw new Error("Failed to fetch data")
    }
    return response.json()
}

export default async function AnimeList() {
    const posts = await fetchPosts()

    return (
        <div className="container mx-auto px-4 py-6">
            <h2 className="mb-5 font-semibold text-2xl">Episode Terbaru</h2>

            {/* Breadcrumb */}
            <Breadcrumb className="mb-4">
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <span className="transition-colors hover:text-primary">
                            Home
                        </span>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <span className="text-gray-500">Episode Terbaru</span>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            {/* Anime Grid */}
            {!posts ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {Array.from({ length: 10 }).map((_, index) => (
                        <div
                            key={index}
                            className="aspect-[9/16] w-full animate-pulse rounded-lg bg-gray-200"
                        />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                    {posts.data.animeList.map((anime: any, index: any) => {
                        const itemsPerRow = 6
                        const rowIndex = Math.floor(index / itemsPerRow)
                        return (
                            <div
                                key={anime.animeId}
                                className="group relative w-full transition-transform duration-300 hover:scale-105"
                            >
                                <Link href={`/anime/${anime.animeId}`}>
                                    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg">
                                        <Image
                                            loading="eager"
                                            fill
                                            placeholder="blur"
                                            blurDataURL={anime.poster}
                                            src={anime.poster}
                                            alt={anime.title}
                                            className="object-cover"
                                        />
                                        <div className="absolute inset-0 flex flex-col justify-end rounded-lg bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2">
                                            <h3 className="truncate font-semibold text-sm text-white">
                                                {anime.title}
                                            </h3>
                                            <p className="text-gray-200 text-xs">
                                                {anime.episodes} |{" "}
                                                {anime.releaseDay}
                                            </p>
                                            <p className="text-gray-300 text-xs">
                                                {anime.status}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        )
                    })}
                </div>
            )}

            {/* More Button */}
            <div className="pt-6 text-center">
                <Link href="/recent">
                    <Button
                        variant="outline"
                        className="px-6 py-2 font-medium text-lg"
                    >
                        More Recent Anime
                    </Button>
                </Link>
            </div>
        </div>
    )
}
