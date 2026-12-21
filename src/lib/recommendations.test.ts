import { describe, expect, it } from "vitest";
import { recommendationCandidates, resolveRecommendations } from "./recommendations";
import { latestAnimationRegistry } from "@/components/library/PreviewRenderer";
import { animationAssets } from "@/data/animations";

describe("project recommendations", () => {
  const candidates = recommendationCandidates(
    "متجر عربي للأثاث مع سلة شراء وخطوط عربية وحركات هادئة",
  );
  it("returns existing catalog assets only, rejecting invented IDs and incorrect kinds", () => {
    const component = candidates.find((item) => item.kind === "component");
    if (!component) throw new Error("Missing component candidate");
    const result = resolveRecommendations(
      {
        summary: "Store",
        items: [
          { id: component.id, kind: "component", reason: "Purchase action" },
          { id: "invented-asset", kind: "component", reason: "Not in catalog" },
          { id: component.id, kind: "animation", reason: "Wrong kind" },
        ],
      },
      candidates,
    );
    expect(result.items.map((item) => item.id)).toEqual([component.id]);
  });
  it("does not repeat a recommended asset", () => {
    const font = candidates.find((item) => item.kind === "typography");
    if (!font) throw new Error("Missing font candidate");
    const item = { id: font.id, kind: font.kind, reason: "Readable" };
    expect(
      resolveRecommendations({ summary: "Typography", items: [item, item] }, candidates).items,
    ).toHaveLength(1);
  });
  it("includes Arabic font choices and all three requested asset types", () => {
    expect(new Set(candidates.map((item) => item.kind))).toEqual(
      new Set(["component", "typography", "animation"]),
    );
    expect(
      candidates.some(
        (item) => item.kind === "typography" && item.description.includes("Arabic RTL"),
      ),
    ).toBe(true);
  });
});

it("registers all eight requested movements with distinct preview handlers and catalog records", () => {
  const names = [
    "Tilt Glare",
    "Magnetic Snap",
    "Unfold Letter",
    "Stack Fan",
    "Ring Fill",
    "Blur Focus Words",
    "Drifting Embers",
    "Slide Overlap",
  ];
  const keys = [
    "tilt-glare",
    "magnetic-snap",
    "unfold-letter",
    "stack-fan",
    "ring-fill",
    "blur-focus-words",
    "drifting-embers",
    "slide-overlap",
  ];
  expect(Object.keys(latestAnimationRegistry)).toEqual(keys);
  expect(new Set(Object.values(latestAnimationRegistry)).size).toBe(8);
  for (const [index, name] of names.entries()) {
    const matches = animationAssets.filter((asset) => asset.name === name);
    expect(matches).toHaveLength(1);
    expect(matches[0]?.preview).toBe(keys[index]);
  }
});
