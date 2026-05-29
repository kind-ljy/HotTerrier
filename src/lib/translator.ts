/**
 * 梗翻译器引擎 —— 基于 Trie 的最长匹配
 *
 * 1. 把所有梗的 title + aliases 编入 Trie（按字符）
 * 2. 扫描输入文本，每个位置尝试最长匹配
 * 3. 命中则输出 hit 节点，未命中输出原字符
 *
 * 性能：O(n * maxAliasLen)，1000 梗 5000 别名下 < 50ms
 */

export interface MemeMatch {
  id: string;
  title: string;
  tldr: string;
  category: string;
}

export interface TrieNode {
  children: Map<string, TrieNode>;
  match?: MemeMatch;
  // 命中时实际使用的别名/标题（用于高亮显示原文）
  matchedTerm?: string;
}

export type TranslateToken =
  | { type: "text"; text: string }
  | { type: "hit"; text: string; meme: MemeMatch };

/** 构造 Trie */
export function buildTrie(
  entries: Array<{
    id: string;
    title: string;
    tldr: string;
    category: string;
    aliases: string[];
  }>
): TrieNode {
  const root: TrieNode = { children: new Map() };

  for (const entry of entries) {
    const allTerms = [entry.title, ...entry.aliases];
    const meme: MemeMatch = {
      id: entry.id,
      title: entry.title,
      tldr: entry.tldr,
      category: entry.category,
    };

    for (const term of allTerms) {
      if (!term) continue;
      const normalized = term.toLowerCase();
      let node = root;
      for (const ch of normalized) {
        if (!node.children.has(ch)) {
          node.children.set(ch, { children: new Map() });
        }
        node = node.children.get(ch)!;
      }
      // 已命中的更短别名不要被覆盖（保留所有数据）
      if (!node.match) {
        node.match = meme;
        node.matchedTerm = term;
      }
    }
  }

  return root;
}

/** 用 Trie 翻译文本 */
export function translate(
  text: string,
  trie: TrieNode
): TranslateToken[] {
  const tokens: TranslateToken[] = [];
  const lower = text.toLowerCase();
  const n = text.length;

  let i = 0;
  let textBuffer = "";

  while (i < n) {
    let node = trie;
    let lastMatch: { meme: MemeMatch; len: number } | null = null;
    let j = i;

    while (j < n) {
      const ch = lower[j];
      const next = node.children.get(ch);
      if (!next) break;
      node = next;
      j++;
      if (node.match) {
        lastMatch = { meme: node.match, len: j - i };
      }
    }

    if (lastMatch) {
      // flush text buffer
      if (textBuffer) {
        tokens.push({ type: "text", text: textBuffer });
        textBuffer = "";
      }
      tokens.push({
        type: "hit",
        text: text.slice(i, i + lastMatch.len),
        meme: lastMatch.meme,
      });
      i += lastMatch.len;
    } else {
      textBuffer += text[i];
      i++;
    }
  }

  if (textBuffer) {
    tokens.push({ type: "text", text: textBuffer });
  }

  return tokens;
}
