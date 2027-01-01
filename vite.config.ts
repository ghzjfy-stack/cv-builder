import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import { paymentApiPlugin } from "./server/vitePlugin.js";

const CORE_LIB = [
  "qc131.js", "security/hash.js", "security/sanitize.js", "security/log.js", "security/rateLimit.js",
  "siteI18n.js", "draft.js", "cvStrength.js", "experienceEditor.js", "addJobBoot.js",
  "entryEditor.js", "phrases.js", "templates.js", "templateThumbs.js", "premiumExecutive.js",
  "export.js", "coverLetter.js", "seoLandings.js", "seoPresets.js", "spellcheck.js",
  "pageFit.js", "modalFocus.js", "handoff.js", "samplePreview.js",
];
const LAYER_LIB = [
  "v4.js", "v8.js", "v18.js", "v60.js", "v61.js", "v62.js", "v63.js", "v64.js",
  "v65.js", "v66.js", "v67.js", "v68.js", "v69.js", "v70.js", "v71.js", "v72.js",
  "v73.js", "v74.js", "v75.js", "v77.js", "v78.js",
];

function copyLibAssets(): Plugin {
  return {
    name: "qc-copy-lib-assets",
    closeBundle() {
      const from = resolve("lib");
      const to = resolve("dist/lib");
      if (!existsSync(from)) return;
      mkdirSync(to, { recursive: true });
      const bundle = (files: string[]) => files.map((file) => `\n/* ${file} */\n` + readFileSync(resolve(from, file), "utf8")).join("\n;\n");
      writeFileSync(resolve(to, "core.js"), bundle(CORE_LIB));
      writeFileSync(resolve(to, "app-layers.js"), bundle(LAYER_LIB));
      for (const file of ["analytics.js", "secondaryI18n.js", "studioExtras.js", "v79.js", "v80.js", "v81.js", "v82.js", "v83.js", "v84.js", "v85.js", "qrLocal.js", "v108.js", "v109.js", "qc129.js", "qc131.js", "qc166.js", "qc171.js", "qc172.js", "qc175.js", "qc192.js"]) {
        cpSync(resolve(from, file), resolve(to, file));
      }
      const idx = resolve("dist/index.html");
      if (existsSync(idx)) {
        let html = readFileSync(idx, "utf8").replace(/([?&]v=)\d+/g, "$1193");
        if (!html.includes("qc166.js")) html = html.replace("</body>", '<script src="lib/qc166.js?v=193" defer></script><script src="lib/qc171.js?v=193" defer></script><script src="lib/qc172.js?v=193" defer></script><script src="lib/qc175.js?v=193" defer></script><script src="lib/qc192.js?v=193" defer></script></body>');
        writeFileSync(idx, html);
      }
    },
  };
}

export default defineConfig({
  root: ".",
  appType: "spa",
  plugins: [paymentApiPlugin(), copyLibAssets()],
  server: { host: "127.0.0.1", port: 5173 },
  preview: { host: "127.0.0.1", port: 4173 },
});
