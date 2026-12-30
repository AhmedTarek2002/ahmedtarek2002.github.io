import rows from "./apex-catalog.js";
const synonyms = {
  ارز: "رز",
  اروز: "رز",
  دجاج: "فراخ",
  فرخه: "فراخ",
  جبن: "جبنه",
  مانجا: "مانجو",
  مانجه: "مانجو",
  حليب: "لبن",
  لحم: "لحمه",
  معكرونه: "مكرونه",
  قهوه: "coffee",
  كوفي: "coffee",
  بطاطس: "potato",
  ساندويتش: "ساندوتش",
  سندوتش: "ساندوتش",
  بشاميل: "بشاميل",
  باشميل: "بشاميل",
  نيء: "ني",
  نيه: "ني",
  نيئه: "ني",
  مشوي: "مشويه",
  مقلي: "مقليه",
  فاتح: "فاتحه",
  محمر: "محمره",
  عصاير: "عصير",
  جوس: "عصير",
  بيضا: "بيضاء",
  تونا: "تونه",
  chickens: "chicken",
  cheeses: "cheese",
  eggs: "egg",
  coffees: "coffee",
  juices: "juice",
  yoghurt: "yogurt",
  donut: "doughnut",
};
function normalize(text) {
  return text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\p{M}ـ]/gu, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .split(/ +/)
    .map((s) => {
      if (s.length > 4 && s.startsWith("بال")) s = s.slice(3);
      else if (s.length > 3 && s.startsWith("ال")) s = s.slice(2);
      return Object.hasOwn(synonyms, s) ? synonyms[s] : s;
    })
    .join(" ");
}
const tokens = new Map(),
  byId = new Map();
function indexWord(word, entry, weight) {
  if (!word) return;
  if (!tokens.has(word)) tokens.set(word, new Map());
  let matches = tokens.get(word);
  matches.set(entry, Math.max(matches.get(entry) || 0, weight));
}
for (const [id, en, ar, group, alias, derived] of rows) {
  const names = [normalize(ar), normalize(en)];
  const entry = { id, en, ar, group, names, derived };
  byId.set(id, entry);
  for (const name of names)
    for (const word of name.split(" ")) {
      indexWord(word, entry, 10);
    }
  for (const word of normalize(alias).split(" ")) indexWord(word, entry, 8);
  if (group === "Coffee") indexWord("قهوه", entry, 9);
  if (group === "Supplements")
    for (const word of ["مكمل", "مكملات", "supplement", "supplements"])
      indexWord(word, entry, 7);
}
export const iconDetails = (id) => byId.get(id);
function similar(a, b) {
  if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 3)
    return false;
  if (a.length > b.length) return similar(b, a);
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.slice(i) === b.slice(i + 1);
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] &&
      a[i + 1] === b[i] &&
      a.slice(i + 2) === b.slice(i + 2))
  );
}
function findWord(word) {
  const exact = tokens.get(word) || tokens.get(synonyms[word] || "");
  if (exact) return exact;
  if (word.length < 2) return new Map();
  if (word.startsWith("ب") && tokens.has(normalize(word.slice(1))))
    return tokens.get(normalize(word.slice(1)));
  // Arabic coffee stays searchable after normalization into the common English key.
  if (similar(word, "قهوه")) return tokens.get("coffee");
  let prefixes = [],
    near = [];
  for (const key of tokens.keys()) {
    if (key.startsWith(word)) prefixes.push(key);
    else if (word.length >= 4 && similar(word, key)) near.push(key);
  }
  const results = new Map();
  for (const key of prefixes.length ? prefixes : near)
    for (const [entry, score] of tokens.get(key))
      results.set(entry, Math.max(results.get(entry) || 0, score - 2));
  return results;
}
export function searchIcons(text) {
  const query = normalize(text.slice(0, 120));
  if (!query) return [];
  const words = [...new Set(query.split(" "))].filter(
    (w) => !["و", "مع", "من", "في", "with", "and", "of", "the"].includes(w),
  );
  const scores = new Map();
  let count = 0;
  for (const word of words) {
    const matches = findWord(word);
    if (matches.size) count++;
    for (const [entry, weight] of matches) {
      let record = scores.get(entry) || { entry, hits: 0, score: 0 };
      record.hits++;
      record.score += weight;
      scores.set(entry, record);
    }
  }
  const results = [...scores.values()];
  let max = 0;
  for (const item of results) {
    const { entry: e } = item;
    max = Math.max(max, item.hits);
    item.score +=
      item.hits * 40 + (e.names.includes(query) ? 90 : 0) - (e.derived ? 6 : 0);
    if (words.includes("coffee") && e.group === "Coffee") item.score += 6;
  }
  return results
    .filter(
      (r) =>
        !(query === "فول" && r.entry.derived) &&
        r.hits === max &&
        (count < 2 || max > 1 || !r.entry.derived),
    )
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map((r) => r.entry);
}
