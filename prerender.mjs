import { readFile, writeFile } from "node:fs/promises";
import { build } from "vite";

// Render this single-page portfolio at build time. Hosting only needs dist/.
process.env.NODE_ENV = "production";
await build({
  build: { ssr: "src/entry-server.jsx", outDir: "dist-ssr", copyPublicDir: false },
});
const { render } = await import("./dist-ssr/entry-server.js");
const { html, styles, initTheme } = render();
const template = await readFile("dist/index.html", "utf8");
const root = '<div id="root"></div>';
if (!template.includes(root) || !html.includes("<h1")) {
  throw new Error("The portfolio did not render into the expected HTML template.");
}

const output = template
  .replace("</head>", () => styles + "</head>")
  .replace(root, () => initTheme + '<div id="root">' + html + "</div>");
await writeFile("dist/index.html", output);
