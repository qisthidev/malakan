import { QNA_PATH } from "@/content.config";
import { slugifyStr } from "./slugify";

export function getQnaPath(
  id: string,
  filePath: string | undefined,
  includeBase = true
) {
  const pathSegments = filePath
    ?.replace(QNA_PATH, "")
    .split("/")
    .filter(segment => segment !== "")
    .filter(segment => !segment.startsWith("_"))
    .slice(0, -1)
    .map(segment => slugifyStr(segment));

  const basePath = includeBase ? "/qna" : "";

  const entryIdParts = id.split("/");
  const slug = entryIdParts.length > 0 ? entryIdParts.slice(-1) : entryIdParts;

  if (!pathSegments || pathSegments.length < 1) {
    return [basePath, slug].join("/");
  }

  return [basePath, ...pathSegments, slug].join("/");
}