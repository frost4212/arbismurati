import type { Connect, HtmlTagDescriptor, Plugin } from "vite";
import { person } from "../src/data/portfolio.ts";
import vercel from "../vercel.json" with { type: "json" };

// Vite's incoming HTTP requests use these Node fields at runtime.
type HttpRequest = {
  method?: string;
  url?: string;
  headers: { accept?: string };
};

const pages = [
  {
    path: "/",
    title: `${person.name} - Software Engineer`,
    description: `${person.name}, a software development student at the University of Malta. Explore his web applications and Python data analysis projects.`,
    image: "/social/portfolio.png",
    imageAlt: "Arbis Murati’s software development portfolio alongside an Internship Tracker preview",
  },
] as const;

const pathRedirects = new Map([
  ["/index.html", "/"],
]);

export const securityHeaders = Object.fromEntries(
  vercel.headers[0].headers.map(({ key, value }) => [key, value]),
);

const notFoundPage = (base: string) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>Page not found — Arbis Murati</title>
    <link rel="icon" href="${base}favicon.svg">
    <style>
      @font-face { font-family: Atkinson; src: url("${base}fonts/portfolio-sans-round.woff2") format("woff2"); font-weight: 200 800; font-display: swap; }
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100svh; display: grid; place-items: center; padding: 1.5rem; background: #f7f6f9; color: #24232b; font-family: Atkinson, Arial, sans-serif; }
      main { width: min(100%, 38rem); padding: clamp(1.5rem, 6vw, 3rem); background: #eeedf3; border: 1px solid #dfdde5; border-radius: 1rem; }
      p { margin-block: 0 1.25rem; line-height: 1.5; }
      h1 { margin-block: 0 .65rem; font-size: clamp(2.2rem, 8vw, 4.25rem); letter-spacing: -.04em; line-height: 1; }
      nav { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem 1rem; }
      a { display: inline-flex; align-items: center; min-height: 2.75rem; color: inherit; font-weight: 700; text-underline-offset: .22em; }
      a:first-child { padding-inline: 1rem; border-radius: 2rem; background: #24232b; color: #fff; text-decoration: none; }
      a:focus-visible { outline: 2px solid #6341a3; outline-offset: 4px; }
    </style>
  </head>
  <body>
    <main>
      <h1>Page not found</h1>
      <p>The address you opened doesn’t match a page on this portfolio.</p>
      <nav aria-label="Portfolio links">
        <a href="${base}">Back to portfolio</a>
        <a href="${base}#work">Selected work</a>
      </nav>
    </main>
  </body>
</html>
`;

const xmlEscape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function sitePlugin(configuredUrl = "https://frost4212.github.io/arbismurati/"): Plugin {
  const siteUrl = new URL(configuredUrl);
  if (
    siteUrl.protocol !== "https:" || !/^\/(?:[a-zA-Z0-9._-]+\/)*[a-zA-Z0-9._-]*$/.test(siteUrl.pathname) || siteUrl.search ||
    siteUrl.hash || siteUrl.username || siteUrl.password
  ) {
    throw new Error("SITE_URL must be an HTTPS site URL without a query or fragment.");
  }

  if (!siteUrl.pathname.endsWith("/")) siteUrl.pathname += "/";
  const absolute = (path: string) => new URL(path.slice(1), siteUrl).href;
  let base = "/";
  const robots = `User-agent: *\nAllow: /\nSitemap: ${absolute("/sitemap.xml")}\n`;
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map(({ path }) => `  <url><loc>${xmlEscape(absolute(path))}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");

  const sendNotFound: Connect.NextHandleFunction = (incoming, response, next) => {
    const request = incoming as HttpRequest;
    const { pathname } = new URL(request.url ?? "/", "http://localhost");
    if (
      !["GET", "HEAD"].includes(request.method ?? "") ||
      !request.headers.accept?.includes("text/html") ||
      pathRedirects.has(pathname)
    ) {
      next();
      return;
    }
    response.statusCode = 404;
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end(request.method === "HEAD" ? undefined : notFoundPage(base));
  };

  const redirectPage: Connect.NextHandleFunction = (incoming, response, next) => {
    const request = incoming as HttpRequest;
    const url = new URL(request.url ?? "/", "http://localhost");
    const destination = pathRedirects.get(url.pathname);
    if (!destination || !["GET", "HEAD"].includes(request.method ?? "")) {
      next();
      return;
    }
    response.statusCode = 308;
    response.setHeader("Location", base + url.search);
    response.end();
  };

  return {
    name: "portfolio-launch",
    config(_, { command, isPreview }) {
      base = command === "build" || isPreview ? siteUrl.pathname : "/";
      return { base };
    },
    transformIndexHtml(_html, { path }) {
      const currentPath = path.replace(/index\.html$/, "");
      const page = pages.find(({ path }) => path === currentPath);
      if (!page) return [];

      const url = absolute(page.path);
      const image = absolute(page.image);
      const profile = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url,
        name: page.title,
        description: page.description,
        mainEntity: {
          "@type": "Person",
          "@id": absolute("/#arbis-murati"),
          name: person.name,
          jobTitle: person.role,
          url: absolute("/"),
          sameAs: [person.profileUrl],
        },
      };
      const graph = {
        "og:type": "website",
        "og:title": page.title,
        "og:description": page.description,
        "og:url": url,
        "og:image": image,
        "og:image:width": "1200",
        "og:image:height": "630",
        "og:image:alt": page.imageAlt,
      };
      const tags: HtmlTagDescriptor[] = [
        { tag: "title", children: page.title },
        { tag: "meta", attrs: { name: "description", content: page.description } },
        { tag: "link", attrs: { rel: "canonical", href: url } },
        ...Object.entries(graph).map(([property, content]) => ({ tag: "meta", attrs: { property, content } })),
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify(profile).replace(/</g, "\\u003c"),
        },
      ];
      return tags.map((tag) => ({ ...tag, injectTo: "head" }));
    },
    generateBundle() {
      const headers = "/*\n" + Object.entries(securityHeaders)
        .map(([key, value]) => `  ${key}: ${value}\n`).join("");
      for (const [fileName, source] of Object.entries({
        "robots.txt": robots,
        "sitemap.xml": sitemap,
        "404.html": notFoundPage(base),
        _headers: headers,
      })) {
        this.emitFile({ type: "asset", fileName, source });
      }
    },
    configureServer(server) {
      server.middlewares.use(redirectPage);
      server.middlewares.use((incoming, response, next) => {
        const request = incoming as HttpRequest;
        const path = new URL(request.url ?? "/", "http://localhost").pathname;
        if (
          !["GET", "HEAD"].includes(request.method ?? "") ||
          (path !== "/robots.txt" && path !== "/sitemap.xml")
        ) {
          next();
          return;
        }
        const isRobots = path === "/robots.txt";
        response.setHeader("Content-Type", isRobots ? "text/plain; charset=utf-8" : "application/xml; charset=utf-8");
        response.end(request.method === "HEAD" ? undefined : isRobots ? robots : sitemap);
      });
      return () => server.middlewares.use(sendNotFound);
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirectPage);
      return () => server.middlewares.use(sendNotFound);
    },
  };
}
