/** Formata números grandes em pt-BR: 1284300 -> "1,3 mi", 8421 -> "8,4 mil" */
export function compactNumber(value: number): string {
  if (value < 1000) return value.toString();
  if (value < 1_000_000) {
    const n = value / 1000;
    return `${n.toFixed(n < 10 ? 1 : 0).replace(".", ",")} mil`;
  }
  const n = value / 1_000_000;
  return `${n.toFixed(1).replace(".", ",")} mi`;
}

/** Iniciais para avatares: "Marina Souza" -> "MS", "marina.dev" -> "MA" */
export function initials(name: string): string {
  const clean = name.replace(/[._-]+/g, " ").trim();
  const parts = clean.split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
}
