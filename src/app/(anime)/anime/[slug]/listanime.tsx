import Link from "next/link";
import Image from "next/image";

// Global server cache to store recommendations and timestamp
let cachedAnime = [];
let lastUpdateTime = 0;

// Fetch anime list from your API
async function fetchAnimeList() {
  const res = await fetch(`${process.env.API_LINK}anime`);
  const data = await res.json();
  return data;
}

// Fetch AniList Data (Image, Studios, Duration)
async function fetchAniListData(title) {
  const query = `
    query ($search: String) {
      Media(search: $search, type: ANIME) {
        coverImage {
          large
        }
        studios(isMain: true) {
          nodes {
            name
          }
        }
        duration
      }
    }
  `;

  try {
    const res = await fetch("https://graphql.anilist.co", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { search: title } }),
    });

    const data = await res.json();
    const media = data?.data?.Media;

    return {
      image: media?.coverImage?.large || "/assets/anime.png",
      studios: media?.studios?.nodes?.[0]?.name || "Unknown Studio",
      duration: media?.duration ? `${media.duration} min` : "Unknown Duration",
    };
  } catch (error) {
    console.error(`AniList fetch error for ${title}:`, error);
    return {
      image: "/assets/anime.png",
      studios: "Unknown Studio",
      duration: "Unknown Duration",
    };
  }
}

// Function to generate and cache recommendations every 10 minutes
async function getCachedAnimeRecommendations() {
  const now = Date.now();
  const tenMinutes = 10 * 60 * 1000;

  if (cachedAnime.length > 0 && now - lastUpdateTime < tenMinutes) {
    console.log("Serving cached anime list...");
    return cachedAnime;
  }

  console.log("Updating anime recommendations...");
  const data = await fetchAnimeList();
  const allAnime = data.data.list.flatMap((group) => group.animeList);
  const shuffled = allAnime.sort(() => Math.random() - 0.5);
  const selectedAnime = shuffled.slice(0, 5);

  cachedAnime = await Promise.all(
    selectedAnime.map(async (anime) => {
      const anilistData = await fetchAniListData(anime.title);
      return {
        ...anime,
        image: anilistData.image,
        studios: anilistData.studios,
        duration: anilistData.duration,
      };
    }),
  );

  lastUpdateTime = now;
  return cachedAnime;
}

export default async function AnimeList() {
  const animeWithDetails = await getCachedAnimeRecommendations();

  return (
    <div className="anime-list container mx-auto px-4 py-8">
      <h2 className="mb-6 text-2xl font-bold">Recommended Anime</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {animeWithDetails.map((anime) => (
          <div
            key={anime.animeId}
            className="group relative w-full hover:scale-105 transition-transform duration-300"
          >
            <Link href={`/anime/${anime.animeId}`}>
              <div className="relative w-full aspect-[9/16] rounded-lg overflow-hidden">
                <Image
                  loading="eager"
                  fill
                  src={anime.image}
                  alt={anime.title}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-lg p-2 flex flex-col justify-end">
                  <h3 className="text-sm font-semibold text-white truncate">
                    {anime.title}
                  </h3>
                  <p className="text-xs text-gray-200">
                    {anime.studios} | {anime.duration}
                  </p>
                  <p className="text-xs text-gray-300">{anime.status}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <p className="text-xs font-thin italic pt-2">Refresh setiap 10mnt.</p>
    </div>
  );
}
