import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

type Genre = {
  genreId: string;
  title: string;
};

type GenreResponse = {
  data: {
    genreList: Genre[];
  };
};

async function fetchGenres(): Promise<GenreResponse | null> {
  try {
    const res = await fetch(`${process.env.API_LINK}/genre`, {
      next: {
        revalidate: 3600, // cache 1 jam
      },
    });

    if (!res.ok) {
      return null;
    }

    return res.json();
  } catch {
    return null;
  }
}

export default async function Page() {
  const data = await fetchGenres();

  if (!data) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Failed to load genres.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/">Home</Link>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbPage>Genre List</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-6 flex flex-wrap gap-3">
        {data.data.genreList.map((genre) => (
          <Button key={genre.genreId} variant="secondary" asChild>
            <Link href={`/genre/${genre.genreId}`}>{genre.title}</Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
