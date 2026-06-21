import type { Metadata, ResolvingMetadata } from "next";
import AnimeKontol from "@/components/sections/anime";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
// import Carousle from "@/components/sections/carousle";
export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  // Remove '-sub-indo' from the slug
  const ogImageUrl = `https://cdn.discordapp.com/attachments/1119689717999484948/1340488352150982829/image.png?ex=67b28a90&is=67b13910&hm=1c27d33c692eb9b4c4170666c67eb0ffdcd7a20ec05477b69c05d992c4af955c&`;

  return {
    title: `Home - ShizuKana`,
    description: `Stream and download anime episodes in high quality.`,
    openGraph: {
      title: `Home - ShizuKana`,
      description: `Stream and download anime episodes in high quality.`,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `OG Image for`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `Watch - ShizuKana`,
      description: `Stream and download anime episodes in high quality.`,
      images: [ogImageUrl],
    },
  };
}
export default function IndexPage() {
  return (
    <>
      {/* <Carousle/> */}
      <AnimeKontol />
    </>
  );
}
