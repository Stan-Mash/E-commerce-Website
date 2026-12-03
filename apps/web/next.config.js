// @ts-check
const { withSentryConfig } = require("@sentry/nextjs");
// @ducanh2912/next-pwa is the maintained fork of the (abandoned) next-pwa.
// Its API moves skipWaiting/runtimeCaching under `workboxOptions`.
const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  fallbacks: {
    document: "/offline",
  },
  workboxOptions: {
    skipWaiting: true,
    runtimeCaching: [
    {
      // Admin routes must NEVER be served from SW cache — always go to network
      // so authentication (cookies, middleware redirects) works correctly.
      urlPattern: /\/admin(\/|$)/,
      handler: "NetworkOnly",
      options: {},
    },
    {
      // Admin API routes — also never cache
      urlPattern: /\/api\/admin\//,
      handler: "NetworkOnly",
      options: {},
    },
    {
      // App shell — cache first
      urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i,
      handler: "CacheFirst",
      options: {
        cacheName: "google-fonts",
        expiration: { maxEntries: 10, maxAgeSeconds: 365 * 24 * 60 * 60 },
      },
    },
    {
      // Product images/videos via Cloudinary — stale while revalidate
      urlPattern: /^https:\/\/res\.cloudinary\.com\/.*/i,
      handler: "StaleWhileRevalidate",
      options: {
        cacheName: "cloudinary-media",
        expiration: { maxEntries: 100, maxAgeSeconds: 7 * 24 * 60 * 60 },
      },
    },
    {
      // Product API — network first with 5s timeout
      urlPattern: /^https?:\/\/.*\/api\/products.*/i,
      handler: "NetworkFirst",
      options: {
        cacheName: "api-products",
        networkTimeoutSeconds: 5,
        expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 },
      },
    },
    ],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
  async redirects() {
    return [
      { source: "/products/pointed-comfortable-coorprate-heels", destination: "/products/pointed-comfortable-corporate-heels", permanent: true },
      { source: "/products/fleece-linned-stockings",             destination: "/products/fleece-lined-stockings",             permanent: true },
      { source: "/products/silicone-earing-stopper",             destination: "/products/silicone-earring-stopper",           permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Block Google from indexing the Vercel preview URL — canonical already
        // points to elitestyle.co.ke, but this stops "Alternative page" noise
        // in Search Console by preventing crawling of the Vercel subdomain.
        source: "/(.*)",
        has: [{ type: "host", value: "e-commerce-website-web.vercel.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/(.*)",
        headers: [
          // 6 months, extend after confirming HTTPS-only works across subdomains
          { key: "Strict-Transport-Security", value: "max-age=15552000; includeSubDomains" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // Analytics/marketing pixels (GTM, GA4, Meta, TikTok) only ever load
              // client-side after consent is granted (see AnalyticsScripts.tsx),
              // but the CSP still has to allow their origins or the browser blocks
              // the script tag outright regardless of consent state.
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' www.googletagmanager.com www.google-analytics.com connect.facebook.net analytics.tiktok.com",
              "style-src 'self' 'unsafe-inline' fonts.googleapis.com",
              "font-src 'self' fonts.gstatic.com",
              "img-src 'self' data: blob: res.cloudinary.com images.unsplash.com *.supabase.co www.facebook.com",
              "media-src 'self' blob: res.cloudinary.com *.supabase.co",
              "connect-src 'self' *.supabase.co *.sentry.io https://api.resend.com www.googletagmanager.com www.google-analytics.com analytics.google.com connect.facebook.net analytics.tiktok.com",
              "frame-ancestors 'none'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

// Sentry wraps the config for runtime error monitoring. With no SENTRY_DSN /
// SENTRY_AUTH_TOKEN set, init is a no-op and source-map upload is skipped.
module.exports = withSentryConfig(withPWA(nextConfig), {
  silent: true,
  disableLogger: true,
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
});

