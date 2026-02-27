import { describe, it, expect } from "vitest";

describe("Basic Math Test", () => {
  it("should confirm that 2 + 2 is 4", () => {
    expect(2 + 2).toBe(4);
  });

  it("should confirm that truth is truthy", () => {
    expect(true).toBe(true);
  });
});
