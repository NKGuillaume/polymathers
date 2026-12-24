type Page<T> = { data: T[] | null; error: { message: string } | null };

export async function allRows<T>(what: string, page: (from: number, to: number) => PromiseLike<Page<T>>, size = 1000): Promise<T[]> {
  const rows: T[] = [];
  for (;;) {
    const { data, error } = await page(rows.length, rows.length + size - 1);
    if (error || !data) throw new Error(`${what} failed: ${error?.message ?? "no data"}`);
    rows.push(...data);
    if (data.length < size) return rows;
  }
}
