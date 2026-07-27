import type { MetadataRoute } from "next";
import { siteContent } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteContent.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${siteContent.siteUrl}${siteContent.hero.desktopImage}`,
        `${siteContent.siteUrl}${siteContent.footer.image}`,
      ],
    },
  ];
}
