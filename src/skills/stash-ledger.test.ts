import { test } from "node:test";
import assert from "node:assert/strict";
import { getStashSummary, snapshotChest } from "./stash-ledger.js";

test("getStashSummary classifies metal-tier tools, armor, and golden food under tools/food instead of metal", () => {
  snapshotChest(
    { x: 10, y: 64, z: 10 },
    [
      { name: "iron_pickaxe", count: 1 },
      { name: "diamond_sword", count: 1 },
      { name: "iron_chestplate", count: 1 },
      { name: "golden_boots", count: 1 },
      { name: "golden_apple", count: 2 },
      { name: "golden_carrot", count: 3 },
      { name: "iron_ingot", count: 12 },
      { name: "coal", count: 8 },
      { name: "cobblestone", count: 32 },
    ],
    27,
  );

  const summary = getStashSummary();
  assert.equal(summary.categories.tools, 4);
  assert.equal(summary.categories.food, 5);
  assert.equal(summary.categories.metal, 20);
  assert.equal(summary.categories.building, 32);
  assert.equal(summary.categories.other, 0);
});
