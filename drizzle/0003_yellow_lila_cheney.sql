CREATE TABLE "anime_anilist_mapping" (
	"id" serial PRIMARY KEY NOT NULL,
	"anime_slug" varchar(255) NOT NULL,
	"anilist_id" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "anime_anilist_mapping_anime_slug_unique" UNIQUE("anime_slug")
);
