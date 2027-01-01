import { ProteinCard } from "./apex-protein.js";
import {
  $ as e,
  Bt as t,
  D as n,
  E as r,
  Gn as i,
  I as a,
  Kt as o,
  Qt as s,
  S as c,
  X as l,
  Y as u,
  Yn as d,
  Zn as f,
  a as p,
  an as m,
  er as h,
  et as g,
  g as _,
  lt as v,
  m as y,
  n as b,
  on as x,
  qt as S,
  rn as C,
  rt as w,
  s as T,
  sn as E,
  u as D,
  x as O,
  y as k,
} from "./index-DtI0eHtB.js";
import { n as A, t as j } from "./salad-QTMOx9OA.js";
import { o as M, t as N } from "./program-FqEqWmOs.js";
import { n as P, t as F } from "./StatusBadge-Dw74kDSa.js";
import { t as I } from "./Segmented-NJzvORBq.js";
import { t as L } from "./CountUp-Bpnw4kmO.js";
var R = m(`beef`, [
    [
      `path`,
      {
        d: `M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3`,
        key: `cisjcv`,
      },
    ],
    [
      `path`,
      {
        d: `m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5`,
        key: `5byaag`,
      },
    ],
    [`circle`, { cx: `12.5`, cy: `8.5`, r: `2.5`, key: `9738u8` }],
  ]),
  z = m(`calendar-check`, [
    [`path`, { d: `M8 2v4`, key: `1cmpym` }],
    [`path`, { d: `M16 2v4`, key: `4m81vk` }],
    [
      `rect`,
      { width: `18`, height: `18`, x: `3`, y: `4`, rx: `2`, key: `1hopcy` },
    ],
    [`path`, { d: `M3 10h18`, key: `8toen8` }],
    [`path`, { d: `m9 16 2 2 4-4`, key: `19s6y9` }],
  ]),
  B = m(`pill`, [
    [
      `path`,
      {
        d: `m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z`,
        key: `wa1lgi`,
      },
    ],
    [`path`, { d: `m8.5 8.5 7 7`, key: `rvfmvr` }],
  ]),
  V = m(`target`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`circle`, { cx: `12`, cy: `12`, r: `6`, key: `1vlfrh` }],
    [`circle`, { cx: `12`, cy: `12`, r: `2`, key: `1c9p78` }],
  ]),
  H = h(f()),
  U = 0.9;
function W(e, t, n) {
  let { from: i, today: a, firstLogDate: o, proteinTarget: s } = n,
    c = {};
  for (let t of e) (c[t.log_date] ||= []).push(t);
  let l = new Map(t.map((e) => [e.review_date, e])),
    d = [o, t[0]?.review_date].filter((e) => !!e).sort(),
    f = d[0] && d[0] > i ? d[0] : i,
    p = [];
  for (let e = f; d.length > 0 && e <= a; e = u(e, 1)) {
    let t = c[e],
      n = l.get(e),
      i = `none`,
      u = n?.exercise_completed == null && n?.exercise_adherence == null;
    n?.exercise_planned &&
      !(e === a && u) &&
      (i = (
        n.exercise_adherence == null
          ? n.exercise_completed
          : Number(n.exercise_adherence) >= 50
      )
        ? `hit`
        : `miss`);
    let d = `none`,
      f = !!t && s > 0 && r(t).protein >= s * 0.9;
    o && e >= o && s > 0 && (e < a || f) && (d = f ? `hit` : `miss`),
      p.push({ date: e, gym: i, protein: d, logged: !!t });
  }
  let m = (e, t) => p.filter((n) => (t ? n[e] === t : n[e] !== `none`)).length;
  return {
    days: p,
    gymDone: m(`gym`, `hit`),
    gymPlanned: m(`gym`),
    proteinHit: m(`protein`, `hit`),
    proteinDays: m(`protein`),
    notLogged: p.filter((e) => e.protein === `miss` && !e.logged).length,
  };
}
var G = d(),
  K = [
    { value: `7`, label: `7 days` },
    { value: `30`, label: `30 days` },
    { value: `90`, label: `90 days` },
  ];
function ee({ profile: e }) {
  let [t, r] = H.useState(`30`),
    a = g(),
    o = u(a, -(Number(t) - 1)),
    { data: s, isLoading: c } = D(),
    { data: l, isLoading: d } = i({
      ...b(e.id, o, a),
      refetchOnMount: `always`,
    }),
    f = H.useMemo(
      () =>
        l && !c
          ? W(n(l.logs, s), l.reviews, {
              from: o,
              today: a,
              firstLogDate: l.firstLogDate,
              proteinTarget: Number(e.protein_target),
            })
          : null,
      [l, s, c, o, a, e.protein_target],
    );
  return G.jsxs(`section`, {
    className: `rounded-2xl border bg-card p-4 shadow-card`,
    children: [
      G.jsxs(`h2`, {
        className: `mb-3 flex items-center gap-2 font-bold`,
        children: [
          G.jsx(z, { className: `h-4 w-4 text-primary` }),
          ` Consistency`,
        ],
      }),
      G.jsx(I, { size: `sm`, value: t, onChange: r, options: K }),
      f
        ? G.jsxs(`div`, {
            className: `mt-4 space-y-5`,
            children: [
              G.jsx(q, {
                icon: G.jsx(A, { className: `h-4 w-4 text-primary` }),
                label: `Gym`,
                done: f.gymDone,
                total: f.gymPlanned,
                unit: `planned day`,
                days: f.days,
                kind: `gym`,
                empty: `No workout days marked yet. Set “Exercise planned” in the End of Day Check-in.`,
                note: `A planned day counts when at least 50% of the workout is done.`,
              }),
              G.jsx(q, {
                icon: G.jsx(R, { className: `h-4 w-4 text-primary` }),
                label: `Protein`,
                done: f.proteinHit,
                total: f.proteinDays,
                unit: `day`,
                days: f.days,
                kind: `protein`,
                empty: `No food logged in this period.`,
                note: `Counts at ${k(Number(e.protein_target) * U)} g or more (90% of ${k(Number(e.protein_target))} g).${f.notLogged ? ` ${f.notLogged} day${f.notLogged === 1 ? `` : `s`} had nothing logged.` : ``}`,
              }),
            ],
          })
        : d || c
          ? G.jsxs(`div`, {
              className: `mt-3 space-y-3`,
              children: [
                G.jsx(`div`, { className: `skeleton h-24 rounded-xl` }),
                G.jsx(`div`, { className: `skeleton h-24 rounded-xl` }),
              ],
            })
          : G.jsx(`p`, {
              className: `mt-3 text-sm text-muted-foreground`,
              children: `This period isn't saved on your phone yet.`,
            }),
    ],
  });
}
function q({
  icon: e,
  label: t,
  done: n,
  total: r,
  unit: i,
  days: a,
  kind: o,
  empty: s,
  note: c,
}) {
  return G.jsxs(`div`, {
    "data-score": o,
    children: [
      G.jsxs(`div`, {
        className: `flex items-baseline justify-between gap-2`,
        children: [
          G.jsxs(`span`, {
            className: `flex items-center gap-2 text-sm font-semibold`,
            children: [e, ` `, t],
          }),
          r > 0 &&
            G.jsxs(`span`, {
              className: `text-sm text-muted-foreground`,
              children: [
                G.jsx(`span`, {
                  className: `text-2xl font-extrabold tabular-nums text-foreground`,
                  children: n,
                }),
                ` of`,
                ` `,
                r,
                ` `,
                r === 1 ? i : `${i}s`,
              ],
            }),
        ],
      }),
      r === 0
        ? G.jsx(`p`, {
            className: `mt-1 text-xs text-muted-foreground`,
            children: s,
          })
        : G.jsxs(G.Fragment, {
            children: [
              G.jsx(`div`, {
                className: `mt-2 flex flex-wrap gap-1`,
                role: `img`,
                "aria-label": `${t}: ${n} of ${r}`,
                children: a.map((e) =>
                  G.jsx(
                    `span`,
                    {
                      title: l(e.date).toLocaleDateString(`en-US`, {
                        month: `short`,
                        day: `numeric`,
                      }),
                      className: v(
                        `h-3.5 w-3.5 rounded-[4px]`,
                        e[o] === `hit` && `gradient-hero`,
                        e[o] === `miss` && `bg-status-over/35`,
                        e[o] === `none` && `border border-border`,
                      ),
                    },
                    e.date,
                  ),
                ),
              }),
              G.jsx(`p`, {
                className: `mt-1.5 text-[11px] text-muted-foreground`,
                children: c,
              }),
            ],
          }),
    ],
  });
}
var J = 7700,
  te = { lose: [0.25, 0.5, 0.75], gain: [0.25, 0.5] },
  ne = (e) => Math.round(l(e).getTime() / 864e5);
function re(e, t) {
  let n = u(t, -41),
    r = e.filter((e) => e.entry_date >= n && e.entry_date <= t);
  if (r.length < 3) return null;
  let i = r.map((e) => ne(e.entry_date));
  if (Math.max(...i) - Math.min(...i) < 13) return null;
  let a = r.map((e) => Number(e.weight)),
    o = i.reduce((e, t) => e + t, 0) / i.length,
    s = a.reduce((e, t) => e + t, 0) / a.length;
  return (
    (i.reduce((e, t, n) => e + (t - o) * (a[n] - s), 0) /
      i.reduce((e, t) => e + (t - o) ** 2, 0)) *
    7
  );
}
function ie(e, t, n) {
  let r = Math.abs(e) / Math.abs(t);
  if (r > 156) return { duration: `over 3 years`, date: null };
  let i = l(u(n, Math.round(r * 7))).toLocaleDateString(`en-US`, {
      month: `short`,
      day: `numeric`,
      year: `numeric`,
    }),
    a = Math.max(1, Math.round(r));
  return {
    duration:
      a <= 20
        ? `~${a} week${a === 1 ? `` : `s`}`
        : `~${Math.round(r / 4.345)} months`,
    date: i,
  };
}
function Y(e, t) {
  return {
    sex: e.sex,
    age: Number(e.age) || 0,
    height_cm: Number(e.height_cm) || 0,
    weight_kg: t,
    body_fat_pct: e.body_fat_pct,
    activity_level: Number(e.activity_level) || 1.55,
    goal: e.diet_goal,
    protein_per_kg: Number(e.protein_per_kg) || 2,
    fat_pct: Number(e.fat_pct) || 25,
    calorie_adjust: Number(e.calorie_adjust ?? 500),
  };
}
function X(e, t, n, r) {
  let i = Math.round((r * J) / 7),
    a = w(e.calc_formula ?? `mifflin`, {
      ...Y(e, t),
      goal: n,
      calorie_adjust: i,
    });
  return a ? { ...a, calorie_adjust: i } : null;
}
var Z = (e) => `${k(e, 1)} kg`,
  ae = (e) =>
    l(e).toLocaleDateString(`en-US`, { month: `short`, day: `numeric` });
function oe({ profile: e }) {
  let { refetchProfiles: t } = x(),
    { data: n = [] } = _(e.id),
    r = g(),
    i = e.target_weight == null ? null : Number(e.target_weight),
    [o, s] = H.useState(i == null ? `` : String(i)),
    [c, l] = H.useState(!1),
    [u, d] = H.useState(null);
  H.useEffect(() => s(i == null ? `` : String(i)), [i, e.id]);
  let f = n[n.length - 1],
    p = f
      ? Number(f.weight)
      : e.current_weight == null
        ? null
        : Number(e.current_weight),
    m = Number(o),
    h = o !== `` && m >= 30 && m <= 300,
    y = async (n, r) => {
      l(!0);
      let { error: i } = await E.from(`profiles`).update(n).eq(`id`, e.id);
      return (
        l(!1), i ? (S.error(`Could not save`), !1) : (t(), S.success(r), !0)
      );
    },
    b = p != null && i != null ? p - i : null,
    T = b != null && Math.abs(b) < 0.5,
    D = b != null && b < 0 ? `gain` : `lose`,
    O = D === `lose` ? -1 : 1,
    A = n[0],
    j = A ? Number(A.weight) : null,
    M =
      j != null && p != null && i != null && (j - i) * O < -0.5
        ? Math.min(1, Math.max(0, (j - p) / (j - i)))
        : null,
    P = re(n, r),
    F =
      p == null
        ? null
        : w(e.calc_formula ?? `mifflin`, { ...Y(e, p), goal: `maintain` }),
    I = F ? ((e.calorie_target - F.tdee) * 7) / J : null,
    L = (e) => {
      let t = ie(b, e, r);
      return t.date ? `${t.duration} · ${t.date}` : t.duration;
    },
    R,
    z;
  (R =
    b == null
      ? ``
      : P == null
        ? `Needs 3+ weigh-ins spread over at least 2 weeks.`
        : Math.abs(P) < 0.05
          ? `Your weight has been steady lately.`
          : Math.sign(P) === O
            ? `${k(Math.abs(P), 2)} kg/week → ${L(P)}`
            : `Moving away from the goal (${P > 0 ? `+` : `−`}${k(Math.abs(P), 2)} kg/week).`),
    (z =
      b == null
        ? ``
        : I == null
          ? `Complete your age and height (and body fat, if your formula uses it) in Profile.`
          : Math.abs(I) < 0.05
            ? `${k(e.calorie_target)} kcal/day keeps you about where you are.`
            : Math.sign(I) === O
              ? `${k(e.calorie_target)} kcal/day ≈ ${k(Math.abs(I), 2)} kg/week → ${L(I)}`
              : `${k(e.calorie_target)} kcal/day points away from the goal.`);
  let B = e.sex === `female` ? 1200 : 1500,
    U = Number(e.height_cm) || 0,
    W = i != null && U > 0 && i / (U / 100) ** 2 < 18.5,
    K = u != null && p != null ? X(e, p, D, u) : null;
  return G.jsxs(`section`, {
    className: `rounded-2xl border bg-card p-4 shadow-card`,
    children: [
      G.jsxs(`h2`, {
        className: `mb-3 flex items-center gap-2 font-bold`,
        children: [
          G.jsx(V, { className: `h-4 w-4 text-primary` }),
          ` Weight goal`,
        ],
      }),
      G.jsxs(`form`, {
        className: `flex gap-2`,
        onSubmit: (e) => {
          e.preventDefault(),
            h && m !== i && y({ target_weight: m }, `Goal weight saved`);
        },
        children: [
          G.jsxs(`div`, {
            className: `relative flex-1`,
            children: [
              G.jsx(`input`, {
                type: `number`,
                inputMode: `decimal`,
                step: `0.1`,
                value: o,
                onChange: (e) => s(e.target.value),
                "aria-label": `Goal weight in kg`,
                placeholder: `Goal weight`,
                className: `w-full rounded-xl border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring`,
              }),
              G.jsx(`span`, {
                className: `absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground`,
                children: `kg`,
              }),
            ],
          }),
          G.jsx(`button`, {
            type: `submit`,
            disabled: !h || m === i || c,
            className: `press rounded-xl gradient-hero px-4 text-sm font-bold text-primary-foreground disabled:opacity-50`,
            children: `Save goal`,
          }),
        ],
      }),
      p == null
        ? G.jsx(`p`, {
            className: `mt-3 text-sm text-muted-foreground`,
            children: `Log your weight on the Daily page first.`,
          })
        : b == null
          ? G.jsxs(`p`, {
              className: `mt-3 text-sm text-muted-foreground`,
              children: [
                `Enter the weight you want to reach. Your latest weigh-in is `,
                Z(p),
                `.`,
              ],
            })
          : G.jsxs(G.Fragment, {
              children: [
                G.jsxs(`div`, {
                  className: `mt-3 grid grid-cols-3 gap-2 text-center`,
                  children: [
                    G.jsx(Q, { label: `Now`, value: Z(p) }),
                    G.jsx(Q, { label: `Goal`, value: Z(i) }),
                    G.jsx(Q, {
                      label: `To go`,
                      value: T ? `0 kg` : Z(Math.abs(b)),
                    }),
                  ],
                }),
                M != null &&
                  G.jsxs(`div`, {
                    className: `mt-3`,
                    children: [
                      G.jsx(`div`, {
                        className: `h-2 overflow-hidden rounded-full bg-muted`,
                        children: G.jsx(`div`, {
                          className: `h-full rounded-full gradient-hero transition-[width] duration-700 ease-out`,
                          style: { width: `${M * 100}%` },
                        }),
                      }),
                      G.jsxs(`p`, {
                        className: `mt-1 text-[11px] text-muted-foreground`,
                        children: [
                          Math.round(M * 100),
                          `% of the way since `,
                          Z(j),
                          ` on`,
                          ` `,
                          ae(A.entry_date),
                        ],
                      }),
                    ],
                  }),
                W &&
                  G.jsx(`p`, {
                    className: `mt-3 rounded-xl border border-status-over/40 p-2.5 text-xs text-status-over`,
                    children: `This goal is below a healthy weight for your height (BMI under 18.5).`,
                  }),
                T
                  ? G.jsx(`p`, {
                      className: `mt-3 rounded-xl bg-primary/10 p-3 text-sm font-semibold`,
                      children: `You're at your goal weight.`,
                    })
                  : G.jsxs(G.Fragment, {
                      children: [
                        G.jsx(`h3`, {
                          className: `mt-4 text-xs font-bold uppercase tracking-wide text-muted-foreground`,
                          children: `Time left`,
                        }),
                        G.jsxs(`dl`, {
                          className: `mt-1.5 space-y-2 text-sm`,
                          children: [
                            G.jsxs(`div`, {
                              children: [
                                G.jsx(`dt`, {
                                  className: `font-semibold`,
                                  children: `At your real pace (last 6 weeks)`,
                                }),
                                G.jsx(`dd`, {
                                  className: `text-muted-foreground`,
                                  children: R,
                                }),
                              ],
                            }),
                            G.jsxs(`div`, {
                              children: [
                                G.jsx(`dt`, {
                                  className: `font-semibold`,
                                  children: `On your current calorie target`,
                                }),
                                G.jsx(`dd`, {
                                  className: `text-muted-foreground`,
                                  children: z,
                                }),
                              ],
                            }),
                          ],
                        }),
                        F &&
                          G.jsxs(G.Fragment, {
                            children: [
                              G.jsx(`h3`, {
                                className: `mt-4 text-xs font-bold uppercase tracking-wide text-muted-foreground`,
                                children: `Plan: pick a weekly pace`,
                              }),
                              G.jsx(`div`, {
                                className: `mt-1.5 space-y-1.5`,
                                children: te[D].map((t) => {
                                  let n = X(e, p, D, t),
                                    r = n.calories < B,
                                    i =
                                      e.diet_goal === D &&
                                      Number(e.calorie_adjust) ===
                                        n.calorie_adjust &&
                                      Math.abs(e.calorie_target - n.calories) <
                                        60;
                                  return G.jsxs(
                                    `button`,
                                    {
                                      onClick: () => d(t),
                                      disabled: r || i || c,
                                      className: v(
                                        `press flex w-full items-center justify-between gap-2 rounded-xl border p-2.5 text-left`,
                                        i
                                          ? `border-primary bg-primary/5`
                                          : `bg-background`,
                                        r && `opacity-50`,
                                      ),
                                      children: [
                                        G.jsxs(`span`, {
                                          children: [
                                            G.jsxs(`span`, {
                                              className: `block text-sm font-bold`,
                                              children: [
                                                t,
                                                ` kg/week · `,
                                                k(n.calories),
                                                ` kcal`,
                                              ],
                                            }),
                                            G.jsx(`span`, {
                                              className: `block text-[11px] text-muted-foreground`,
                                              children: r
                                                ? `Below ${k(B)} kcal/day, too low`
                                                : L(t),
                                            }),
                                          ],
                                        }),
                                        i
                                          ? G.jsxs(`span`, {
                                              className: `flex items-center gap-1 text-xs font-bold text-primary`,
                                              children: [
                                                G.jsx(C, {
                                                  className: `h-4 w-4`,
                                                }),
                                                ` Current`,
                                              ],
                                            })
                                          : !r &&
                                            G.jsx(`span`, {
                                              className: `text-xs font-bold text-primary`,
                                              children: `Use`,
                                            }),
                                      ],
                                    },
                                    t,
                                  );
                                }),
                              }),
                            ],
                          }),
                        G.jsx(`p`, {
                          className: `mt-3 text-[11px] text-muted-foreground`,
                          children: `Estimates use about 7,700 kcal per kg. Real progress varies, so go by your weigh-ins.`,
                        }),
                      ],
                    }),
              ],
            }),
      G.jsx(a, {
        open: !!K,
        title: `Use ${u} kg/week?`,
        description: K
          ? `Your daily targets become ${k(K.calories)} kcal · ${K.protein} g protein · ${K.carbs} g carbs · ${K.fat} g fat.`
          : ``,
        confirmLabel: `Use this plan`,
        destructive: !1,
        onCancel: () => d(null),
        onConfirm: async () => {
          K &&
            p != null &&
            (d(null),
            (await y(
              {
                diet_goal: D,
                calorie_adjust: K.calorie_adjust,
                calorie_target: K.calories,
                protein_target: K.protein,
                carb_target: K.carbs,
                fat_target: K.fat,
                current_weight: p,
              },
              `Daily targets updated`,
            )) && N(e.id));
        },
      }),
    ],
  });
}
function Q({ label: e, value: t }) {
  return G.jsxs(`div`, {
    className: `rounded-xl border bg-background py-2`,
    children: [
      G.jsx(`div`, {
        className: `text-base font-extrabold tabular-nums`,
        children: t,
      }),
      G.jsx(`div`, {
        className: `text-[11px] font-medium text-muted-foreground`,
        children: e,
      }),
    ],
  });
}
function se() {
  let { currentProfile: n } = x(),
    i = n?.id ?? null,
    [a, l] = e(),

    { data: f } = p(i, a),
    { data: m = [], isLoading: h } = T(i, a),
    { data: g = [] } = _(i),
    { data: v = [] } = y(i),
    b = H.useMemo(() => r(m), [m]),
    S = n,
    C = g.find((e) => e.entry_date === a)?.weight ?? null,
    w = H.useMemo(() => {
      let e = O(v),
        r = n?.sex,
        i = t.filter((t) => {
          let n = e[t.key]?.rda ?? o(t, r);
          return n != null && n > 0;
        });
      if (i.length === 0) return null;
      let a = i.reduce((t, n) => {
        let i = e[n.key]?.rda ?? o(n, r),
          a = b.micros[n.key] || 0;
        return t + Math.min(100, (a / i) * 100);
      }, 0);
      return Math.round(a / i.length);
    }, [v, b, n?.sex]);
  if (!S) return null;
  let E = [
    [`Calories`, b.calories, S.calorie_target, `kcal`],
    [`Protein`, b.protein, S.protein_target, `g`],
    [`Carbs`, b.carbs, S.carb_target, `g`],
    [`Fat`, b.fat, S.fat_target, `g`],
    [`Fiber`, b.fiber, S.fiber_target, `g`],
  ];
  return G.jsxs(`div`, {
    className: `space-y-4`,
    children: [
G.jsxs(G.Fragment, {
















            children: [
              G.jsx(P, { date: a, onChange: l }),
              G.jsxs(`div`, {
                className: `grid gap-4 lg:grid-cols-2 lg:items-start`,
                children: [
                  G.jsxs("div", { className: "space-y-4", children: [G.jsxs(`section`, {
                    className: `rounded-2xl border bg-card p-4 shadow-card`,
                    children: [
                      G.jsx(`h2`, {
                        className: `mb-3 font-bold`,
                        children: `Daily summary`,
                      }),
                      h
                        ? G.jsx(`div`, {
                            className: `space-y-3`,
                            children: E.map(([e]) =>
                              G.jsx(
                                `div`,
                                { className: `skeleton h-5 rounded-md` },
                                e,
                              ),
                            ),
                          })
                        : G.jsx(`div`, {
                            className: `space-y-3`,
                            children: E.map(([e, t, n, r]) => {
                              let i = n > 0 ? Math.min(100, (t / n) * 100) : 0;
                              return G.jsxs(
                                `div`,
                                {
                                  children: [
                                    G.jsxs(`div`, {
                                      className: `flex items-center justify-between text-sm`,
                                      children: [
                                        G.jsx(`span`, {
                                          className: `font-medium`,
                                          children: e,
                                        }),
                                        G.jsxs(`span`, {
                                          className: `flex items-center gap-2`,
                                          children: [
                                            G.jsx(F, { status: c(t, n) }),
                                            G.jsxs(`span`, {
                                              className: `tabular-nums text-muted-foreground`,
                                              children: [
                                                k(t),
                                                ` / `,
                                                k(n),
                                                ` `,
                                                r,
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    G.jsx(`div`, {
                                      className: `mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted`,
                                      children: G.jsx(`div`, {
                                        className: `h-full rounded-full gradient-hero transition-[width] duration-700 ease-out`,
                                        style: { width: `${i}%` },
                                      }),
                                    }),
                                  ],
                                },
                                e,
                              );
                            }),
                          }),
                    ],
                  }),
                  G.jsx(ProteinCard, { logs: m, loading: h })] }),
                  G.jsxs(`section`, {
                    className: `rounded-2xl border bg-card p-4 shadow-card`,
                    children: [
                      G.jsx(`h2`, {
                        className: `mb-3 font-bold`,
                        children: `Body & lifestyle`,
                      }),
                      G.jsxs(`div`, {
                        className: `space-y-3`,
                        children: [
                          G.jsx($, {
                            icon: G.jsx(M, {
                              className: `h-4 w-4 text-primary`,
                            }),
                            label: `Weight`,
                            value:
                              C == null
                                ? `—`
                                : G.jsx(L, {
                                    value: Number(C),
                                    decimals: 1,
                                    suffix: ` kg`,
                                  }),
                          }),
                          G.jsx($, {
                            icon: G.jsx(s, {
                              className: `h-4 w-4 text-primary`,
                            }),
                            label: `Sleep`,
                            value:
                              f?.sleep_hours == null
                                ? `—`
                                : G.jsx(L, {
                                    value: Number(f.sleep_hours),
                                    decimals: 1,
                                    suffix: ` h`,
                                  }),
                          }),
                          G.jsx($, {
                            icon: G.jsx(A, {
                              className: `h-4 w-4 text-primary`,
                            }),
                            label: `Exercise adherence`,
                            value:
                              f?.exercise_adherence == null
                                ? `—`
                                : G.jsx(L, {
                                    value: f.exercise_adherence,
                                    suffix: `%`,
                                  }),
                          }),
                          G.jsx($, {
                            icon: G.jsx(j, {
                              className: `h-4 w-4 text-primary`,
                            }),
                            label: `Diet adherence`,
                            value:
                              f?.diet_adherence == null
                                ? `—`
                                : G.jsx(L, {
                                    value: f.diet_adherence,
                                    suffix: `%`,
                                  }),
                          }),
                          G.jsx($, {
                            icon: G.jsx(B, {
                              className: `h-4 w-4 text-primary`,
                            }),
                            label: `Vitamins & minerals`,
                            value:
                              w == null
                                ? `—`
                                : G.jsx(L, { value: w, suffix: `%` }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
    ],
  });
}
function $({ icon: e, label: t, value: n }) {
  return G.jsxs(`div`, {
    className: `flex items-center justify-between text-sm`,
    children: [
      G.jsxs(`span`, {
        className: `flex items-center gap-2 font-medium`,
        children: [e, ` `, t],
      }),
      G.jsx(`span`, { className: `font-bold tabular-nums`, children: n }),
    ],
  });
}
export function Progress({profile:S}){return G.jsxs(`div`, {
            className: `grid gap-4 lg:grid-cols-2 lg:items-start`,
            children: [
              G.jsx(ee, { profile: S }, S.id),
              G.jsx(oe, { profile: S }, `goal:${S.id}`),
            ],
          });} export { se as component };
