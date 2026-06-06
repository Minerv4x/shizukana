import { Button } from "../ui/button";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { BlurFade } from "@/components/ui/blur-fade";
import Image from "next/image";

async function fetchPosts() {
  const apiUrl = `${process.env.API_LINK}/ongoing`;
  const response = await fetch(apiUrl, { cache: "no-store" }); // Disable caching
  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }
  return response.json();
}

export default async function AnimeList() {
  const posts = await fetchPosts();

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-semibold mb-5">Episode Terbaru</h2>

      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <span className="hover:text-primary transition-colors">Home</span>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <span className="text-gray-500">Episode Terbaru</span>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Anime Grid */}
      {!posts ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className="w-full aspect-[9/16] bg-gray-200 animate-pulse rounded-lg"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {posts.data.animeList.map((anime: any, index: any) => {
            const itemsPerRow = 6;
            const rowIndex = Math.floor(index / itemsPerRow);
            return (
              <div
                key={anime.animeId}
                className="group relative w-full hover:scale-105 transition-transform duration-300"
              >
                <Link href={`/anime/${anime.animeId}`}>
                  <div className="relative w-full aspect-[9/16] rounded-lg overflow-hidden">
                    <Image
                      loading="eager"
                      fill
                      placeholder="blur"
                      blurDataURL={anime.poster}
                      src={anime.poster}
                      alt={anime.title}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-lg p-2 flex flex-col justify-end">
                      <h3 className="text-sm font-semibold text-white truncate">
                        {anime.title}
                      </h3>
                      <p className="text-xs text-gray-200">
                        {anime.episodes} | {anime.releaseDay}
                      </p>
                      <p className="text-xs text-gray-300">{anime.status}</p>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {/* More Button */}
      <div className="pt-6 text-center">
        <Link href="/recent">
          <Button variant="outline" className="px-6 py-2 text-lg font-medium">
            More Recent Anime
          </Button>
        </Link>
      </div>
    </div>
  );
}
