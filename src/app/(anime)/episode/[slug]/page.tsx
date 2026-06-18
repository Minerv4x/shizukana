import EpisodePage from "./episode";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function Page({ params }: PageProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex-1">
        <EpisodePage />
      </div>
    </div>
  );
}
