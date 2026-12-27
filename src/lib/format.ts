import { LOCALE } from "@/lib/site";

const euroFormat = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "EUR",
});

export function formatEuro(amount: number): string {
  return euroFormat.format(amount);
}

export function formatPriceChange(amount: number): string {
  const cents = Math.round(amount * 100);
  if (cents === 0) return "=";
  return `${cents > 0 ? "+" : "−"} ${formatEuro(Math.abs(cents) / 100).replace(/^€\s*/, "")}`;
}

const listFormat = new Intl.ListFormat(LOCALE);

// "Bereidingen/Charcuterie/Vis" becomes "Bereidingen, charcuterie en vis"
export function formatAisleName(name: string): string {
  const [first, ...others] = name.replace(/^Colruyt-b/, "B").split("/");
  return listFormat.format([first, ...others.map((o) => o.toLowerCase())]);
}

export function formatProductName(brand: string, name: string): string {
  return [brand, name].filter(Boolean).join(" ");
}
