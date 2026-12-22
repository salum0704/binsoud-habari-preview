import { readFileSync } from "node:fs";
import { categoryMatches, isPubliclyPublished } from "../assets/category-utils.mjs";

const readRows = name => {
  const parsed = JSON.parse(readFileSync(new URL(`../preview-data/${name}.json`, import.meta.url), "utf8"));
  if (!Array.isArray(parsed)) throw new TypeError(`${name}.json lazima iwe array.`);
  return parsed.filter(isPubliclyPublished);
};

const articles = readRows("articles");
const videos = readRows("videos");
const audio = readRows("audio");
const categories = [
  ["Kitaifa", "kitaifa"], ["Kimataifa", "kimataifa"], ["Dini", "dini"],
  ["Michezo", "michezo"], ["Mazingira", "mazingira"], ["Burudani", "burudani"],
  ["Siasa", "siasa"], ["Biashara", "biashara"], ["Makala", "makala"]
];

console.log("RIPOTI YA MAUDHUI KWA CATEGORY (rekodi za umma pekee)");
console.log("Category | Habari");
console.log("--- | ---");
for (const [label, slug] of categories) {
  const count = articles.filter(row => categoryMatches(row, slug, "articles")).length;
  console.log(`${label} | ${count}`);
}
console.log(`Video | ${videos.length}`);
console.log(`Audio | ${audio.length}`);
console.log(`Habari zisizo na category inayotambulika | ${articles.filter(row => !categories.some(([, slug]) => categoryMatches(row, slug, "articles"))).length}`);
console.log("Ripoti hii haisomi wala kubadilisha Firebase; inakagua JSON za preview pekee.");
