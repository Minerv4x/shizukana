CREATE TABLE "anime_anilist_cache" (
	"id" serial PRIMARY KEY NOT NULL,
	"anilist_id" integer NOT NULL,
	"data" jsonb NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "anime_anilist_cache_anilist_id_unique" UNIQUE("anilist_id")
);
