import Link from "next/link"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"

// This is a server component in Next.js 15
async function fetchAnimeList() {
    const res = await fetch(`${process.env.API_LINK}/anime`) // Adjust URL based on your server
    return res.json()
}

export default async function AnimeList() {
    const data = await fetchAnimeList() // Fetch data directly in the component

    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")

    return (
        <div className="anime-list container mx-auto px-4 py-8">
            <h2 className="mb-6 font-bold text-2xl">Anime List</h2>

            {/* Breadcrumb Section */}
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <Link href="/" className="breadcrumb-link">
                            Home
                        </Link>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>Anime List</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            {/* Alphabet Navigation Links */}
            {/* Alphabet Navigation Links */}
            <div className="mb-8">
                <h3 className="mb-4 font-semibold text-xl">Lompat Ke :</h3>
                <div className="justify-left flex flex-wrap gap-2 sm:gap-3">
                    {alphabet.map((letter) => (
                        <Link
                            key={letter}
                            href={`#${letter}`}
                            className="py-1 font-medium text-sm hover:text-blue-500"
                        >
                            <Button variant="secondary">{letter}</Button>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Iterate through the 'list' of anime grouped by starting letter */}
            {data.data.list.map((group: any, index: any) => (
                <div key={index} id={group.startWith} className="mb-8">
                    <h3 className="mb-4 font-semibold text-xl">
                        <Link href={`#${group.startWith}`}>
                            {group.startWith}
                        </Link>
                    </h3>

                    {/* Regular UL for anime list */}
                    <ul className="list-disc pl-5">
                        {group.animeList.map((anime: any) => (
                            <li key={anime.animeId} className="mb-2">
                                <Link
                                    href={`/anime/${anime.animeId}`}
                                    className="hover:underline"
                                >
                                    <h3 className="font-semibold text-xs">
                                        {anime.title.includes("On-Going") ? (
                                            <>
                                                {anime.title.replace(
                                                    "On-Going",
                                                    ""
                                                )}
                                                <span className="text-blue-500">
                                                    On-Going
                                                </span>
                                            </>
                                        ) : (
                                            anime.title
                                        )}
                                    </h3>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    )
}
