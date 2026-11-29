/** Formats an order amount exactly as the server fixed it (no rounding to whole units for USD). */
export function formatAmount(amount: string | number, currency: string): string {
  const value = Number(amount);
  if (currency === "MNT") return `₮${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value)}`;
  return new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 2 }).format(value);
}

/** IBAN in groups of four, as banks print it. */
export function groupIban(iban: string): string {
  return iban.replace(/\s+/g, "").replace(/(.{4})/g, "$1 ").trim();
}
