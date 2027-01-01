// Animal / plant protein.
// Stored per 100 g inside the food's `micros`, so it needs no database change, scales with
// grams like every other nutrient, and follows food edits back into past days.
import { Zn, er, Yn, cn, ln } from "./index-DtI0eHtB.js";
import { t as Segmented } from "./Segmented-NJzvORBq.js";
import { t as CountUp } from "./CountUp-Bpnw4kmO.js";

const React = er(Zn()),
  { jsx, jsxs } = Yn(),
  motion = cn,
  AnimatePresence = ln;

export const ANIMAL_GOAL = 65;
const EASE = [0.22, 1, 0.36, 1];
const round1 = (n) => Math.round(n * 10) / 10;

/* ---------- suggestion for foods that were never classified ---------- */

function normalize(text) {
  return String(text || "")
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\p{M}ـ]/gu, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
const words = (s) => new Set(normalize(s).split(" "));
const ANIMAL = words(
  "فراخ فرخه دجاج دجاجه صدور وراك اوراك لحم لحمه لحوم كفته كباب كبده قلوب قوانص سمك سمكه اسماك بلطي بوري سلمون تونه تونا سردين رنجه ماكريل فسيخ جمبري سبيط كابوريا بيض بيضه لبن حليب زبادي رايب لبنه جبن جبنه قريش موتزاريلا شيدر رومي قشطه قشده كريمه زبده سمنه بسطرمه لانشون سلامي سوسيس سجق برجر ديك حمام ارنب بط كوارع ممبار بقري كندوز ضاني جملي بتلو بانيه استربس ناجتس واي كازين " +
    "chicken beef meat fish tuna salmon shrimp egg eggs milk yogurt yoghurt cheese whey casein turkey liver lamb veal pastrami sausage burger duck rabbit cottage mozzarella cheddar sardine sardines steak kofta kebab tilapia labneh skyr kefir butter",
);
const PLANT = words(
  "عيش خبز توست رز ارز مكرونه شوفان فول عدس حمص فاصوليا لوبيا بسله طعميه فلافل لوز كاجو فستق بندق مكسرات سوداني طحينه طحينيه سمسم بطاطس بطاطا خضار سلطه خيار طماطم جزر كوسه سبانخ ملوخيه باميه قرنبيط كرنب بروكلي فلفل بصل ثوم موز تفاح برتقال مانجو عنب بلح تمر فراوله بطيخ كنتالوب جوافه تين رمان خوخ مشمش عسل فريك برغل بليله قمح ذره كينوا توفو صويا شيا كشري مشروم " +
    "bread toast rice pasta oat oats oatmeal bean beans lentil lentils chickpea chickpeas hummus falafel almond almonds walnut walnuts cashew pistachio peanut peanuts nuts tahini potato salad cucumber tomato carrot spinach broccoli banana apple orange mango grapes dates strawberry watermelon honey quinoa tofu soy chia flax seeds pea peas corn wheat mushroom avocado",
);
// Names that only sound animal.
const PLANT_PHRASES = [
  "زبده فول",
  "زبده لوز",
  "زبده سوداني",
  "لبن لوز",
  "لبن صويا",
  "لبن شوفان",
  "لبن جوز",
  "حليب لوز",
  "حليب صويا",
  "حليب شوفان",
  "حليب جوز",
  "فلفل رومي",
  "بروتين نباتي",
  "peanut butter",
  "almond butter",
  "almond milk",
  "soy milk",
  "oat milk",
  "coconut milk",
  "plant protein",
  "pea protein",
  "vegan",
];
// Usually both, with no safe ratio to assume.
const COMPOSITE = words("بشاميل باشميل بيتزا محشي حواوشي كيك pizza cake lasagna");
const PLANT_CATEGORIES = ["Grains", "Vegetable", "Fruit", "Legumes", "Nuts"];

function variants(word) {
  const out = [word];
  for (const p of ["وال", "بال", "لل", "ال", "و", "ب"])
    if (word.startsWith(p) && word.length - p.length >= 2)
      out.push(word.slice(p.length));
  return out;
}
export function guessSource(food) {
  const name = normalize(food?.name);
  if (PLANT_PHRASES.some((p) => name.includes(p))) return "plant";
  let animal = false,
    plant = false;
  for (const word of name.split(" "))
    for (const v of variants(word)) {
      if (COMPOSITE.has(v)) return null;
      if (ANIMAL.has(v)) animal = true;
      if (PLANT.has(v)) plant = true;
    }
  if (animal !== plant) return animal ? "animal" : "plant";
  if (animal) return null;
  if (food?.category === "Dairy") return "animal";
  return PLANT_CATEGORIES.includes(food?.category) ? "plant" : null;
}

/* ---------- numbers ---------- */

// Animal and plant grams per 100 g of a food.
function split(food) {
  const total = Number(food?.protein) || 0,
    a = food?.micros?.animal_protein,
    p = food?.micros?.plant_protein;
  if (a != null || p != null) {
    const animal = Number(a) || 0,
      plant = Number(p) || 0,
      scale = animal + plant > total ? total / (animal + plant) : 1;
    return { animal: animal * scale, plant: plant * scale, guessed: false };
  }
  const source = guessSource(food);
  return {
    animal: source === "animal" ? total : 0,
    plant: source === "plant" ? total : 0,
    guessed: source !== null,
  };
}

// Whole percentages that always add up to 100.
function percentages(values) {
  const sum = values.reduce((a, b) => a + b, 0);
  if (sum <= 0) return values.map(() => 0);
  const raw = values.map((v) => (v / sum) * 100),
    out = raw.map(Math.floor);
  raw
    .map((v, i) => [v - out[i], i])
    .sort((a, b) => b[0] - a[0])
    .slice(0, 100 - out.reduce((a, b) => a + b, 0))
    .forEach(([, i]) => out[i]++);
  return out;
}

export function proteinSummary(logs) {
  let total = 0,
    animal = 0,
    plant = 0;
  const unknown = new Set(),
    guessed = new Set();
  for (const log of logs || []) {
    const food = log.food_snapshot,
      factor = (Number(log.grams) || 0) / 100,
      s = split(food),
      grams = (Number(food.protein) || 0) * factor;
    total += grams;
    animal += s.animal * factor;
    plant += s.plant * factor;
    if (grams <= 0) continue;
    if (s.guessed) guessed.add(food.name);
    else if (food.protein - s.animal - s.plant > 0.05) unknown.add(food.name);
  }
  let other = Math.max(0, total - animal - plant);
  if (other < 0.05) other = 0;
  const [animalPct, plantPct, otherPct] = percentages([animal, plant, other]);
  return {
    total,
    animal,
    plant,
    other,
    animalPct,
    plantPct,
    otherPct,
    unknown: [...unknown],
    guessed: [...guessed],
  };
}

/* ---------- shared pieces ---------- */

function SplitBar({ s }) {
  const part = (key, pct) =>
    jsx(
      motion.span,
      {
        className: "ps-seg ps-" + key,
        initial: { width: 0 },
        animate: { width: pct + "%" },
        transition: { duration: 0.9, ease: EASE },
      },
      key,
    );
  return jsxs("div", {
    className: "ps-track",
    role: "img",
    "aria-label": `Animal ${s.animalPct}%, plant ${s.plantPct}%. Goal: at least ${ANIMAL_GOAL}% animal.`,
    children: [
      jsxs("div", {
        className: "ps-bar",
        children: [
          part("animal", s.animalPct),
          part("plant", s.plantPct),
          part("other", s.otherPct),
        ],
      }),
      jsx("i", { className: "ps-goal", style: { left: ANIMAL_GOAL + "%" } }),
    ],
  });
}

function GoalBadge({ s }) {
  const met = s.animalPct >= ANIMAL_GOAL;
  return jsx("span", {
    className: "ps-badge" + (met ? " ps-met" : ""),
    children: met
      ? "Goal reached"
      : `${ANIMAL_GOAL - s.animalPct}% below goal`,
  });
}

function Share({ kind, label, pct, grams }) {
  return jsxs("div", {
    className: "ps-share ps-share-" + kind,
    children: [
      jsxs("span", {
        className: "ps-label",
        children: [jsx("i", { className: "ps-dot ps-" + kind }), label],
      }),
      jsx(CountUp, { value: pct, suffix: "%", className: "ps-pct" }),
      grams != null &&
        jsx(CountUp, {
          value: round1(grams),
          decimals: 1,
          suffix: " g",
          className: "ps-grams",
        }),
    ],
  });
}

/* ---------- Diary: tap the protein ring ---------- */

export function ProteinRings({ logs, children }) {
  const [open, setOpen] = React.useState(false),
    id = React.useId(),
    s = React.useMemo(() => proteinSummary(logs), [logs]);
  const rings = children.map((ring, i) =>
    i === 1
      ? jsx(
          "button",
          {
            type: "button",
            className: "press ps-ring",
            "aria-expanded": open,
            "aria-controls": id,
            "aria-label": "Protein: animal and plant share",
            onClick: () => setOpen((v) => !v),
            children: ring,
          },
          "protein",
        )
      : jsx("div", { children: ring }, i),
  );
  return jsxs("div", {
    children: [
      jsx("div", { className: "grid grid-cols-4 gap-1", children: rings }),
      jsx(AnimatePresence, {
        initial: false,
        children:
          open &&
          jsx(
            motion.div,
            {
              id,
              className: "overflow-hidden",
              initial: { height: 0, opacity: 0 },
              animate: { height: "auto", opacity: 1 },
              exit: { height: 0, opacity: 0 },
              transition: { duration: 0.28, ease: EASE },
              children: jsx("div", {
                className: "ps-panel",
                children:
                  s.total > 0
                    ? jsxs("div", {
                        children: [
                          jsxs("div", {
                            className: "ps-row",
                            children: [
                              jsx(Share, {
                                kind: "animal",
                                label: "Animal",
                                pct: s.animalPct,
                              }),
                              jsx(Share, {
                                kind: "plant",
                                label: "Plant",
                                pct: s.plantPct,
                              }),
                              s.otherPct > 0 &&
                                jsx(Share, {
                                  kind: "other",
                                  label: "Unclassified",
                                  pct: s.otherPct,
                                }),
                            ],
                          }),
                          jsx(SplitBar, { s }),
                          jsxs("div", {
                            className: "ps-foot",
                            children: [
                              jsx("span", {
                                children: `Goal: ${ANIMAL_GOAL}%+ animal`,
                              }),
                              jsx(GoalBadge, { s }),
                            ],
                          }),
                        ],
                      })
                    : jsx("p", {
                        className: "ps-empty",
                        children: "No protein logged yet.",
                      }),
              }),
            },
            "panel",
          ),
      }),
    ],
  });
}

/* ---------- Review: always visible ---------- */

const list = (names) =>
  names.slice(0, 3).join("، ") +
  (names.length > 3 ? ` +${names.length - 3}` : "");

export function ProteinCard({ logs, loading }) {
  const s = React.useMemo(() => proteinSummary(logs), [logs]);
  return jsxs("section", {
    className: "rounded-2xl border bg-card p-4 shadow-card",
    "data-protein-source": true,
    children: [
      jsxs("div", {
        className: "mb-3 flex items-center justify-between gap-2",
        children: [
          jsx("h2", { className: "font-bold", children: "Protein source" }),
          !loading && s.total > 0 && jsx(GoalBadge, { s }),
        ],
      }),
      loading
        ? jsx("div", { className: "skeleton h-24 rounded-xl" })
        : s.total <= 0
          ? jsx("p", {
              className: "text-sm text-muted-foreground",
              children: "No protein logged on this day.",
            })
          : jsxs("div", {
              children: [
                jsxs("div", {
                  className: "ps-tiles",
                  children: [
                    jsx(Share, {
                      kind: "animal",
                      label: "Animal",
                      pct: s.animalPct,
                      grams: s.animal,
                    }),
                    jsx(Share, {
                      kind: "plant",
                      label: "Plant",
                      pct: s.plantPct,
                      grams: s.plant,
                    }),
                  ],
                }),
                jsx(SplitBar, { s }),
                jsx("div", {
                  className: "ps-foot",
                  children: jsx("span", {
                    children: `Goal: ${ANIMAL_GOAL}% or more from animal protein`,
                  }),
                }),
                s.other > 0 &&
                  jsxs("p", {
                    className: "ps-note",
                    children: [
                      `Unclassified: ${round1(s.other)} g (${s.otherPct}%). Set the protein source for: `,
                      jsx("bdi", { children: list(s.unknown) }),
                    ],
                  }),
                s.guessed.length > 0 &&
                  jsxs("p", {
                    className: "ps-note",
                    children: [
                      "Classified from the name, check in Food Database: ",
                      jsx("bdi", { children: list(s.guessed) }),
                    ],
                  }),
              ],
            }),
    ],
  });
}

/* ---------- Food editor ---------- */

const OPTIONS = [
  { value: "animal", label: "Animal" },
  { value: "plant", label: "Plant" },
  { value: "mixed", label: "Mixed" },
];

// `type: undefined` means the user has not chosen, so the name suggestion applies.
export function initialSource(food) {
  const a = food?.micros?.animal_protein,
    p = food?.micros?.plant_protein;
  if (a == null && p == null) return { type: undefined, animal: "" };
  const type =
    Number(a) > 0 && Number(p) > 0
      ? "mixed"
      : Number(p) > 0
        ? "plant"
        : "animal";
  return { type, animal: type === "mixed" ? String(a) : "" };
}

// What to save for this food, or an error to show.
export function resolveSource(state, form) {
  const total = Number(form.protein) || 0,
    type = state.type ?? guessSource(form);
  if (total <= 0 || !type) return { micros: {} };
  let animal = type === "animal" ? total : 0;
  if (type === "mixed") {
    if (state.animal === "")
      return { error: "Enter the animal or plant protein grams" };
    animal = Number(state.animal);
    if (!(animal >= 0 && animal <= total))
      return { error: `Animal + plant must equal ${total} g of protein` };
  }
  return {
    micros: {
      animal_protein: Math.round(animal * 100) / 100,
      plant_protein: Math.round((total - animal) * 100) / 100,
    },
  };
}

export function ProteinSourceField({ state, form, onChange }) {
  const total = Number(form.protein) || 0,
    type = state.type ?? guessSource(form),
    animal = state.animal,
    valid =
      animal !== "" &&
      total > 0 &&
      Number(animal) >= 0 &&
      Number(animal) <= total,
    rest = (v) =>
      v === "" || total <= 0
        ? ""
        : String(Math.round((total - Number(v)) * 100) / 100);
  const input = (label, value, set) =>
    jsxs("label", {
      className: "block",
      children: [
        jsx("span", {
          className: "text-[11px] font-medium text-muted-foreground",
          children: label,
        }),
        jsxs("div", {
          className: "relative mt-1",
          children: [
            jsx("input", {
              type: "number",
              inputMode: "decimal",
              value,
              disabled: total <= 0,
              onChange: (e) => set(e.target.value),
              className:
                "w-full rounded-lg border bg-background px-2.5 py-2 text-sm outline-none focus:ring-2 focus:ring-ring",
            }),
            jsx("span", {
              className:
                "pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground",
              children: "g",
            }),
          ],
        }),
      ],
    });
  return jsxs("div", {
    "data-protein-field": true,
    children: [
      jsx("p", { className: "mb-2 text-sm font-bold", children: "Protein source" }),
      jsx(Segmented, {
        size: "sm",
        value: type,
        options: OPTIONS,
        onChange: (v) => onChange({ ...state, type: v }),
      }),
      jsx(AnimatePresence, {
        initial: false,
        children:
          type === "mixed" &&
          jsx(
            motion.div,
            {
              className: "overflow-hidden",
              initial: { height: 0, opacity: 0 },
              animate: { height: "auto", opacity: 1 },
              exit: { height: 0, opacity: 0 },
              transition: { duration: 0.28, ease: EASE },
              children: jsxs("div", {
                className: "ps-mixed",
                children: [
                  jsxs("div", {
                    className: "grid grid-cols-2 gap-2",
                    children: [
                      input("Animal (per 100g)", animal, (v) =>
                        onChange({ type: "mixed", animal: v }),
                      ),
                      input("Plant (per 100g)", rest(animal), (v) =>
                        onChange({ type: "mixed", animal: rest(v) }),
                      ),
                    ],
                  }),
                  jsx("p", {
                    className: "ps-note",
                    children:
                      total <= 0
                        ? "Enter the protein amount above first."
                        : valid
                          ? `${percentages([Number(animal), total - Number(animal)])[0]}% animal · ${percentages([Number(animal), total - Number(animal)])[1]}% plant`
                          : `Type one and the other fills in. Total: ${total} g.`,
                  }),
                ],
              }),
            },
            "mixed",
          ),
      }),
      state.type === undefined &&
        total > 0 &&
        jsx("p", {
          className: "ps-note",
          children: type
            ? "Suggested from the name. Change it if it's wrong."
            : "Choose a source so this protein is counted.",
        }),
    ],
  });
}
