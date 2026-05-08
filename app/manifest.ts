import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Seed Health",
    short_name: "Seed Health",
    description: "Seed Health is a science-first microbiome company dedicated to improving health through the power of the microbiome. We create clinically validated probiotics and prebiotics, backed by rigorous research and a commitment to transparency.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/favicon_io/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/favicon_io/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon_io/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/favicon_io/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
