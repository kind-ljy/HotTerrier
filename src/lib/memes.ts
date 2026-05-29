import { getCollection, type CollectionEntry } from "astro:content";

/** 获取所有非草稿梗 */
export async function getAllMemes(): Promise<CollectionEntry<"memes">[]> {
  const memes = await getCollection("memes", ({ data }) => !data.draft);
  return memes;
}

/** 按热度排序 */
export function sortByHeat(memes: CollectionEntry<"memes">[]) {
  return [...memes].sort(
    (a, b) => (b.data.heat ?? 0) - (a.data.heat ?? 0)
  );
}

/** 按起源时间倒序 */
export function sortByDate(memes: CollectionEntry<"memes">[]) {
  return [...memes].sort((a, b) => {
    const da = a.data.originDate ?? "";
    const db = b.data.originDate ?? "";
    return db.localeCompare(da);
  });
}

/** 按分类分组 */
export function groupByCategory(memes: CollectionEntry<"memes">[]) {
  const groups = new Map<string, CollectionEntry<"memes">[]>();
  for (const meme of memes) {
    const cat = meme.data.category;
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat)!.push(meme);
  }
  return groups;
}

/** 输出给翻译器使用的 Trie 数据 */
export function toTrieEntries(memes: CollectionEntry<"memes">[]) {
  return memes.map((m) => ({
    id: m.id,
    title: m.data.title,
    tldr: m.data.tldr,
    category: m.data.category,
    aliases: m.data.aliases,
  }));
}

/** 情感色调 → emoji */
export function sentimentEmoji(s: string) {
  switch (s) {
    case "positive":
      return "😊";
    case "negative":
      return "😡";
    case "ironic":
      return "🙃";
    default:
      return "😐";
  }
}

/** 情感色调 → 中文标签 */
export function sentimentLabel(s: string) {
  switch (s) {
    case "positive":
      return "正向";
    case "negative":
      return "负向";
    case "ironic":
      return "反讽";
    default:
      return "中性";
  }
}
