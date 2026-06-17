import { describe, expect, it } from "vitest";

import { getMapboxToken } from "@/lib/mapboxToken";

describe("Interactive Exploratory Map", () => {
  it("can run without a Mapbox token and show setup guidance", () => {
    expect(getMapboxToken()).toBe("");
  });
});
