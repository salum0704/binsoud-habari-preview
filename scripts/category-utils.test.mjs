import test from "node:test";
import assert from "node:assert/strict";
import { categoryMatches, getCategoryText, getCategoryValues, isPubliclyPublished } from "../assets/category-utils.mjs";

test("reads the category field aliases used by the main site", () => {
  assert.deepEqual(getCategoryValues({ category_name: "Kitaifa" }), ["Kitaifa"]);
  assert.deepEqual(getCategoryValues({ sectionName: "Mataifa" }), ["Mataifa"]);
  assert.deepEqual(getCategoryValues({ categories: ["Dini", "Siasa"] }), ["Dini", "Siasa"]);
  assert.equal(getCategoryText({ category: ["Michezo", "Burudani"] }), "Michezo Burudani");
});

test("matches Swahili categories and the main site's English aliases", () => {
  const cases = [
    [{ category: "Kitaifa" }, "kitaifa"],
    [{ categoryName: "National" }, "kitaifa"],
    [{ section: "Mataifa" }, "kimataifa"],
    [{ news_category: "International" }, "kimataifa"],
    [{ categories: ["Dini", "Siasa"] }, "dini"],
    [{ category_name: "Sports" }, "michezo"],
    [{ category: "Mazingira" }, "mazingira"],
    [{ category: "Entertainment" }, "burudani"],
    [{ category: "Politics" }, "siasa"],
    [{ category: "Biashara" }, "biashara"],
    [{ category: "Uchumi" }, "biashara"],
    [{ category: "Makala" }, "makala"]
  ];
  for (const [row, category] of cases) assert.equal(categoryMatches(row, category, "articles"), true);
});

test("splits multi-category values the same way as main-site category pages", () => {
  assert.equal(categoryMatches({ category: "Kitaifa, Siasa" }, "siasa", "articles"), true);
  assert.equal(categoryMatches({ category: "Mataifa / Michezo" }, "michezo", "articles"), true);
  assert.equal(categoryMatches({ category: "Biashara na Uchumi" }, "biashara", "articles"), true);
});

test("Video and Audio filters select their own media collections", () => {
  assert.equal(categoryMatches({}, "video", "videos"), true);
  assert.equal(categoryMatches({}, "video", "articles"), false);
  assert.equal(categoryMatches({}, "audio", "audio"), true);
  assert.equal(categoryMatches({}, "audio", "videos"), false);
});

test("does not confuse categories with substrings", () => {
  assert.equal(categoryMatches({ category: "Siasa za kitaifa" }, "kitaifa", "articles"), true);
  assert.equal(categoryMatches({ category: "Biashara" }, "siasa", "articles"), false);
});

test("hides only records explicitly marked unpublished, matching the main site", () => {
  assert.equal(isPubliclyPublished({}), true);
  assert.equal(isPubliclyPublished({ status: "published" }), true);
  assert.equal(isPubliclyPublished({ isPublished: false }), false);
  assert.equal(isPubliclyPublished({ published: false }), false);
  assert.equal(isPubliclyPublished({ isPublished: true, published: true }), true);
});
