import fs from "fs/promises";
import path from "path";

export interface VanillaApiItem {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface VanillaMeta {
  name?: string;
  preview?: {
    height?: number;
  };
  attributes?: VanillaApiItem[];
  cssVariables?: VanillaApiItem[];
}

export interface VanillaFiles {
  html: string;
  css: string;
  js?: string;
  demoHtml?: string;
  demoCss?: string;
  meta: VanillaMeta;
}

const VANILLA_DIR = path.join(
  process.cwd(),
  "src/lib/components/vanilla",
);

async function readOptional(filePath: string): Promise<string | undefined> {
  try {
    return await fs.readFile(filePath, "utf-8");
  } catch {
    return undefined;
  }
}

export async function getVanillaFiles(
  slug: string,
): Promise<VanillaFiles | null> {
  const basePath = path.join(VANILLA_DIR, slug);

  const [html, css] = await Promise.all([
    readOptional(path.join(basePath, "component.html")),
    readOptional(path.join(basePath, "component.css")),
  ]);

  if (!html || !css) return null;

  const [js, demoHtml, demoCss, rawMeta] = await Promise.all([
    readOptional(path.join(basePath, "component.js")),
    readOptional(path.join(basePath, "demo.html")),
    readOptional(path.join(basePath, "demo.css")),
    readOptional(path.join(basePath, "meta.json")),
  ]);

  let meta: VanillaMeta = {};
  if (rawMeta) {
    try {
      meta = JSON.parse(rawMeta) as VanillaMeta;
    } catch {
      // Keep the source usable even if metadata is malformed.
    }
  }

  return { html, css, js, demoHtml, demoCss, meta };
}

const PREVIEW_FONTS = `
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400..900&family=Rajdhani:wght@300;400;500;600;700&display=swap"
    rel="stylesheet"
  />
`;

const PREVIEW_BASE_CSS = `
  :root { color-scheme: dark; }
  *,
  *::before,
  *::after { box-sizing: border-box; }
  html { background: #050505; }
  body {
    margin: 0;
    background: #050505;
    color: #ededed;
    font-family: "Rajdhani", ui-sans-serif, system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .vanilla-preview-stage {
    display: flex;
    min-height: 320px;
    align-items: center;
    justify-content: center;
    padding: 2rem;
  }
`;

const PREVIEW_HEIGHT_SCRIPT = `
  <script>
    (function () {
      function sendHeight() {
        var height = Math.ceil(document.body.getBoundingClientRect().height);
        if (!height) return;
        parent.postMessage(
          { type: "vanilla-preview-height", height: height },
          "*"
        );
      }

      window.addEventListener("load", sendHeight);
      window.addEventListener("message", function (event) {
        if (event.data && event.data.type === "vanilla-preview-request-height") {
          sendHeight();
        }
      });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(sendHeight);
      }

      if (typeof ResizeObserver !== "undefined") {
        new ResizeObserver(sendHeight).observe(document.body);
      } else {
        window.setTimeout(sendHeight, 250);
      }
    })();
  </script>
`;

function escapeClosingTag(source: string, tag: string): string {
  return source.replace(
    new RegExp(`</${tag}`, "gi"),
    `<\\/${tag}`,
  );
}

export function buildVanillaPreviewDocument(files: VanillaFiles): string {
  const markup = files.demoHtml
    ? files.demoHtml
    : `<div class="vanilla-preview-stage">${files.html}</div>`;

  const css = [PREVIEW_BASE_CSS, files.css, files.demoCss ?? ""].join("\n");
  const script = files.js
    ? `<script>${escapeClosingTag(files.js, "script")}</script>`
    : "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    ${PREVIEW_FONTS}
    <style>${escapeClosingTag(css, "style")}</style>
  </head>
  <body>
    ${markup}
    ${script}
    ${PREVIEW_HEIGHT_SCRIPT}
  </body>
</html>`;
}
