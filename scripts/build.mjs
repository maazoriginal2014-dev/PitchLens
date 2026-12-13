import { cp, mkdir, rm } from "node:fs/promises";
await rm("out", { recursive: true, force: true });
await mkdir("out", { recursive: true });
await cp("public", "out", { recursive: true });
console.log("FlowBrief static build created in ./out");
