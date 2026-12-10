import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vite-plus/test";
import { routeTree } from "./routeTree.gen";
import { WORK_DATA } from "#/data/works";

describe("project routes", () => {
  it.each(WORK_DATA)("loads $slug", async (project) => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: [`/projects/${project.slug}`] }),
    });

    await router.load();

    expect(router.state.matches.at(-1)).toMatchObject({ status: "success", loaderData: project });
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
