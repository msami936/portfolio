import type { MetadataRoute } from "next";
import { profile } from "@/content/site";

// Generated once at build time (required for the static export).
export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — Software Engineer & AI Engineer`,
    short_name: profile.name,
    start_url: `${base}/`,
    display: "browser",
    background_color: "#08080a",
    theme_color: "#08080a",
    icons: [{ src: `${base}/icon.svg`, sizes: "any", type: "image/svg+xml" }],
  };
}
