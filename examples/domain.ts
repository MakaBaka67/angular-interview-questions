export type Product = Readonly<{ id: string; title: string; pricePaise: number }>;
/** Runtime validation at HTTP boundary, not merely an HttpClient generic. */
export function parseProduct(value: unknown): Product {
  if (typeof value !== 'object' || value === null)
    throw new TypeError('Expected product object');
  const data = value as Record<string, unknown>;
  if (
    typeof data.id !== 'string' ||
    data.id.trim() === '' ||
    typeof data.title !== 'string' ||
    data.title.trim() === '' ||
    typeof data.pricePaise !== 'number' ||
    !Number.isSafeInteger(data.pricePaise) ||
    data.pricePaise < 0
  ) {
    throw new TypeError('Invalid product shape');
  }
  return { id: data.id, title: data.title, pricePaise: data.pricePaise };
}
export function productQuery(value: string) {
  return new URLSearchParams({ q: value.trim() }).toString();
}
