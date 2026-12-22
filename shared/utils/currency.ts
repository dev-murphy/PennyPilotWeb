export function normalizeNumber(value: string) {
  if (value === "" || value === '.') return 0;
  if (value.startsWith('.')) value = `0${value}`;
  if (value.endsWith('.')) value = value.slice(0, -1);
  return value;
}

export function formatCurrency(value: string | number) {
  const figure = typeof value === "number" ? value : parseFloat(value) || 0; 
  return Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(figure);
}