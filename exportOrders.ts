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
  let afterCreatedAt: number | null = null;
  let afterId: number | undefined = undefined;

  while (true) {
    const page = await store.fetchPage(afterCreatedAt, pageSize, afterId);
    if (page.length === 0) break;
    exported.push(...page);
    const lastOrder = page[page.length - 1];
    afterCreatedAt = lastOrder.createdAt;
    afterId = lastOrder.id;
    if (page.length < pageSize) break;
  }

  return exported;
}
