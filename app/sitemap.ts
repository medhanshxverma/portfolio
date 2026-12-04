import type { MetadataRoute } from "next";
import { origin, routes } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: origin + r.path }));
}
