import { expect, test } from "bun:test";
import { add } from "./add";

test("add sums two numbers", () => {
  expect(add(2, 3)).toBe(5);
});
