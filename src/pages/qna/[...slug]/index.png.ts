import type { APIRoute } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { getQnaPath } from "@/utils/getQnaPath";
import { generateOgImageForQna } from "@/utils/generateOgImages";
import { SITE } from "@/config";

export async function getStaticPaths() {
  if (!SITE.dynamicOgImage) {
    return [];
  }

  const entries = await getCollection("qna").then(p => p.filter(({ data }) => !data.draft && !data.ogImage));

  return entries.map(entry => ({
    params: { slug: getQnaPath(entry.id, entry.filePath, false) },
    props: entry,
  }));
}

export const GET: APIRoute = async ({ props }) => {
  if (!SITE.dynamicOgImage) {
    return new Response(null, { status: 404, statusText: "Not found" });
  }

  return new Response(await generateOgImageForQna(props as CollectionEntry<"qna">), {
    headers: { "Content-Type": "image/png" },
  });
};