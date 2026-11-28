import { expect, test } from "bun:test";
import { add } from "./add";

test("deliberately failing test", () => {
  expect(add(2, 2)).toBe(5);
});
