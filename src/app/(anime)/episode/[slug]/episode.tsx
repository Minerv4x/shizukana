"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import useSWR from "swr"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function EpisodePage() {
    const { slug } = useParams<{ slug: string }>()

    const { data: seriesData, error } = useSWR(`/api/episode/${slug}`, fetcher)

    const [videoUrl, setVideoUrl] = useState("")

    useEffect(() => {
        const url = seriesData?.data?.details?.defaultStreamingUrl

        if (url) {
            setVideoUrl(url)
        }
    }, [seriesData])

    const handleResolutionChange = async (serverId: string) => {
        try {
            const res = await fetch(`/api/server/${serverId}`, {
                method: "POST"
            })

            const data = await res.json()

            console.log(data)

            const newUrl = data?.data?.details?.url

            if (newUrl) {
                setVideoUrl(newUrl)
            }
        } catch (err) {
            console.error(err)
        }
    }

    if (error) {
        return (
            <div className="py-10 text-center text-red-500">
                Failed to load episode.
            </div>
        )
    }

    if (!seriesData) {
        return <div className="py-10 text-center">Loading...</div>
    }

    const episode = seriesData.data.details

    console.log("Episode:", episode)
    console.log("Video URL:", videoUrl)

    const serverQualities =
        episode.server?.qualityList?.filter(
            (q: any) => q.serverList.length > 0
        ) ?? []

    const download = episode.download

    return (
        <div className="container mx-auto px-4 py-8">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/">Home</BreadcrumbLink>
                    </BreadcrumbItem>

                    <BreadcrumbSeparator />

                    <BreadcrumbItem>
                        <Link href={`/anime/${episode.animeId}`}>
                            Episode List
                        </Link>
                    </BreadcrumbItem>

                    <BreadcrumbSeparator />

                    <BreadcrumbItem>
                        <BreadcrumbPage>{episode.title}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            <div className="relative mt-6 mb-8 h-0 w-full pb-[56.25%]">
                {videoUrl ? (
                    videoUrl.endsWith(".mp4") ? (
                        <video
                            src={videoUrl}
                            controls
                            className="absolute inset-0 h-full w-full rounded-lg"
                        />
                    ) : (
                        <iframe
                            src={videoUrl}
                            allowFullScreen
                            className="absolute inset-0 h-full w-full rounded-lg"
                        />
                    )
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center rounded-lg border">
                        Unable to load video.
                    </div>
                )}
            </div>

            <div className="flex flex-wrap justify-center gap-4">
                {episode.hasPrevEpisode ? (
                    <Link href={`/episode/${episode.prevEpisode.episodeId}`}>
                        <Button variant="secondary">Previous Episode</Button>
                    </Link>
                ) : (
                    <Button disabled>No Previous Episode</Button>
                )}

                <Link href={`/anime/${episode.animeId}`}>
                    <Button variant="secondary">Episode List</Button>
                </Link>

                {episode.hasNextEpisode ? (
                    <Link href={`/episode/${episode.nextEpisode.episodeId}`}>
                        <Button variant="secondary">Next Episode</Button>
                    </Link>
                ) : (
                    <Button disabled>No Next Episode</Button>
                )}
            </div>

            <div className="mt-10">
                <h3 className="mb-4 font-semibold text-xl">
                    Available Resolutions
                </h3>

                {serverQualities.length > 0 ? (
                    serverQualities.map((quality: any) => (
                        <div key={quality.title} className="mb-6">
                            <h4 className="mb-2 font-medium">
                                {quality.title}
                            </h4>

                            <div className="flex flex-wrap gap-2">
                                {quality.serverList.map((server: any) => (
                                    <Button
                                        key={server.serverId}
                                        variant="secondary"
                                        onClick={() =>
                                            handleResolutionChange(
                                                server.serverId
                                            )
                                        }
                                    >
                                        {server.title}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No servers available.</p>
                )}
            </div>

            <div className="mt-10">
                <h3 className="mb-4 font-semibold text-xl">Download Links</h3>

                {download?.qualityList?.length ? (
                    download.qualityList.map((quality: any) => (
                        <div key={quality.title} className="mb-6">
                            <h4 className="mb-3">
                                {quality.title} ({quality.size})
                            </h4>

                            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                                {quality.urlList.map((item: any) => (
                                    <Button
                                        key={item.url}
                                        variant="secondary"
                                        onClick={() =>
                                            window.open(item.url, "_blank")
                                        }
                                    >
                                        {item.title}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No download links available.</p>
                )}
            </div>
        </div>
    )
}
