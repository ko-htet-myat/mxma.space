import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vite-plus/test";
import { routeTree } from "./routeTree.gen";
import { WORK_DATA } from "#/data/works";
import { readFileSync } from "node:fs";

describe("project routes", () => {
  it.each(WORK_DATA)("loads $slug", async (project) => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: [`/projects/${project.slug}`] }),
    });

    await router.load();

    expect(router.state.matches.at(-1)).toMatchObject({ status: "success", loaderData: project });

    const match = router.state.matches.at(-1)!;
    const url = `https://mxma.space/projects/${project.slug}`;
    expect(match.links).toContainEqual({ rel: "canonical", href: url });
    expect(match.meta).toContainEqual({ property: "og:url", content: url });
    expect(match.meta).toContainEqual({ name: "description", content: project.content });
    const structuredData = match.headScripts?.find(
      (script) => script?.type === "application/ld+json",
    );
    const serialized = structuredData?.children;
    if (typeof serialized !== "string") throw new Error("Missing project structured data");
    const graph = JSON.parse(serialized)["@graph"];
    expect(graph).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ "@type": "CreativeWork", name: project.title, url }),
        expect.objectContaining({ "@type": "BreadcrumbList" }),
      ]),
    );
  });

  it("returns 404 for an unknown slug", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/projects/does-not-exist"] }),
    });

    await router.load();

    expect(
      router.state.matches.some((match) => match.status === "notFound" || match._notFound),
    ).toBe(true);
  });
});

describe("search discovery", () => {
  it("includes every public page exactly once in the sitemap", () => {
    const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    expect(urls.sort()).toEqual(
      [
        "https://mxma.space/",
        "https://mxma.space/projects",
        ...WORK_DATA.map((project) => `https://mxma.space/projects/${project.slug}`),
      ].sort(),
    );
  });
});
