import { cache } from "react";

export const getAnime = cache(async (id: string) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/anime/${id}`, {
    next: {
      revalidate: 3600,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch anime");
  }

  return res.json();
});

export const getAnilistData = cache(async (id: string) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/anilist/${id}`, {
    next: {
      revalidate: 3600,
    },
  });

  return res.json();
});

export const getSeriesData = cache(async (id: string) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/series/${id}`, {
    next: {
      revalidate: 3600,
    },
  });

  return res.json();
});
