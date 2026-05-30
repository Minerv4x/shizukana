# 📺 Shizukana

Shizukana adalah web streaming anime berbasis **Next.js 15** dengan integrasi AniList, sistem caching database, serta panel admin untuk debugging dan mapping data anime.

---

## 🚀 Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Drizzle ORM + PostgreSQL
- AniList GraphQL API
- Tailwind CSS
- ShadCN UI
- Server Actions
- Custom Auth Client

---

## ✨ Features

### 🎬 Anime System
- Detail anime dari API eksternal
- Episode list & batch support
- Genre system
- Dynamic route `/anime/[slug]`

### 🧠 AniList Integration
- Auto fetch AniList data
- Mapping slug → AniList ID
- Fallback search jika mapping tidak ada
- Metadata lengkap (title, score, episodes, season, dll)

### 💾 Cache System
- PostgreSQL JSONB caching
- Cache expiration (7 hari)
- Mengurangi request ke AniList API
- Faster page load

### 🔧 Admin Panel (Dev Mode)
- Set AniList ID manual
- Debug Otakudesu API
- Debug AniList API
- Status indicator (SUCCESS / FAILED)
- Hanya untuk admin & development

---

## 🗄️ Database Schema

### anime_anilist_mapping
```ts
animeSlug: string
anilistId: number
anilistId: number (unique)
data: jsonb
updatedAt: timestamp
expiresAt: timestamp
