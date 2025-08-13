# Contributing: Kelas Pakar Answers

Use this guide to add new Q&A entries mapped to MALAKA's “Kelas Pakar” playlist.

## Steps
1. Copy the template:
   - `src/pages/kelas-pakar/_template.md` → `src/data/kelas-pakar/<your-slug>.md`
2. Fill frontmatter fields:
   - `title`: main question/topic (as a direct question)
   - `answer`: 40–60 words, concise, neutral, and useful
   - `details` (optional): bullets or short paragraphs
   - `videoUrl`: the YouTube URL of the source video
   - Optional: `pubDatetime`, `modDatetime`, `tags`, `draft`
3. Keep any long-form notes in the markdown body (optional).

## Example
```md
---
title: "Bagaimana mengukur AEO untuk video edukasi?"
answer: |
  Ukur AEO dengan mengamati visibilitas jawaban di hasil pencarian, CTR ke halaman Q&A, dan akurasi ringkasan. Pantau query yang membawa trafik, kualitas snippet, serta keterlibatan pengguna. Gunakan Pagefind untuk pencarian internal dan FAQPage schema agar mesin jawaban memahami konteks.
videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID"
pubDatetime: 2025-01-15
---
```

## Checklist
- Title is a clear question.
- Answer is 40–60 words, standalone, and factual.
- `videoUrl` is valid and points to the correct source.
- Optional `details` enhance clarity without duplicating the answer.
- File name matches the slug (e.g., `bagaimana-mengukur-aeo.md`).

## Build and Preview
- Build once to populate search index:
  - `pnpm build` then `pnpm preview`
- Global search: `/search`
- Q&A-only search: `/kelas-pakar/search`