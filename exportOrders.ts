export interface Order {
  id: number;
  createdAt: number;
  totalCents: number;
}

export interface OrderStore {
  fetchPage(afterCreatedAt: number | null, limit: number, afterId?: number): Promise<Order[]>;
}

export async function exportAllOrders(store: OrderStore, pageSize = 100): Promise<Order[]> {
  const exported: Order[] = [];
  let cursor: number | null = null;

  while (true) {
    const page = await store.fetchPage(cursor, pageSize);
    if (page.length === 0) break;
    exported.push(...page);
    cursor = page[page.length - 1].createdAt;
    if (page.length < pageSize) break;
  }

  return exported;
}
