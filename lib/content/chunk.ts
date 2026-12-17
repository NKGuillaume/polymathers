// Splits on blank lines, but a $$...$$ display-math block (which may contain blank lines) stays whole.
export function chunkSection(markdown: string, maxChars = 3000): string[] {
  const blocks: string[] = [];
  let cur: string[] = [];
  let inMath = false;
  const flush = () => {
    if (cur.length) blocks.push(cur.join("\n"));
    cur = [];
  };
  for (const line of markdown.replace(/\r\n/g, "\n").split("\n")) {
    if (!inMath && line.trim() === "") { flush(); continue; }
    cur.push(line);
    if ((line.match(/\$\$/g) ?? []).length % 2 === 1) inMath = !inMath;
  }
  flush();

  const chunks: string[] = [];
  for (const b of blocks) {
    const last = chunks.length - 1;
    if (last >= 0 && chunks[last].length + 2 + b.length <= maxChars) chunks[last] += "\n\n" + b;
    else chunks.push(b);
  }
  return chunks;
}
