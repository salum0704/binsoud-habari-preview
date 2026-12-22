import { readFile } from "node:fs/promises";

const fail = (message) => {
  console.error("PREVIEW DATA ERROR: " + message);
  process.exitCode = 1;
};

async function readJson(path) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch (error) {
    fail(path + " si JSON halali: " + error.message);
    return null;
  }
}

const manifest = await readJson("preview-data/manifest.json");
const collections = ["articles", "videos", "audio"];
const urlFields = {
  articles: ["image", "imageUrl"],
  videos: ["thumbnail", "image", "imageUrl", "videoUrl"],
  audio: ["audioUrl"]
};

if (manifest) {
  if (manifest.schemaVersion !== 1) fail("schemaVersion lazima iwe 1.");
  if (typeof manifest.generatedAt !== "string" || !Number.isFinite(Date.parse(manifest.generatedAt))) {
    fail("generatedAt haionyeshi tarehe halali.");
  }
  if (!manifest.counts || typeof manifest.counts !== "object") fail("counts haipo kwenye manifest.");
}

for (const name of collections) {
  const rows = await readJson("preview-data/" + name + ".json");
  if (!Array.isArray(rows)) {
    fail(name + ".json lazima iwe array.");
    continue;
  }
  if (manifest && manifest.counts?.[name] !== rows.length) {
    fail(name + ": idadi ya rekodi hailingani na manifest.");
  }
  const ids = new Set();
  rows.forEach((row, index) => {
    const where = name + "[" + index + "]";
    if (!row || typeof row !== "object" || Array.isArray(row)) {
      fail(where + " lazima iwe object.");
      return;
    }
    if (typeof row.id !== "string" || !row.id.trim()) fail(where + " haina ID halali.");
    else if (ids.has(row.id)) fail(where + " ina ID inayojirudia: " + row.id);
    else ids.add(row.id);

    if (typeof row.title !== "string" || !row.title.trim()) {
      fail(where + " haina title.");
    }
    for (const field of urlFields[name]) {
      const value = row[field];
      if (value == null || value === "") continue;
      if (typeof value !== "string") {
        fail(where + "." + field + " lazima iwe maandishi.");
        continue;
      }
      try {
        const url = new URL(value);
        if (url.protocol !== "https:") fail(where + "." + field + " lazima itumie HTTPS.");
      } catch {
        fail(where + "." + field + " si URL halali.");
      }
    }
    if (name === "articles" && row.content != null && typeof row.content !== "string") {
      fail(where + ".content lazima iwe maandishi.");
    }
    if (name === "videos" && row.description != null && typeof row.description !== "string") {
      fail(where + ".description lazima iwe maandishi.");
    }
  });
  console.log("OK " + name + ": " + rows.length + " rekodi");
}

if (process.exitCode) process.exit(process.exitCode);
console.log("Preview data validation imefaulu.");
