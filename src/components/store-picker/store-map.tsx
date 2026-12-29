// AI-generated: this whole file, including the label placement.

import { useTranslations } from "next-intl";
import type { Store } from "@/lib/stores";
import { cn } from "@/lib/utils";

const WEST = 2.52;
const EAST = 6.42;
const NORTH = 51.53;
const SOUTH = 49.44;
const WIDTH = 555;
const HEIGHT =
  (WIDTH * (NORTH - SOUTH)) /
  ((EAST - WEST) * Math.cos((50.5 * Math.PI) / 180));

const LABEL_HEIGHT = 20;
const PIN_RADIUS = 11;
const DOT_RADIUS = 6;
const LETTER_WIDTH = 8.2;

type Box = { x: number; y: number; width: number; height: number };

const toMap = ({ latitude, longitude }: Store) => ({
  x: ((longitude - WEST) / (EAST - WEST)) * WIDTH,
  y: ((NORTH - latitude) / (NORTH - SOUTH)) * HEIGHT,
});

const overlaps = (a: Box, b: Box) =>
  a.x < b.x + b.width &&
  b.x < a.x + a.width &&
  a.y < b.y + b.height &&
  b.y < a.y + a.height;

function around(store: Store, radius: number): Box {
  const { x, y } = toMap(store);
  return {
    x: x - radius,
    y: y - radius,
    width: 2 * radius,
    height: 2 * radius,
  };
}

// Puts each name next to, below or above its pin: the first spot that is still free, if possible
// without covering a dot. A name without a free spot is only shown on hover.
function placeLabels(stores: Store[], dots: Store[]): Map<string, Box> {
  const taken = stores.map((store) => around(store, PIN_RADIUS - 2));
  const dotBoxes = dots.map((store) => around(store, DOT_RADIUS));
  const labels = new Map<string, Box>();
  for (const store of stores) {
    const { x, y } = toMap(store);
    const size = {
      width: shortName(store).length * LETTER_WIDTH,
      height: LABEL_HEIGHT,
    };
    const middle = y - LABEL_HEIGHT / 2;
    const spots = [
      { x: x + PIN_RADIUS + 2, y: middle },
      { x: x - PIN_RADIUS - 2 - size.width, y: middle },
      { x: x - size.width / 2, y: y + PIN_RADIUS },
      { x: x - size.width / 2, y: y - PIN_RADIUS - LABEL_HEIGHT },
      { x: x - PIN_RADIUS, y: y + PIN_RADIUS },
      { x: x + PIN_RADIUS - size.width, y: y - PIN_RADIUS - LABEL_HEIGHT },
    ]
      .map((corner) => ({ ...corner, ...size }))
      .filter(
        (box) =>
          box.x >= 0 &&
          box.x + box.width <= WIDTH &&
          !taken.some((other) => overlaps(box, other)),
      );
    const spot =
      spots.find((box) => !dotBoxes.some((dot) => overlaps(box, dot))) ??
      spots[0];
    if (spot) {
      labels.set(store.id, spot);
      taken.push(spot);
    }
  }
  return labels;
}

const shortName = ({ name }: Store) => name.replace(/\s*\(.*\)$/, "");

export function StoreMap({
  stores,
  storeId,
  onChoose,
}: {
  stores: Store[];
  storeId: string;
  onChoose: (storeId: string) => void;
}) {
  const t = useTranslations("store-map");
  const others = stores.filter((store) => !store.enabled);
  const enabled = stores.filter((store) => store.enabled);
  const hasPin = (store: Store) => store.showOnMap || store.id === storeId;
  const pins = enabled
    .filter(hasPin)
    .toSorted((a, b) => Number(b.id === storeId) - Number(a.id === storeId));
  const dots = enabled.filter((store) => !hasPin(store));
  const labels = placeLabels(pins, dots);
  const percent = (value: number, total: number) => `${(value / total) * 100}%`;
  const position = ({ x, y }: { x: number; y: number }) => ({
    left: percent(x, WIDTH),
    top: percent(y, HEIGHT),
  });

  return (
    <div>
      <div
        className="relative w-full"
        style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
      >
        <svg
          role="img"
          aria-label={t("label")}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="absolute inset-0 size-full fill-brand-dim"
        >
          {others.map((store) => {
            const { x, y } = toMap(store);
            return <circle key={store.id} cx={x} cy={y} r={3.6} />;
          })}
        </svg>
        {dots.map((store) => (
          <button
            key={store.id}
            onClick={() => onChoose(store.id)}
            aria-label={t("choose", { store: store.name })}
            className="group absolute size-6 -translate-1/2 hover:z-10 focus-visible:z-10"
            style={position(toMap(store))}
          >
            <span className="absolute top-1/2 left-1/2 size-3 -translate-1/2 rounded-full border-2 border-white bg-brand" />
            <span className="absolute top-0.5 left-6 hidden rounded bg-background px-1.5 text-base leading-5 font-extrabold whitespace-nowrap group-hover:block group-focus-visible:block">
              {shortName(store)}
            </span>
          </button>
        ))}
        {pins.map((store) => {
          const { x, y } = toMap(store);
          const label = labels.get(store.id);
          return (
            <button
              key={store.id}
              onClick={() => onChoose(store.id)}
              aria-label={t("choose", { store: store.name })}
              className="group absolute size-6 -translate-1/2 hover:z-10 focus-visible:z-10"
              style={position({ x, y })}
            >
              <span
                className={cn(
                  "absolute top-1/2 left-1/2 size-4.5 -translate-1/2 rounded-full border-3 border-white bg-brand shadow-md shadow-foreground/50",
                  store.id === storeId && "bg-foreground",
                )}
              />
              <span
                className={cn(
                  "absolute text-base leading-5 font-extrabold whitespace-nowrap",
                  !label &&
                    "hidden rounded bg-background px-1.5 group-hover:block group-focus-visible:block",
                )}
                style={
                  label
                    ? {
                        left: label.x - x + 12,
                        top: label.y - y + 12,
                        width: label.width,
                        textAlign:
                          label.x > x
                            ? "left"
                            : label.x + label.width < x
                              ? "right"
                              : "center",
                      }
                    : { left: 24, top: 2 }
                }
              >
                {shortName(store)}
              </span>
            </button>
          );
        })}
      </div>
      {stores.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1.5 text-base">
          <span className="flex items-center gap-2">
            <span className="size-3.5 rounded-full bg-brand" />
            {t("enabled-stores", { count: enabled.length })}
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-brand-dim" />
            {t("other-stores", { count: others.length })}
          </span>
        </div>
      )}
    </div>
  );
}
