import { defineCollection, z } from "astro:content";

const articles = defineCollection({
  schema: z.object({
    title: z.string().min(8),
    date: z.string(),
    category: z.enum(["mode", "maison", "technologie", "voyage", "art-de-vivre"]),
    kicker: z
      .enum(["REPORTAGE", "GUIDE", "ESSAI", "SELECTION", "ENTRETIEN", "ARCHIVE"])
      .default("REPORTAGE"),
    keywords: z.string().optional(),
    excerpt: z.string().optional(),
    image: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { articles };
