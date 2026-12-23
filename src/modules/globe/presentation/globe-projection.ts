/** Orthographic projection for the SVG globe. Units are those of its 400 by 400 view box. */
export const GLOBE_SIZE = 400;
export const GLOBE_RADIUS = 184;
const CENTER = GLOBE_SIZE / 2;

export type GlobeView = { lng: number; lat: number };
type Place = { lat: number; lng: number };

const toRad = (degrees: number) => (degrees * Math.PI) / 180;
const round = (value: number) => Math.round(value * 10) / 10;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Shortest signed turn between two longitudes. */
export function turn(from: number, to: number) {
  return ((((to - from + 180) % 360) + 360) % 360) - 180;
}

/** Depth is 1 at the middle of the visible side, 0 at the rim and negative behind it. */
export function project({ lat, lng }: Place, view: GlobeView, height = 1) {
  const phi = toRad(lat);
  const lambda = toRad(lng - view.lng);
  const tilt = toRad(view.lat);
  const reach = GLOBE_RADIUS * height;
  return {
    x: round(CENTER + reach * Math.cos(phi) * Math.sin(lambda)),
    y: round(
      CENTER -
        reach *
          (Math.cos(tilt) * Math.sin(phi) - Math.sin(tilt) * Math.cos(phi) * Math.cos(lambda)),
    ),
    depth: Math.sin(tilt) * Math.sin(phi) + Math.cos(tilt) * Math.cos(phi) * Math.cos(lambda),
  };
}

/** Turns the globe to a country, leaning slightly towards the origin so the route stays visible. */
export function viewFor(place: Place, origin: Place | undefined): GlobeView {
  const lean = origin ? clamp(turn(place.lng, origin.lng) * 0.3, -32, 32) : 0;
  return { lng: place.lng + lean, lat: clamp(place.lat * 0.6, -25, 35) };
}

export function landPath(points: readonly (readonly [number, number])[], view: GlobeView) {
  let path = "";
  for (const [lng, lat] of points) {
    const point = project({ lat, lng }, view);
    if (point.depth > 0.02) path += `M${point.x} ${point.y}h.01`;
  }
  return path;
}

function linePath(points: { x: number; y: number; shown: boolean }[]) {
  let path = "";
  let drawing = false;
  for (const point of points) {
    if (point.shown) path += `${drawing ? "L" : "M"}${point.x} ${point.y}`;
    drawing = point.shown;
  }
  return path;
}

export function gridPath(view: GlobeView) {
  let path = "";
  const steps = (from: number, to: number) =>
    Array.from({ length: (to - from) / 6 + 1 }, (_, index) => from + index * 6);
  const line = (places: Place[]) => {
    path += linePath(
      places.map((place) => {
        const point = project(place, view);
        return { ...point, shown: point.depth >= 0 };
      }),
    );
  };
  for (let lng = -180; lng < 180; lng += 30) line(steps(-90, 90).map((lat) => ({ lat, lng })));
  for (let lat = -60; lat <= 60; lat += 30) line(steps(-180, 180).map((lng) => ({ lat, lng })));
  return path;
}

/** A raised great-circle route. The part behind the globe is left out. */
export function routePath(from: Place, to: Place, view: GlobeView) {
  const vector = ({ lat, lng }: Place) => [
    Math.cos(toRad(lat)) * Math.cos(toRad(lng)),
    Math.cos(toRad(lat)) * Math.sin(toRad(lng)),
    Math.sin(toRad(lat)),
  ];
  const a = vector(from);
  const b = vector(to);
  const angle = Math.acos(clamp(a[0]! * b[0]! + a[1]! * b[1]! + a[2]! * b[2]!, -1, 1));
  if (angle < 0.001) return "";
  const lift = 0.05 + angle * 0.09;
  return linePath(
    Array.from({ length: 49 }, (_, index) => {
      const t = index / 48;
      const first = Math.sin((1 - t) * angle) / Math.sin(angle);
      const second = Math.sin(t * angle) / Math.sin(angle);
      const [x, y, z] = a.map((value, axis) => value * first + b[axis]! * second);
      const place = {
        lat: (Math.asin(clamp(z!, -1, 1)) * 180) / Math.PI,
        lng: (Math.atan2(y!, x!) * 180) / Math.PI,
      };
      const point = project(place, view, 1 + lift * Math.sin(Math.PI * t));
      const outside = Math.hypot(point.x - CENTER, point.y - CENTER) > GLOBE_RADIUS;
      return { ...point, shown: point.depth >= 0 || outside };
    }),
  );
}
