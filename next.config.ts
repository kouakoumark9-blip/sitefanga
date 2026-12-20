import type { NextConfig } from "next";

/**
 * Deux modes de build :
 * - défaut (Vercel, Render…) : site complet avec la route /api/devis (envoi par e-mail Resend) ;
 * - NEXT_PUBLIC_STATIC_EXPORT=1 (GitHub Pages) : export statique, sans API.
 *   Le formulaire prépare alors la demande dans WhatsApp (voir ContactForm).
 */
const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  poweredByHeader: false,
  ...(isStatic
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        // Pas d'optimiseur d'images en statique : loader qui ajoute simplement le basePath.
        images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
      }
    : {
        images: { formats: ["image/avif", "image/webp"] },
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
