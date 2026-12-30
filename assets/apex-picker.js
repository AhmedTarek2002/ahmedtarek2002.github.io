import { Zn, er, Yn } from "./index-DtI0eHtB.js";
import { foodIcon } from "./apex-icons.js";
import { searchIcons, iconDetails } from "./apex-search.js";
const React = er(Zn()),
  { jsx, jsxs } = Yn();
export function IconPicker({ name, value, onSelect }) {
  const [override, setOverride] = React.useState(null);
  const [initial] = React.useState(name);
  const previous = React.useRef(name);
  React.useEffect(() => {
    if (previous.current !== name) {
      setOverride(null);
      previous.current = name;
    }
  }, [name]);
  const query = override ?? (initial === name ? "" : name);
  const results = React.useMemo(() => searchIcons(query), [query]);
  const selected = iconDetails(value);
  const arabic = /[\u0600-\u06FF]/.test(query || name);
  const label = (e) => (arabic ? e.ar : e.en);
  return jsxs("div", {
    className: "icon-picker",
    children: [
      jsxs("label", {
        children: [
          jsx("span", {
            className: "text-xs font-semibold",
            children: "Food icon",
          }),
          jsxs("div", {
            className: "icon-search",
            children: [
              jsx("span", {
                className: "selected-icon",
                title: selected?.en,
                children: foodIcon(value),
              }),
              jsx("input", {
                type: "search",
                "aria-label": "Search food icons",
                dir: "auto",
                value: query,
                placeholder: "Search icons · ابحث عن أيقونة",
                onChange: (e) => setOverride(e.target.value),
              }),
            ],
          }),
        ],
      }),
      selected &&
        jsx("p", {
          className: "icon-caption",
          children:
            "Selected · " +
            label(selected) +
            (selected.group === "Supplements" ? " · Supplements" : ""),
        }),
      override !== null &&
        name &&
        override !== name &&
        jsx("button", {
          type: "button",
          className: "text-xs text-primary",
          onClick: () => setOverride(name),
          children: "Use food name",
        }),
      !!query.trim() &&
        (results.length
          ? jsx("div", {
              className: "icon-results",
              dir: arabic ? "rtl" : "ltr",
              children: results.map((e) =>
                jsxs(
                  "button",
                  {
                    type: "button",
                    title: e.en + " · " + e.ar,
                    "aria-label": e.en,
                    "aria-pressed": value === e.id,
                    onClick: () => {
                      onSelect(e);
                      setOverride("");
                    },
                    children: [
                      foodIcon(e.id),
                      jsx("span", { children: label(e) }),
                      e.group === "Supplements" &&
                        jsx("small", {
                          children: arabic ? "مكمل" : "Supplement",
                        }),
                    ],
                  },
                  e.id,
                ),
              ),
            })
          : jsx("p", {
              role: "status",
              className: "icon-caption",
              children: arabic
                ? "لا توجد نتيجة. جرّب اسمًا أقصر."
                : "No matching icons. Try a shorter name.",
            })),
    ],
  });
}
