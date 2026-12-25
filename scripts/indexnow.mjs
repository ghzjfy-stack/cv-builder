// IndexNow (Bing): send ONLY changed canonical URLs, e.g.
//   node scripts/indexnow.mjs https://www.quickcv.co.il/ https://www.quickcv.co.il/templates/sales/
const KEY = "191940c31ed54bc5c4d8369d41842499";
const urls = process.argv.slice(2).filter((u) => u.startsWith("https://www.quickcv.co.il/") && !u.includes("?"));
if (!urls.length) { console.error("Usage: node scripts/indexnow.mjs <canonical-url> [...]"); process.exit(1); }
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "www.quickcv.co.il", key: KEY, keyLocation: `https://www.quickcv.co.il/${KEY}.txt`, urlList: urls }),
});
console.log("IndexNow", res.status, urls.length, "urls");
