import { foodIcon } from "./apex-icons.js";
import { IconPicker } from "./apex-picker.js";
import { ApexDialog } from "./apex-dialog.js";
import {
  ProteinSourceField,
  initialSource,
  resolveSource,
} from "./apex-protein.js";
import {
  Gt as e,
  I as t,
  Vt as n,
  Wt as r,
  Yn as i,
  Yt as a,
  Zn as o,
  Zt as s,
  c,
  cn as l,
  er as u,
  ln as d,
  qt as f,
  u as p,
  y as m,
} from "./index-DtI0eHtB.js";
import {
  a as h,
  i as g,
  n as _,
  o as v,
  r as y,
  s as b,
  t as x,
} from "./text-j_0ePBbU.js";
import { t as S } from "./download-BMjXbcZ5.js";
var C = u(o()),
  w = i();
function E() {
  let { data: i = [], isLoading: o } = p(),
    { create: u, update: h, remove: g } = c(),
    [_, y] = C.useState(``),
    [T, E] = C.useState(`All`),
    [O, k] = C.useState(null),
    [A, j] = C.useState(null),
    M = C.useMemo(
      () => i.filter((e) => (T === `All` || e.category === T) && x(e.name, _)),
      [i, _, T],
    );
  return w.jsxs(`div`, {
    className: `space-y-3`,
    children: [
      w.jsxs(`div`, {
        className: `flex gap-2`,
        children: [
          w.jsxs(`div`, {
            className: `relative flex-1`,
            children: [
              w.jsx(v, {
                className: `absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
              }),
              w.jsx(`input`, {
                value: _,
                onChange: (e) => y(e.target.value),
                placeholder: `Search foods…`,
                dir: `auto`,
                className: `w-full rounded-xl border bg-background py-2.5 pl-9 pr-3 outline-none focus:ring-2 focus:ring-ring`,
              }),
            ],
          }),
          w.jsx(`button`, {
            onClick: () => {
              let t = [...e, ...r].map((e) => e.key),
                n = [
                  `name`,
                  `category`,
                  `calories`,
                  `protein`,
                  `carbs`,
                  `fat`,
                  `fiber`,
                  `omega3`,
                  ...t,
                ],
                a = i.map((e) =>
                  [
                    e.name,
                    e.category,
                    e.calories,
                    e.protein,
                    e.carbs,
                    e.fat,
                    e.fiber,
                    e.omega3,
                    ...t.map((t) => e.micros?.[t] ?? ``),
                  ]
                    .map((e) => `"${String(e).replace(/"/g, `""`)}"`)
                    .join(`,`),
                ),
                o = new Blob(
                  [
                    `﻿` +
                      [n.join(`,`), ...a].join(`\r
`),
                  ],
                  { type: `text/csv;charset=utf-8` },
                ),
                s = URL.createObjectURL(o),
                c = document.createElement(`a`);
              (c.href = s),
                (c.download = `apex-foods.csv`),
                c.click(),
                setTimeout(() => URL.revokeObjectURL(s), 1e3),
                f.success(`CSV exported`);
            },
            className: `press flex items-center justify-center rounded-xl border bg-card px-3`,
            "aria-label": `Export CSV`,
            children: w.jsx(S, { className: `h-4 w-4` }),
          }),
        ],
      }),
      w.jsx(`div`, {
        className: `flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]`,
        children: [`All`, ...n].map((e) =>
          w.jsx(
            `button`,
            {
              onClick: () => E(e),
              className: `press whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${T === e ? `bg-primary text-primary-foreground` : `bg-muted text-muted-foreground`}`,
              children: e,
            },
            e,
          ),
        ),
      }),
      w.jsxs(`div`, {
        className: `grid gap-1.5 lg:grid-cols-2 lg:gap-2`,
        children: [
          o &&
            Array.from({ length: 8 }).map((e, t) =>
              w.jsx(`div`, { className: `skeleton h-[58px] rounded-xl` }, t),
            ),
          w.jsx(d, {
            initial: !1,
            mode: `popLayout`,
            children: M.map((e) =>
              w.jsxs(
                l.div,
                {
                  layout: `position`,
                  initial: { opacity: 0, scale: 0.98, y: 7 },
                  animate: { opacity: 1, scale: 1, y: 0 },
                  exit: { opacity: 0, scale: 0.97 },
                  transition: { duration: 0.23, ease: [0.22, 1, 0.36, 1] },
                  className: `flex items-center gap-3 rounded-xl border bg-card p-2.5 shadow-card`,
                  children: [
                    w.jsx(`span`, {
                      className: `flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-lg`,
                      children: foodIcon(e.icon),
                    }),
                    w.jsxs(`div`, {
                      className: `min-w-0 flex-1`,
                      children: [
                        w.jsx(`p`, {
                          className: `truncate text-sm font-semibold`,
                          dir: `auto`,
                          children: e.name,
                        }),
                        w.jsxs(`p`, {
                          className: `text-[11px] text-muted-foreground`,
                          children: [
                            m(e.calories),
                            ` kcal · P`,
                            m(e.protein),
                            ` C`,
                            m(e.carbs),
                            ` F`,
                            m(e.fat),
                          ],
                        }),
                      ],
                    }),
                    w.jsx(`button`, {
                      onClick: () => k(e),
                      className: `press p-1.5 text-muted-foreground`,
                      "aria-label": `Edit food`,
                      children: w.jsx(b, { className: `h-4 w-4` }),
                    }),
                    w.jsx(`button`, {
                      onClick: () => j(e),
                      className: `press p-1.5 text-status-over`,
                      "aria-label": `Delete food`,
                      children: w.jsx(a, { className: `h-4 w-4` }),
                    }),
                  ],
                },
                e.id,
              ),
            ),
          }),
        ],
      }),
      !o &&
        M.length === 0 &&
        w.jsx(`p`, {
          className: `py-8 text-center text-sm text-muted-foreground`,
          children: `No foods found.`,
        }),
      w.jsx(`div`, {
        className: `pointer-events-none sticky bottom-4 z-30 flex justify-center pt-2`,
        children: w.jsxs(`button`, {
          onClick: () => k(`new`),
          className: `press pointer-events-auto flex items-center gap-2 rounded-full gradient-hero px-5 py-3 font-bold text-primary-foreground shadow-pop`,
          children: [w.jsx(s, { className: `h-5 w-5` }), ` Add food`],
        }),
      }),
      w.jsx(t, {
        open: !!A,
        title: `Delete ${A?.name ?? `food`}?`,
        description: `It will be removed from the food database. Meals you already logged stay, with its latest values.`,
        onCancel: () => j(null),
        onConfirm: () => {
          A && g.mutate(A.id, { onSuccess: () => f.success(`Deleted`) }),
            j(null);
        },
      }),
      O &&
        w.jsx(D, {
          saving: u.isPending || h.isPending,
          food: O === `new` ? null : O,
          onClose: () => k(null),
          onSave: (e, fail) => {
            O === `new`
              ? u.mutate(e, {
                  onError: () => fail("Could not add food"),
                  onSuccess: () => {
                    f.success(`Food added`), k(null);
                  },
                })
              : h.mutate(
                  { id: O.id, ...e },
                  {
                    onError: () => fail("Could not update food"),
                    onSuccess: () => {
                      f.success(`Food updated`), k(null);
                    },
                  },
                );
          },
        }),
    ],
  });
}
function D({ saving, food: t, onClose: i, onSave: a }) {
  const [error, setError] = C.useState("");
  const [source, setSource] = C.useState(() => initialSource(t));
  let [o, s] = C.useState({
      name: t?.name ?? ``,
      category: t?.category ?? `Other`,
      icon: t?.icon ?? `🍽️`,
      calories: String(t?.calories ?? ``),
      protein: String(t?.protein ?? ``),
      carbs: String(t?.carbs ?? ``),
      fat: String(t?.fat ?? ``),
      fiber: String(t?.fiber ?? ``),
      omega3: String(t?.omega3 ?? ``),
    }),
    [c, l] = C.useState(() => {
      let n = {};
      return (
        [...e, ...r].forEach(
          (e) =>
            (n[e.key] =
              t?.micros?.[e.key] == null ? `` : String(t.micros[e.key])),
        ),
        n
      );
    }),
    u = () => {
      if (!o.name.trim()) return setError("Name is required");
      setError("");
      let e = {};
      for (let [t, n] of Object.entries(c)) n !== `` && (e[t] = Number(n));
      const protein = resolveSource(source, o);
      if (protein.error) return setError(protein.error);
      Object.assign(e, protein.micros);
      a(
        {
          name: o.name.trim(),
          category: o.category,
          icon: o.icon,
          calories: Number(o.calories) || 0,
          protein: Number(o.protein) || 0,
          carbs: Number(o.carbs) || 0,
          fat: Number(o.fat) || 0,
          fiber: Number(o.fiber) || 0,
          omega3: Number(o.omega3) || 0,
          micros: e,
        },
        setError,
      );
    },
    d = (e, t, n = `g`) =>
      w.jsxs(`label`, {
        className: `block`,
        children: [
          w.jsx(`span`, {
            className: `text-[11px] font-medium text-muted-foreground`,
            children: e,
          }),
          w.jsxs(`div`, {
            className: `relative mt-1`,
            children: [
              w.jsx(`input`, {
                type: `number`,
                value: o[t],
                onChange: (e) => s((n) => ({ ...n, [t]: e.target.value })),
                className: `w-full rounded-lg border bg-background px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-ring`,
              }),
              w.jsx(`span`, {
                className: `absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground`,
                children: n,
              }),
            ],
          }),
        ],
      });
  return w.jsx(ApexDialog, {
    message: error,
    onDismiss: i,
    title: t ? "Edit food" : "Add food",
    footer: w.jsx(`button`, {
      disabled: saving,
      onClick: u,
      className: `press w-full rounded-xl gradient-hero py-3.5 font-bold text-primary-foreground`,
      children: t ? `Save changes` : `Add food`,
    }),
    children: w.jsxs("div", {
      className: "apex-body space-y-4",

      children: [
        w.jsxs("div", {
          className: "food-name-field",
          children: [
            w.jsxs("label", {
              className: "block",
              children: [
                w.jsx(`span`, {
                  className: `text-[11px] font-medium text-muted-foreground`,
                  children: `Name (keep original language)`,
                }),
                w.jsxs("div", {
                  className: "food-name-input",
                  children: [
                    o.icon &&
                      o.icon !== "🍽️" &&
                      w.jsx(
                        "span",
                        {
                          "aria-hidden": true,
                          className: "chosen-icon",
                          children: foodIcon(o.icon),
                        },
                        o.icon,
                      ),
                    w.jsx(`input`, {
                      value: o.name,
                      onChange: (e) =>
                        s((t) => ({ ...t, name: e.target.value })),
                      dir: `auto`,
                      className: `mt-1 w-full rounded-xl border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring`,
                    }),
                  ],
                }),
              ],
            }),
            w.jsx(IconPicker, {
              name: o.name,
              value: o.icon,
              onSelect: (entry) =>
                s((old) => ({
                  ...old,
                  icon: entry.id,
                  category:
                    entry.group === "Supplements" && old.category === "Other"
                      ? "Supplements"
                      : old.category,
                })),
            }),
          ],
        }),
        w.jsxs("label", {
          className: `block`,
          children: [
            w.jsx(`span`, {
              className: `text-[11px] font-medium text-muted-foreground`,
              children: `Category`,
            }),
            w.jsx(`select`, {
              value: o.category,
              onChange: (e) => s((t) => ({ ...t, category: e.target.value })),
              className: `mt-1 w-full rounded-xl border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring`,
              children: n.map((e) => w.jsx(`option`, { children: e }, e)),
            }),
          ],
        }),
        w.jsxs(`div`, {
          children: [
            w.jsx(`p`, {
              className: `mb-2 text-sm font-bold`,
              children: `Macros (per 100g)`,
            }),
            w.jsxs(`div`, {
              className: `grid grid-cols-3 gap-2`,
              children: [
                d(`Calories`, `calories`, `kcal`),
                d(`Protein`, `protein`),
                d(`Carbs`, `carbs`),
                d(`Fat`, `fat`),
                d(`Fiber`, `fiber`),
                d(`Omega-3`, `omega3`),
              ],
            }),
          ],
        }),
        w.jsx(ProteinSourceField, {
          state: source,
          form: o,
          onChange: setSource,
        }),
        w.jsxs(`div`, {
          children: [
            w.jsx(`p`, {
              className: `mb-2 text-sm font-bold`,
              children: `Vitamins (per 100g)`,
            }),
            w.jsx(`div`, {
              className: `grid grid-cols-3 gap-2`,
              children: e.map((e) =>
                w.jsx(
                  O,
                  {
                    label: e.label,
                    unit: e.unit,
                    value: c[e.key],
                    onChange: (t) => l((n) => ({ ...n, [e.key]: t })),
                  },
                  e.key,
                ),
              ),
            }),
          ],
        }),
        w.jsxs(`div`, {
          children: [
            w.jsx(`p`, {
              className: `mb-2 text-sm font-bold`,
              children: `Minerals (per 100g)`,
            }),
            w.jsx(`div`, {
              className: `grid grid-cols-3 gap-2`,
              children: r.map((e) =>
                w.jsx(
                  O,
                  {
                    label: e.label,
                    unit: e.unit,
                    value: c[e.key],
                    onChange: (t) => l((n) => ({ ...n, [e.key]: t })),
                  },
                  e.key,
                ),
              ),
            }),
          ],
        }),
        t &&
          w.jsx(`p`, {
            className: `text-center text-xs text-muted-foreground`,
            children: `Changes also update every past day that includes this food.`,
          }),
      ],
    }),
  });
}
function O({ label: e, unit: t, value: n, onChange: r }) {
  return w.jsxs(`label`, {
    className: `block`,
    children: [
      w.jsx(`span`, {
        className: `block truncate text-[10px] font-medium text-muted-foreground`,
        children: e,
      }),
      w.jsxs(`div`, {
        className: `relative mt-0.5`,
        children: [
          w.jsx(`input`, {
            type: `number`,
            value: n,
            onChange: (e) => r(e.target.value),
            className: `w-full rounded-lg border bg-background px-2 py-1.5 text-sm outline-none focus:ring-2 focus:ring-ring`,
          }),
          w.jsx(`span`, {
            className: `pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-[9px] text-muted-foreground`,
            children: t,
          }),
        ],
      }),
    ],
  });
}
export { E as component };
