import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://indianfolktalkies.com";
  const routes = [
    "",
    "/about",
    "/films",
    "/documentaries",
    "/services",
    "/development",
    "/collaborate",
    "/team",
    "/journal",
    "/contact",
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
