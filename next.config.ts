const nextConfig = {
    /* config options here */
    async rewrites() {
        return [
            {
                source: "/api/home",
                destination: "http://47.245.95.9:3001/otakudesu/home"
            },
            {
                source: "/api/genres",
                destination: "http://47.245.95.9:3001/otakudesu/genres"
            },
            {
                source: "/api/genres/:slug",
                destination: "http://47.245.95.9:3001/otakudesu/genres/:slug"
            },
            {
                source: "/api/anime/:slug",
                destination: "http://47.245.95.9:3001/otakudesu/anime/:slug"
            },
            {
                source: "/api/schedule",
                destination: "http://47.245.95.9:3001/otakudesu/schedule"
            },
            {
                source: "/api/recent",
                destination: "http://47.245.95.9:3001/otakudesu/recent"
            },
            {
                source: "/api/ongoing",
                destination: "http://47.245.95.9:3001/otakudesu/ongoing"
            },
            {
                source: "/api/completed",
                destination: "http://47.245.95.9:3001/otakudesu/completed"
            },
            {
                source: "/api/popular",
                destination: "http://47.245.95.9:3001/otakudesu/popular"
            },
            {
                source: "/api/movies",
                destination: "http://47.245.95.9:3001/otakudesu/movies"
            },
            {
                source: "/api/batch",
                destination: "http://47.245.95.9:3001/otakudesu/batch"
            },
            {
                source: "/api/batch/:slug",
                destination: "http://47.245.95.9:3001/otakudesu/batch/:slug"
            },
            {
                source: "/api/search",
                destination: "http://47.245.95.9:3001/otakudesu/search"
            },
            {
                source: "/api/anime",
                destination: "http://47.245.95.9:3001/otakudesu/anime"
            },
            {
                source: "/api/episode/:slug",
                destination: "http://47.245.95.9:3001/otakudesu/episode/:slug"
            },
            {
                source: "/api/server/:slug",
                destination: "http://47.245.95.9:3001/otakudesu/server/:slug"
            },
            {
                source: "/api/:slug",
                destination: "https://comment-shizukana.vercel.app/:slug"
            }
        ]
    },
    images: {
        unoptimized: false,
        remotePatterns: [
            {
                protocol: "https",
                hostname: "img1.ak.crunchyroll.com"
            },
            {
                protocol: "https",
                hostname: "lh3.googleusercontent.com"
            },
            {
                protocol: "https",
                hostname: "s4.anilist.co"
            },
            {
                protocol: "https",
                hostname: "otakudesu.blog"
            }
        ]
    }
}

export default nextConfig
