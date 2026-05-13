import test from "node:test";
import assert from "node:assert/strict";
import { addTask } from "./index.js";

test("adds task", () => {
  assert.equal(addTask("demo").title, "demo");
});
