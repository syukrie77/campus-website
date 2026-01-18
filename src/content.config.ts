import { defineCollection, z } from "astro:content";

export const collections = {
  berita: defineCollection({
    schema: z.object({
      title: z.string(),
      date: z.date(),
      excerpt: z.string(),
      cover: z.string().optional(),
    }),
  }),

const berita = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.date(),
    cover: z.string().optional(),
    published: z.boolean().default(true),
  }),
});

const pengumuman = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.string(),
  }),
});

const prodi = defineCollection({
  type: "content",
  schema: z.object({
    nama: z.string(),
    fakultas: z.string(),
    jenjang: z.string(),
    akreditasi: z.string(),
    deskripsi: z.string(),
  }),
});

export const collections = {
  berita,
  pengumuman,
  prodi,
};
