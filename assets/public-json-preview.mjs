/**
 * Isolated browser-side reader for the JSON migration preview.
 * This reader is not connected to production Firestore.
 */
export function createPublicJsonReader({
  baseUrl = "./preview-data/",
  fetchImpl = (...args) => fetch(...args)
} = {}) {
  const lastGood = new Map();
  const pending = new Map();
  const dataBaseUrl = new URL(baseUrl, import.meta.url);
  async function requestJson(path) {
    const response = await fetchImpl(new URL(path, dataBaseUrl).href, {
      cache: "no-store", headers: { Accept: "application/json" }
    });
    if (!response || !response.ok) throw new Error("JSON haikupatikana: " + path);
    return response.json();
  }
  async function load(collectionName) {
    if (!["articles", "videos", "audio"].includes(collectionName)) throw new Error("Aina ya data haikubaliki.");
    if (pending.has(collectionName)) return pending.get(collectionName);
    const task = (async () => {
      try {
        const manifest = await requestJson("manifest.json");
        const count = manifest?.counts?.[collectionName];
        if (manifest?.schemaVersion !== 1 || !Number.isInteger(count) || count < 0 ||
            typeof manifest.generatedAt !== "string" || !Number.isFinite(Date.parse(manifest.generatedAt))) {
          throw new Error("Manifest ya JSON si sahihi.");
        }
        const rows = await requestJson(collectionName + ".json");
        if (!Array.isArray(rows) || rows.length !== count) throw new Error("Idadi ya rekodi za JSON hailingani na manifest.");
        const ids = new Set();
        for (const row of rows) {
          if (!row || typeof row !== "object" || Array.isArray(row) ||
              typeof row.id !== "string" || !row.id.trim() || ids.has(row.id)) {
            throw new Error("JSON ina rekodi isiyo sahihi au ID inayojirudia.");
          }
          ids.add(row.id);
        }
        const result = Object.freeze({rows,generatedAt:manifest.generatedAt,schemaVersion:manifest.schemaVersion,source:manifest.source||"public-json"});
        lastGood.set(collectionName,result); return result;
      } catch(error) { if (lastGood.has(collectionName)) return lastGood.get(collectionName); throw error; }
    })();
    pending.set(collectionName,task);
    try { return await task; } finally { pending.delete(collectionName); }
  }
  return {load};
}
