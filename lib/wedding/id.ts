export function createId(prefix = "item"): string {
  return `${prefix}-${crypto.randomUUID()}`;
}
