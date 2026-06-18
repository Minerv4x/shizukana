"use client"

import { useState, useTransition } from "react"
import { deleteAnilistMapping, saveAnilistMapping } from "@/actions/anilist"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

type Props = {
    slug: string
    currentId?: number
}

export function SetAnilistDialog({ slug, currentId }: Props) {
    const [id, setId] = useState(currentId?.toString() ?? "")

    const [pending, startTransition] = useTransition()

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Set AniList ID</Button>
            </DialogTrigger>

            <DialogContent>
                <DialogTitle>Set AniList Mapping</DialogTitle>

                <div className="space-y-4">
                    <div>
                        <p className="font-medium text-sm">Slug</p>

                        <code>{slug}</code>
                    </div>

                    <Input
                        placeholder="AniList ID"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                    />

                    <div className="flex gap-2">
                        <Button
                            className="flex-1"
                            disabled={pending}
                            onClick={() => {
                                startTransition(async () => {
                                    await saveAnilistMapping(slug, Number(id))
                                })
                            }}
                        >
                            {pending ? "Saving..." : "Save"}
                        </Button>

                        <Button
                            variant="destructive"
                            disabled={pending}
                            onClick={() => {
                                startTransition(async () => {
                                    await deleteAnilistMapping(slug)
                                    setId("")
                                })
                            }}
                        >
                            Reset
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
