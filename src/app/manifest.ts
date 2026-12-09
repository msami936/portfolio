import type { MetadataRoute } from "next";
import { profile } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — Software Engineer & AI Engineer`,
    short_name: profile.name,
    start_url: "/",
    display: "browser",
    background_color: "#08080a",
    theme_color: "#08080a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
