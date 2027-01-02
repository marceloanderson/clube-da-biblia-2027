import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { siteConfig } from "@/config/siteConfig";
import { Route as RootRoute } from "@/routes/__root";
import { Route as IndexRoute } from "@/routes/index";
import { Hero } from "@/components/sections/Hero";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("configures valid WhatsApp group URL", () => {
    expect(siteConfig.whatsappGroupUrl).toBe(
      "https://chat.whatsapp.com/IIP96M4GE6KEmp2sw2utt1?s=cl&p=a&iam=2",
    );
  });

  it("configures absolute URLs for Open Graph share image and URL", async () => {
    expect(siteConfig.url).toMatch(/^https:\/\//);

    type HeadFn = NonNullable<typeof IndexRoute.options.head>;
    type HeadContext = Parameters<HeadFn>[0];

    const head =
      typeof IndexRoute.options.head === "function"
        ? await IndexRoute.options.head({} as HeadContext)
        : await IndexRoute.options.head;

    const meta = head?.meta ?? [];
    const links = head?.links ?? [];

    const canonicalLink = links.find((l) => l && "rel" in l && l.rel === "canonical") as
      | { rel: string; href: string }
      | undefined;
    expect(canonicalLink).toBeDefined();
    expect(canonicalLink?.href).toBe("https://clube-da-biblia-2027.vercel.app");

    const ogImage = meta.find((m) => m && "property" in m && m.property === "og:image") as
      | { property: string; content: string }
      | undefined;
    expect(ogImage).toBeDefined();
    expect(ogImage?.content).toBe(
      "https://clube-da-biblia-2027.vercel.app/clube-da-biblia-og.jpg",
    );

    const ogUrl = meta.find((m) => m && "property" in m && m.property === "og:url") as
      | { property: string; content: string }
      | undefined;
    expect(ogUrl).toBeDefined();
    expect(ogUrl?.content).toBe("https://clube-da-biblia-2027.vercel.app");

    const ogWidth = meta.find((m) => m && "property" in m && m.property === "og:image:width") as
      | { property: string; content: string }
      | undefined;
    expect(ogWidth?.content).toBe("1024");

    const ogHeight = meta.find((m) => m && "property" in m && m.property === "og:image:height") as
      | { property: string; content: string }
      | undefined;
    expect(ogHeight?.content).toBe("1024");

    const twitterImage = meta.find((m) => m && "name" in m && m.name === "twitter:image") as
      | { name: string; content: string }
      | undefined;
    expect(twitterImage?.content).toBe(
      "https://clube-da-biblia-2027.vercel.app/clube-da-biblia-og.jpg",
    );
  });

  it("configures Google Tag Manager scripts in root head", async () => {
    type HeadFn = NonNullable<typeof RootRoute.options.head>;
    type HeadContext = Parameters<HeadFn>[0];

    const head =
      typeof RootRoute.options.head === "function"
        ? await RootRoute.options.head({} as HeadContext)
        : await RootRoute.options.head;

    const scripts = head?.scripts ?? [];
    const gtmScript = scripts.find(
      (s) => s && "src" in s && typeof s.src === "string" && s.src.includes("GTM-PMCM27DQ"),
    );
    expect(gtmScript).toBeDefined();
    expect(gtmScript?.async).toBe(true);

    const inlineGtm = scripts.find(
      (s) =>
        s && "children" in s && typeof s.children === "string" && s.children.includes("dataLayer"),
    );
    expect(inlineGtm).toBeDefined();
  });

  it("configures Google Search Console verification meta tag", async () => {
    type HeadFn = NonNullable<typeof RootRoute.options.head>;
    type HeadContext = Parameters<HeadFn>[0];

    const head =
      typeof RootRoute.options.head === "function"
        ? await RootRoute.options.head({} as HeadContext)
        : await RootRoute.options.head;

    const meta = head?.meta ?? [];
    const verification = meta.find(
      (m) =>
        m &&
        "name" in m &&
        m.name === "google-site-verification" &&
        "content" in m &&
        m.content === "QQbU-YEqJjwzJo2RLBkIh7rd0WuuDf_1R7DZawp_YU0",
    );
    expect(verification).toBeDefined();
  });

  it("configures JSON-LD structured data with navigation and FAQ for Search Console", async () => {
    type HeadFn = NonNullable<typeof IndexRoute.options.head>;
    type HeadContext = Parameters<HeadFn>[0];

    const head =
      typeof IndexRoute.options.head === "function"
        ? await IndexRoute.options.head({} as HeadContext)
        : await IndexRoute.options.head;

    const scripts = head?.scripts ?? [];
    const ldJson = scripts.find(
      (s) => s && "type" in s && s.type === "application/ld+json",
    ) as { type: string; children: string } | undefined;

    expect(ldJson).toBeDefined();
    expect(ldJson?.children).toContain("SiteNavigationElement");
    expect(ldJson?.children).toContain("FAQPage");
    expect(ldJson?.children).toContain("WebSite");
  });

  it("renders Hero with 'Leitura bíblica de hoje:' in hero-preview and link to #hoje", () => {
    const html = renderToStaticMarkup(<Hero />);
    expect(html).toContain("Leitura bíblica de hoje:");
    expect(html).toContain('href="#hoje"');
    expect(html).not.toContain("Hoje no clube");
    expect(html).not.toContain("Contagem regressiva");
  });
});
