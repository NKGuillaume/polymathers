// PostgREST caps a read at 1000 rows and long .in() lists overflow the URL: page every read, batch every id list.
type Page<T> = PromiseLike<{ data: T[] | null; error: { message: string } | null }>;
export const PAGE = 1000;
export const IN_BATCH = 200;

export async function readAll<T>(page: (from: number, to: number) => Page<T>, what: string): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await page(from, from + PAGE - 1);
    if (error) throw new Error(`publish: ${what}: ${error.message}`);
    out.push(...(data ?? []));
    if (!data || data.length < PAGE) return out;
  }
}

export async function readIn<T>(ids: string[], page: (batch: string[], from: number, to: number) => Page<T>, what: string): Promise<T[]> {
  const out: T[] = [];
  for (let i = 0; i < ids.length; i += IN_BATCH) {
    const batch = ids.slice(i, i + IN_BATCH);
    out.push(...(await readAll((from, to) => page(batch, from, to), what)));
  }
  return out;
}
