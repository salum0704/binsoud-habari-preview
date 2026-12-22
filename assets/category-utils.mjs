const CATEGORY_FIELDS = [
  "category", "categoryName", "category_name", "section", "sectionName",
  "section_name", "kategoria", "kategoriaName", "newsCategory",
  "news_category", "categories"
];

const ALIASES = new Map([
  ["kitaifa", "kitaifa"], ["national", "kitaifa"],
  ["kimataifa", "kimataifa"], ["mataifa", "kimataifa"], ["international", "kimataifa"],
  ["dini", "dini"], ["religion", "dini"],
  ["michezo", "michezo"], ["sports", "michezo"],
  ["mazingira", "mazingira"], ["environment", "mazingira"],
  ["burudani", "burudani"], ["entertainment", "burudani"],
  ["siasa", "siasa"], ["politics", "siasa"],
  ["biashara", "biashara"], ["uchumi", "biashara"],
  ["economy", "biashara"], ["business", "biashara"],
  ["makala", "makala"], ["articles", "makala"]
]);

export function normalizeCategoryToken(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLocaleLowerCase("sw");
}

export function getCategoryValues(row = {}) {
  for (const field of CATEGORY_FIELDS) {
    const value = row?.[field];
    if (Array.isArray(value)) {
      const values = value.flat(Infinity).map(item => String(item ?? "").trim()).filter(Boolean);
      if (values.length) return values;
    } else if (value != null && String(value).trim()) {
      return [String(value).trim()];
    }
  }
  return [];
}

export function getCategoryText(row = {}) {
  return getCategoryValues(row).join(" ");
}

export function categoryMatches(row, selected, collection) {
  if (!selected) return true;
  if (selected === "video") return collection === "videos";
  if (selected === "audio") return collection === "audio";

  const tokens = getCategoryValues(row)
    .flatMap(value => normalizeCategoryToken(value).split(/[\s,/|]+/))
    .filter(Boolean);
  return tokens.some(token => (ALIASES.get(token) || token) === selected);
}

export function isPubliclyPublished(row = {}) {
  return row?.isPublished !== false && row?.published !== false;
}
