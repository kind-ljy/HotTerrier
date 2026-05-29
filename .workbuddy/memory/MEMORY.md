# MEMORY.md

长期记忆 / 项目约定 / 个人偏好（持续更新）

---

## 项目：HotTerrier（网络梗百科）

- **路径**：`/Users/klaylli/Documents/UGit/HotTerrier/`
- **目标**：网络梗 / 名场面汇总科普网站，让不冲浪的人能学梗
- **形态**：百科 + 翻译器 + 名场面三合一
- **技术栈**：Astro + Tailwind + Markdown Content Collections + Cloudflare Pages
- **视觉**：抽象赛博风（暗色 + 霓虹紫绿粉，Geist Mono + 思源黑体）
- **设计文档**：`docs/plans/2026-05-29-meme-wiki-design.md`
- **路线图阶段**：Phase 1（MVP）✅ 已完成 — 5 个示范梗 + 完整 6 页站点 + 翻译器原型，dev server 在端口 4321

### 数据模型核心字段
基础信息（id/title/aliases/tldr/description）+ 溯源 + 使用（场景/例句/情感色调）+ 媒体 + 元数据（分类/标签/热度/年代/相关梗）。每个梗 = 一个 .md 文件 + YAML frontmatter。

### 杀手功能
**翻译器**：粘贴含黑话文本 → Trie 最长匹配高亮所有梗 → hover 浮卡释义 → 点击进详情。

---

## 用户偏好

- 偏好中文沟通、简洁的指令式表达
- 偏好分阶段开发（先 MVP 跑通，再迭代）
- 偏好 YAGNI：不为未来需求过度设计
- 决策风格：用编号选项快速回复（"1"、"A" 等）
