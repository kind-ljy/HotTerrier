import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const memes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/memes" }),
  schema: z.object({
    // ========== 基础信息 ==========
    title: z.string(),
    aliases: z.array(z.string()).default([]),
    tldr: z.string(),

    // ========== 溯源 ==========
    originDate: z.string().optional(), // e.g. "2022-03"
    originSource: z.string().optional(),
    originUrl: z.string().url().optional(),
    timeline: z
      .array(
        z.object({
          date: z.string(),
          event: z.string(),
        })
      )
      .optional(),

    // ========== 使用 ==========
    usageScenarios: z.array(z.string()).default([]),
    examples: z.array(z.string()).default([]),
    sentiment: z
      .enum(["positive", "negative", "neutral", "ironic"])
      .default("neutral"),
    audience: z.array(z.string()).default([]),

    // ========== 媒体 ==========
    cover: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    videos: z
      .array(
        z.object({
          src: z.string(),
          caption: z.string().optional(),
        })
      )
      .default([]),

    // ========== 元数据 ==========
    category: z.enum([
      "游戏",
      "影视",
      "二次元",
      "抽象",
      "职场",
      "饭圈",
      "古早",
      "弹幕",
      "网络流行语",
      "其他",
    ]),
    tags: z.array(z.string()).default([]),
    heat: z.number().min(0).max(100).optional(),
    era: z.string().optional(),
    related: z.array(z.string()).default([]),

    // ========== 状态 ==========
    draft: z.boolean().default(false),
    createdAt: z.string().optional(),
  }),
});

export const collections = { memes };
