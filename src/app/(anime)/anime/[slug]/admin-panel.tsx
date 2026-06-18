"use client"

import { ExternalLink } from "lucide-react"
import Link from "next/link"
import { SetAnilistDialog } from "@/components/admin/set-anilist-dialog"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog"
import { authClient } from "@/lib/auth-client"

type AdminPanelProps = {
    slug: string
    mapping?: {
        anilistId?: number | null
    } | null
    seriesData: any
    anilistData: any
}

export function AdminPanel({
    slug,
    mapping,
    seriesData,
    anilistData
}: AdminPanelProps) {
    const { useSession } = authClient
    const { data: session } = useSession()

    const role = session?.user?.role

    const otakudesuStatus = !!seriesData?.data
    const anilistStatus = !!anilistData

    if (role !== "admin") {
        return null
    }

    return (
        <div className="fixed right-4 bottom-4 z-50 w-[calc(100vw-2rem)] max-w-sm sm:w-[380px]">
            <div className="space-y-3 rounded-xl border bg-background/95 p-4 shadow-xl backdrop-blur">
                <div className="border-b pb-2">
                    <h2 className="font-bold text-primary text-sm tracking-wide">
                        DEV OPTIONS
                    </h2>

                    <p className="text-muted-foreground text-xs">
                        Debug tools & AniList mapping
                    </p>
                </div>

                <div className="space-y-1 rounded-md border p-3 text-xs">
                    <div>
                        <strong>Slug:</strong>

                        <div className="break-all text-muted-foreground">
                            {slug}
                        </div>
                    </div>

                    <div>
                        <strong>Mapping:</strong>{" "}
                        {mapping?.anilistId ?? "Not Set"}
                    </div>

                    <div>
                        <strong>Source:</strong>{" "}
                        <span
                            className={
                                mapping?.anilistId
                                    ? "text-green-500"
                                    : "text-yellow-500"
                            }
                        >
                            {mapping?.anilistId ? "Database" : "Search"}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-2">
                    <SetAnilistDialog
                        slug={slug}
                        currentId={mapping?.anilistId ?? undefined}
                    />

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button
                                variant="outline"
                                className="w-full justify-between"
                            >
                                <span>Debug API Otakudesu</span>

                                <span
                                    className={`text-xs ${
                                        otakudesuStatus
                                            ? "text-green-500"
                                            : "text-red-500"
                                    }`}
                                >
                                    {otakudesuStatus ? "SUCCESS" : "FAILED"}
                                </span>
                            </Button>
                        </DialogTrigger>

                        <DialogContent className="w-[95vw] max-w-5xl">
                            <DialogTitle className="flex flex-wrap items-center gap-2">
                                Otakudesu Response
                                <span
                                    className={`rounded-md px-2 py-0.5 font-medium text-xs ${
                                        otakudesuStatus
                                            ? "bg-green-500/15 text-green-500"
                                            : "bg-red-500/15 text-red-500"
                                    }`}
                                >
                                    {otakudesuStatus ? "SUCCESS" : "FAILED"}
                                </span>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="h-7 px-2 text-xs"
                                >
                                    <Link
                                        href={`/api/anime/${slug}`}
                                        target="_blank"
                                    >
                                        <ExternalLink className="mr-1 h-3 w-3" />
                                        API
                                    </Link>
                                </Button>
                            </DialogTitle>

                            <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap break-words text-xs">
                                {JSON.stringify(seriesData, null, 2)}
                            </pre>
                        </DialogContent>
                    </Dialog>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button
                                variant="outline"
                                className="w-full justify-between"
                            >
                                <span>Debug API AniList</span>

                                <span
                                    className={`text-xs ${
                                        anilistStatus
                                            ? "text-green-500"
                                            : "text-red-500"
                                    }`}
                                >
                                    {anilistStatus ? "SUCCESS" : "FAILED"}
                                </span>
                            </Button>
                        </DialogTrigger>

                        <DialogContent className="w-[95vw] max-w-5xl">
                            <DialogTitle className="flex items-center gap-2">
                                AniList Response
                                <span
                                    className={`rounded-md px-2 py-0.5 font-medium text-xs ${
                                        anilistStatus
                                            ? "bg-green-500/15 text-green-500"
                                            : "bg-red-500/15 text-red-500"
                                    }`}
                                >
                                    {anilistStatus ? "SUCCESS" : "FAILED"}
                                </span>
                            </DialogTitle>

                            <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap break-words text-xs">
                                {JSON.stringify(anilistData, null, 2)}
                            </pre>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </div>
    )
}
