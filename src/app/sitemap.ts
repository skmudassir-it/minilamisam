import type { MetadataRoute } from "next";

const BASE = "https://minilamisam.amsitservices.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/about", "/projects", "/pricing", "/contact"].map((r) => ({
    url: `${BASE}${r}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: r === "" ? 1 : 0.8,
  }));

  const serviceRoutes = [
    "architectural-design",
    "mep-engineering",
    "bim-revit-modeling",
    "mep-coordination",
    "construction-documents",
    "project-management",
  ].map((slug) => ({
    url: `${BASE}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
