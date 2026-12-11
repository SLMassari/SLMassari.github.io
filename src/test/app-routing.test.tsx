import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { getRouter } from "@/router";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  // The static build renders each page at its own address and never follows a
  // redirect, so a trailing-slash address must stay put instead of being
  // rewritten, or that page is left out of the published site.
  it("keeps a trailing-slash address instead of rewriting it", () => {
    const router = getRouter();

    const canonical = router.buildLocation({ to: "/about/" });

    expect(canonical.pathname).toBe("/about/");
  });

  it("matches the writing index and a post address", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/writing").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/writing/clarity").at(-1)?.routeId).toBe("/writing/$slug");
  });
});
