import { Yn } from "./index-DtI0eHtB.js";
import { shapes, recipes } from "./apex-art.js";
const { jsx } = Yn(),
  cache = new Map();
export function iconURL(id) {
  if (!Object.hasOwn(recipes, id)) return null;
  if (!cache.has(id)) {
    const parts = recipes[id];
    const layout = [
      [[0, 0, 1]],
      [
        [0, 0, 0.82],
        [15, 15, 0.58],
      ],
      [
        [0, 0, 0.74],
        [18, 2, 0.49],
        [12, 14, 0.62],
      ],
      [
        [0, 0, 0.7],
        [19, 0, 0.47],
        [6, 16, 0.55],
        [19, 18, 0.47],
      ],
    ][parts.length - 1];
    let svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">';
    parts.forEach((key, i) => {
      const [x, y, s] = layout[i];
      svg +=
        '<g transform="translate(' +
        x +
        " " +
        y +
        ") scale(" +
        s +
        ')">' +
        shapes[key] +
        "</g>";
    });
    cache.set(
      id,
      "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg + "</svg>"),
    );
  }
  return cache.get(id);
}
export function foodIcon(value) {
  const url = iconURL(value);
  return url
    ? jsx("img", {
        alt: "",
        className: "food-glyph",
        src: url,
        draggable: false,
      })
    : value || "🍽️";
}
