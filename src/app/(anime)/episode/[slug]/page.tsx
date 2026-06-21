import type { Metadata, ResolvingMetadata } from "next";
import EpisodePage from "./episode";

async function getEpisode(slug: string) {
  const res = await fetch(`${process.env.API_LINK}/episode/${slug}`, {
    next: {
      revalidate: 3600,
    },
  });

  if (!res.ok) {
    return null;
  }

  return res.json();
}
type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};
// import Carousle from "@/components/sections/carousle";
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const data = await getEpisode(slug);

  const episode = data?.data?.details;

  if (!episode) {
    return {
      title: "Episode Not Found - ShizuKana",
    };
  }

  return {
    title: `Anime - ${episode.title}`,
    description:
      episode.synopsis ??
      `Watch ${episode.title} streaming and download in high quality.`,
  };
}
export default async function Page({ params }: PageProps) {
  // const { slug } = await params;
  // const data = await getEpisode(slug);

  // console.log(data);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex-1">
        <EpisodePage />
      </div>
    </div>
  );
}
