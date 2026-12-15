import type { MetadataRoute } from "next";

// Required for `output: "export"`: emit /manifest.webmanifest at build time.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Irio — Your Personal Kenyan Chef",
    short_name: "Irio",
    description:
      "Tell Irio what's in your kitchen and it decides what you eat. Kenyan recipes, meal ideas and an AI chef.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f3e8cf",
    theme_color: "#f3e8cf",
    categories: ["food", "lifestyle"],
    lang: "en",
    icons: [
      { src: "/images/favicon_io/android-chrome-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/images/favicon_io/android-chrome-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
    shortcuts: [
      {
        name: "Try the AI chef",
        short_name: "AI chef",
        description: "Turn what's in your kitchen into a recipe",
        url: "/?source=pwa#try",
        icons: [{ src: "/images/favicon_io/android-chrome-192x192.png", sizes: "192x192" }],
      },
    ],
    screenshots: [
      { src: "/images/app/home.webp", sizes: "540x1099", type: "image/webp", form_factor: "narrow", label: "Chef Mode" },
      { src: "/images/app/cook.webp", sizes: "540x1099", type: "image/webp", form_factor: "narrow", label: "Pick ingredients" },
      { src: "/images/app/recipe_pilau.webp", sizes: "540x1099", type: "image/webp", form_factor: "narrow", label: "Cook it" },
      { src: "/images/app/planner.webp", sizes: "540x1099", type: "image/webp", form_factor: "narrow", label: "Plan your week" },
    ],
  };
}
