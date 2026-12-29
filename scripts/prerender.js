import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { JSDOM } from "jsdom";
import { createServer } from "vite";

const outputDir = resolve("dist");
const template = await readFile(resolve(outputDir, "index.html"), "utf8");
const server = await createServer({
  configFile: resolve("vite.config.js"),
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { pages, renderPage } = await server.ssrLoadModule("/src/prerender.jsx");

  for (const route of Object.keys(pages)) {
    const document = new JSDOM(template).window.document;
    const content = JSDOM.fragment(renderPage(route));
    const title = content.querySelector("title");
    const description = content.querySelector('meta[name="description"]');
    const canonical = content.querySelector('link[rel="canonical"]');

    if (!title || !description || !canonical || !content.querySelector("h1")) {
      throw new Error(`Missing search metadata or heading for /${route}`);
    }

    document.head.querySelector("title").remove();
    for (const element of [title, description, canonical]) {
      element.setAttribute("data-initial-metadata", "");
      document.head.append(element);
    }
    document.getElementById("root").append(content);

    const directory = resolve(outputDir, route);
    await mkdir(directory, { recursive: true });
    await writeFile(
      resolve(directory, "index.html"),
      `<!doctype html>\n${document.documentElement.outerHTML}`,
    );
    console.log(`Prerendered /${route}`);
  }
} finally {
  await server.close();
}
