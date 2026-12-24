export interface RetrievedChunk {
  id: string;
  documentId: string;
  content: string;
  chunkIndex: number;
  similarity: number | null; // null for lead chunks, which aren't ranked against the query
}

// Merges two chunk lists, deduping by id. First-list entries appear first,
// and an unscored one takes its score from the second list if it is there too.
export function mergeChunks(
  primary: RetrievedChunk[],
  secondary: RetrievedChunk[]
): RetrievedChunk[] {
  const scores = new Map(secondary.map((c) => [c.id, c.similarity]));
  const seen = new Set<string>();
  const out: RetrievedChunk[] = [];
  for (const c of [...primary, ...secondary]) {
    if (seen.has(c.id)) continue;
    seen.add(c.id);
    out.push({ ...c, similarity: c.similarity ?? scores.get(c.id) ?? null });
  }
  return out;
}
