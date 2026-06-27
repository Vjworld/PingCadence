import type { MetadataRoute } from "next";

const baseUrl = "https://pingcadence.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${baseUrl}/dashboard`,
      changeFrequency: "weekly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/auth/sign-in`,
      changeFrequency: "monthly",
      priority: 0.5
    }
  ];
}
