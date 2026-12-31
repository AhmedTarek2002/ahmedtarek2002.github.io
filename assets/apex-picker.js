import { Zn, er, Yn } from "./index-DtI0eHtB.js";
import { foodIcon } from "./apex-icons.js";
import { searchIcons } from "./apex-search.js";
const React = er(Zn()),
  { jsx } = Yn();

export function IconPicker({ name, value, onSelect }) {
  const results = React.useMemo(() => searchIcons(name), [name]);
  if (!results.length) return null;
  const arabic = /[\u0600-\u06ff]/.test(name);
  return jsx("div", {
    className: "icon-results",
    role: "group",
    "aria-label": arabic ? "أيقونات الطعام" : "Food icons",
    dir: arabic ? "rtl" : "ltr",
    children: results.map((entry) =>
      jsx(
        "button",
        {
          type: "button",
          "aria-label": arabic ? entry.ar : entry.en,
          "aria-pressed": value === entry.id,
          onClick: () => onSelect(entry),
          children: foodIcon(entry.id),
        },
        entry.id,
      ),
    ),
  });
}
