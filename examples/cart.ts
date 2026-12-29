import { computed, linkedSignal, signal } from '@angular/core';

export type Line = Readonly<{
  id: string;
  title: string;
  unitPaise: number;
  quantity: number;
}>;

/** Prices are integer paise. This model is an educational cart, not a payment authority. */
export function createCart() {
  const rows = signal<readonly Line[]>([]);
  const totalPaise = computed(() =>
    rows().reduce((sum, x) => sum + x.unitPaise * x.quantity, 0),
  );
  const totalQuantity = computed(() =>
    rows().reduce((sum, x) => sum + x.quantity, 0),
  );
  const selectedId = linkedSignal<readonly Line[], string | null>({
    source: rows,
    computation: (items, previous) =>
      items.some((x) => x.id === previous?.value)
        ? previous!.value
        : (items[0]?.id ?? null),
  });

  function add(line: Line) {
    if (
      !line.id ||
      !Number.isSafeInteger(line.unitPaise) ||
      line.unitPaise < 0 ||
      !Number.isSafeInteger(line.quantity) ||
      line.quantity < 1 ||
      !Number.isSafeInteger(line.unitPaise * line.quantity)
    )
      throw new RangeError('Invalid line');
    const existing = rows().find((x) => x.id === line.id);
    if (existing && existing.unitPaise !== line.unitPaise)
      throw new Error('Conflicting price');
    if (
      !Number.isSafeInteger(totalPaise() + line.unitPaise * line.quantity) ||
      !Number.isSafeInteger(totalQuantity() + line.quantity)
    )
      throw new RangeError('Cart overflow');
    rows.update((items) =>
      existing
        ? items.map((x) =>
            x.id === line.id ? { ...x, quantity: x.quantity + line.quantity } : x,
          )
        : [...items, { ...line }],
    );
  }
  return {
    rows: rows.asReadonly(),
    totalPaise,
    totalQuantity,
    selectedId: selectedId.asReadonly(),
    add,
    remove(id: string) {
      rows.update((items) => items.filter((x) => x.id !== id));
    },
    select(id: string) {
      if (!rows().some((x) => x.id === id)) throw new Error('Unknown row');
      selectedId.set(id);
    },
  };
}
