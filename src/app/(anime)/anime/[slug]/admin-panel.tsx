"use client";

import { authClient } from "@/lib/auth-client";

import { SetAnilistDialog } from "@/components/admin/set-anilist-dialog";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
type AdminPanelProps = {
  slug: string;
  mapping?: {
    anilistId?: number | null;
  } | null;
  seriesData: any;
  anilistData: any;
};

export function AdminPanel({
  slug,
  mapping,
  seriesData,
  anilistData,
}: AdminPanelProps) {
  const { useSession } = authClient;
  const { data: session } = useSession();

  const role = session?.user?.role;

  const otakudesuStatus = !!seriesData?.data;
  const anilistStatus = !!anilistData;

  if (role !== "admin") {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm sm:w-[380px]">
      <div className="rounded-xl border bg-background/95 backdrop-blur shadow-xl p-4 space-y-3">
        <div className="border-b pb-2">
          <h2 className="font-bold text-sm tracking-wide text-primary">
            DEV OPTIONS
          </h2>

          <p className="text-xs text-muted-foreground">
            Debug tools & AniList mapping
          </p>
        </div>

        <div className="rounded-md border p-3 text-xs space-y-1">
          <div>
            <strong>Slug:</strong>

            <div className="break-all text-muted-foreground">{slug}</div>
          </div>

          <div>
            <strong>Mapping:</strong> {mapping?.anilistId ?? "Not Set"}
          </div>

          <div>
            <strong>Source:</strong>{" "}
            <span
              className={
                mapping?.anilistId ? "text-green-500" : "text-yellow-500"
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
              <Button variant="outline" className="w-full justify-between">
                <span>Debug API Otakudesu</span>

                <span
                  className={`text-xs ${
                    otakudesuStatus ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {otakudesuStatus ? "SUCCESS" : "FAILED"}
                </span>
              </Button>
            </DialogTrigger>

            <DialogContent className="w-[95vw] max-w-5xl">
              <DialogTitle className="flex items-center gap-2 flex-wrap">
                Otakudesu Response
                <span
                  className={`rounded-md px-2 py-0.5 text-xs font-medium ${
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
                  <Link href={`/api/anime/${slug}`} target="_blank">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    API
                  </Link>
                </Button>
              </DialogTitle>

              <pre className="max-h-[70vh] overflow-auto text-xs whitespace-pre-wrap break-words">
                {JSON.stringify(seriesData, null, 2)}
              </pre>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full justify-between">
                <span>Debug API AniList</span>

                <span
                  className={`text-xs ${
                    anilistStatus ? "text-green-500" : "text-red-500"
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
                  className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                    anilistStatus
                      ? "bg-green-500/15 text-green-500"
                      : "bg-red-500/15 text-red-500"
                  }`}
                >
                  {anilistStatus ? "SUCCESS" : "FAILED"}
                </span>
              </DialogTitle>

              <pre className="max-h-[70vh] overflow-auto text-xs whitespace-pre-wrap break-words">
                {JSON.stringify(anilistData, null, 2)}
              </pre>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
