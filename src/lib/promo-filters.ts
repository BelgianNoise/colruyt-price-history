export const PROMOS_PER_PAGE = 24;

export const MAX_PROMOS = 20 * PROMOS_PER_PAGE;
const MAX_SEARCH_LENGTH = 60;

export type PromoFilters = {
  onlyNew: boolean;
  search: string;
  aisles: string[];
  limit: number;
};

export const NO_FILTERS: PromoFilters = {
  onlyNew: false,
  search: "",
  aisles: [],
  limit: PROMOS_PER_PAGE,
};

export function cleanSearch(typed: string): string {
  // Only allow letters, numbers, and apostrophes. Remove accents and diacritics.
  const words = typed.toLowerCase().match(/[\p{L}\p{M}\p{N}'’]+/gu) ?? [];
  const search = words.join(" ").slice(0, MAX_SEARCH_LENGTH).trim();
  return search.length > 1 ? search : "";
}

export function readPromoFilters(params: URLSearchParams): PromoFilters {
  const pages = Math.ceil(Number(params.get("limit")) / PROMOS_PER_PAGE) || 1;
  const aisles = params.get("aisles")?.match(/\d+|other/g) ?? [];
  return {
    onlyNew: params.get("view") === "new",
    search: cleanSearch(params.get("q") ?? ""),
    aisles: [...new Set(aisles)].sort(),
    limit: Math.min(Math.max(pages, 1) * PROMOS_PER_PAGE, MAX_PROMOS),
  };
}

function toQuery({ onlyNew, search, aisles, limit }: PromoFilters): string {
  const params = new URLSearchParams();
  if (onlyNew) params.set("view", "new");
  if (search) params.set("q", search);
  if (aisles.length > 0) params.set("aisles", [...aisles].sort().join("-"));
  if (limit > PROMOS_PER_PAGE) params.set("limit", String(limit));
  return params.toString();
}

export function promosHref(filters: PromoFilters): string {
  const query = toQuery(filters);
  return query ? `/promos?${query}` : "/promos";
}

export function toFiltersSegment(filters: PromoFilters): string {
  return btoa(`?${toQuery(filters)}`)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

export function fromFiltersSegment(segment: string): PromoFilters {
  let query = "";
  try {
    query = atob(segment.replaceAll("-", "+").replaceAll("_", "/"));
  } catch {
    // not one of our segments: no filters
  }
  return readPromoFilters(new URLSearchParams(query));
}
