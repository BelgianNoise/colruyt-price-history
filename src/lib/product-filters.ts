export const PRODUCTS_PER_PAGE = 24;

export const MAX_PRODUCTS = 30 * PRODUCTS_PER_PAGE;
const MAX_SEARCH_LENGTH = 60;

export type FilteredPage = "/promos" | "/zoeken";

const VIEWS = ["new", "promos", "favourites"] as const;

export type ProductFilters = {
  view: (typeof VIEWS)[number] | null; // null: the first tab
  search: string;
  aisles: string[];
  limit: number;
};

export const NO_FILTERS: ProductFilters = {
  view: null,
  search: "",
  aisles: [],
  limit: PRODUCTS_PER_PAGE,
};

export function cleanSearch(typed: string): string {
  // Only allow letters, numbers, and apostrophes. Remove accents and diacritics.
  const words = typed.toLowerCase().match(/[\p{L}\p{M}\p{N}'’]+/gu) ?? [];
  const search = words.join(" ").slice(0, MAX_SEARCH_LENGTH).trim();
  return search.length > 1 ? search : "";
}

export function readFilters(params: URLSearchParams): ProductFilters {
  const view = params.get("view");
  const pages = Math.ceil(Number(params.get("limit")) / PRODUCTS_PER_PAGE) || 1;
  const aisles = params.get("aisles")?.match(/\d+|other/g) ?? [];
  return {
    view: VIEWS.find((known) => known === view) ?? null,
    search: cleanSearch(params.get("q") ?? ""),
    aisles: [...new Set(aisles)].sort(),
    limit: Math.min(Math.max(pages, 1) * PRODUCTS_PER_PAGE, MAX_PRODUCTS),
  };
}

function toQuery({ view, search, aisles, limit }: ProductFilters): string {
  const params = new URLSearchParams();
  if (view) params.set("view", view);
  if (search) params.set("q", search);
  if (aisles.length > 0) params.set("aisles", [...aisles].sort().join("-"));
  if (limit > PRODUCTS_PER_PAGE) params.set("limit", String(limit));
  return params.toString();
}

export function filtersHref(page: FilteredPage, filters: ProductFilters): string {
  const query = toQuery(filters);
  return query ? `${page}?${query}` : page;
}

export function toFiltersSegment(filters: ProductFilters): string {
  return btoa(`?${toQuery(filters)}`)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

export function fromFiltersSegment(segment: string): ProductFilters {
  let query = "";
  try {
    query = atob(segment.replaceAll("-", "+").replaceAll("_", "/"));
  } catch {
    // not one of our segments: no filters
  }
  return readFilters(new URLSearchParams(query));
}
