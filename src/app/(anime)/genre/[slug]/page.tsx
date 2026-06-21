"use client";

import useSWR from "swr";
import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";
import { useState } from "react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function Page() {
  const params = useParams<{ slug: string }>();
  const [page, setPage] = useState(1);

  const apiUrl = `${process.env.NEXT_PUBLIC_API_LINK}genre/${params.slug}?page=${page}`;
  const { data, error } = useSWR(apiUrl, fetcher);

  if (error) {
    return (
      <div className="text-center text-red-500">
        An error has occurred. Are you offline?
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  const totalPages = data.pagination.totalPages;

  const handlePageClick = (newPage: number) => {
    setPage(newPage);
  };

  const calculatePaginationRange = (
    totalPages: number,
    currentPage: number,
  ) => {
    const maxVisiblePages = 5;
    const halfVisible = Math.floor(maxVisiblePages / 2);

    let startPage = Math.max(1, currentPage - halfVisible);
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    return { startPage, endPage };
  };

  const { startPage, endPage } = calculatePaginationRange(totalPages, page);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Title */}
      <h2 className="mb-5 text-2xl font-semibold">{data.genreName}</h2>

      {/* Breadcrumb */}
      <div className="mb-4 text-sm text-gray-500">
        <Link href="/" className="hover:text-gray-800">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/genre" className="hover:text-gray-800">
          Genres
        </Link>{" "}
        / <span className="text-gray-700">{data.genreName}</span>
      </div>

      {/* Grid (MATCH SECOND COMPONENT STYLE) */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {data?.data?.animeList
          ?.filter((anime: any) => anime?.animeId && anime?.poster)
          .map((anime: any) => (
            <div
              key={anime.animeId}
              className="group relative w-full transition-transform duration-300 hover:scale-105"
            >
              <Link href={`/anime/${anime.animeId}`}>
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg">
                  <Image
                    src={anime.poster}
                    alt={anime.title ?? "Anime"}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />

                  {/* Gradient Overlay (same as second component) */}
                  <div className="absolute inset-0 flex flex-col justify-end rounded-lg bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2">
                    <h3 className="truncate text-sm font-semibold text-white">
                      {anime.title}
                    </h3>

                    <p className="text-xs text-gray-200">
                      {anime.episodes} | {anime.studios}
                    </p>

                    <p className="text-xs text-gray-300">{anime.status}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
      </div>

      {/* Pagination */}
      <Pagination className="mt-8">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={() => handlePageClick(Math.max(page - 1, 1))}
            />
          </PaginationItem>

          {startPage > 1 && (
            <>
              <PaginationItem>
                <PaginationLink
                  href="#"
                  onClick={() => handlePageClick(1)}
                  isActive={page === 1}
                >
                  1
                </PaginationLink>
              </PaginationItem>
              {startPage > 2 && <PaginationEllipsis />}
            </>
          )}

          {Array.from({ length: endPage - startPage + 1 }, (_, index) => (
            <PaginationItem key={startPage + index}>
              <PaginationLink
                href="#"
                onClick={() => handlePageClick(startPage + index)}
                isActive={page === startPage + index}
              >
                {startPage + index}
              </PaginationLink>
            </PaginationItem>
          ))}

          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && <PaginationEllipsis />}
              <PaginationItem>
                <PaginationLink
                  href="#"
                  onClick={() => handlePageClick(totalPages)}
                  isActive={page === totalPages}
                >
                  {totalPages}
                </PaginationLink>
              </PaginationItem>
            </>
          )}

          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={() => handlePageClick(Math.min(page + 1, totalPages))}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
