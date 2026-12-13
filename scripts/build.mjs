import { cp, mkdir, readFile, rm } from "node:fs/promises";
import { Script } from "node:vm";

const html = await readFile("public/index.html", "utf8");
const js = await readFile("public/app.js", "utf8");
const css = await readFile("public/styles.css", "utf8");

if (!html.includes('id="content"') || !html.includes("./app.js") || !html.includes("./styles.css")) {
  throw new Error("Static app shell is missing required content or asset references.");
}
if (!css.includes(".app-shell") || !css.includes("@media")) {
  throw new Error("Stylesheet validation failed.");
}
new Script(js, { filename: "public/app.js" });
await rm("out", { recursive: true, force: true });
await mkdir("out", { recursive: true });
await cp("public", "out", { recursive: true });
console.log("FlowBrief checks passed: HTML shell, stylesheet and JavaScript syntax.");
console.log("Static build created in ./out");
