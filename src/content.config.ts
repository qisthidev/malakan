import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { SITE } from "@/config";

export const BLOG_PATH = "src/data/blog";
export const KELAS_PAKAR_PATH = "src/data/kelas-pakar";

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(SITE.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
      // Rich snippet helpers
      faqs: z
        .array(
          z.object({
            question: z.string(),
            answer: z.string(),
          })
        )
        .optional(),
      videoUrl: z.string().url().optional(),
    }),
});

const kelasPakar = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `./${KELAS_PAKAR_PATH}` }),
  schema: () =>
    z.object({
      // Main question/topic
      title: z.string().min(10, "Provide a clear question as the title."),
      // 40–60 word concise answer
      answer: z
        .string()
        .min(20, "Answer should be concise but informative.")
        .max(600, "Keep answers concise (aim for 40–60 words)."),
      // Optional supporting details (rendered from markdown body too)
      details: z.string().optional().nullable(),
      // Link to original video
      videoUrl: z
        .string()
        .url("Provide a valid YouTube video URL for the source."),
      // Optional metadata
      pubDatetime: z.date().default(new Date()),
      modDatetime: z.date().optional().nullable(),
      tags: z.array(z.string()).default(["kelas-pakar"]).optional(),
      draft: z.boolean().optional(),
      canonicalURL: z.string().optional(),
      timezone: z.string().optional(),
    }),
});

export const collections = { blog, kelasPakar };
