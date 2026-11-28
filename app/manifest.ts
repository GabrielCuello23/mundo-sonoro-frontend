import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mundo Sonoro",
    short_name: "Mundo Sonoro",
    description: "Marketplace musical para descubrir beats y vender tu sonido.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0d0b",
    theme_color: "#d8fa6d",
    lang: "es-AR",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
