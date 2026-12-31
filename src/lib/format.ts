import { LOCALE } from "@/lib/site";

const euroFormat = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "EUR",
});

export function formatEuro(amount: number): string {
  return euroFormat.format(amount);
}

const smallEuroFormat = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 3,
});

// The price per piece of a big pack is often less than 10 cents.
export function formatUnitPrice(amount: number): string {
  return (amount < 0.1 ? smallEuroFormat : euroFormat).format(amount);
}

export function formatPriceChange(amount: number): string {
  const cents = Math.round(amount * 100);
  if (cents === 0) return "=";
  return `${cents > 0 ? "+" : "−"} ${formatEuro(Math.abs(cents) / 100).replace(/^€\s*/, "")}`;
}

const numberFormat = new Intl.NumberFormat(LOCALE, {
  maximumFractionDigits: 0,
});
const smallNumberFormat = new Intl.NumberFormat(LOCALE, {
  maximumFractionDigits: 1,
});

// "16.408" and "0,3"
export function formatNumber(value: number): string {
  return (value < 10 ? smallNumberFormat : numberFormat).format(value);
}

const megabyteFormat = new Intl.NumberFormat(LOCALE, {
  style: "unit",
  unit: "megabyte",
  maximumFractionDigits: 0,
});

export function formatMegabytes(bytes: number): string {
  return megabyteFormat.format(bytes / 1_000_000);
}

// "1 min 04 s"
export function formatDuration(seconds: number): string {
  const rounded = Math.round(seconds);
  const minutes = Math.floor(rounded / 60);
  if (minutes === 0) return `${rounded} s`;
  return `${minutes} min ${String(rounded % 60).padStart(2, "0")} s`;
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

// "CHINA (VOLKSREBUPLIEK)" becomes "China", "IJSLAND" becomes "IJsland"
export function formatCountryName(name: string): string {
  return name
    .replace(/ \(.*/, "")
    .toLowerCase()
    .replace(/(?<!\p{L})(?!van |en )(ij|\p{L})/gu, (start) =>
      start.toUpperCase(),
    );
}
