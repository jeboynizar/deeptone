import { describe, it, expect } from "vitest";
import { containsNumbers } from "../validateText";

describe("containsNumbers", () => {
  it("geeft true terug als er cijfers in zitten", () => {
    expect(containsNumbers("ik kom om 8 uur")).toBe(true);
    expect(containsNumbers("")).toBe(true);
  });

  it("geeft false terug als er geen cijfers zijn", () => {
    expect(containsNumbers("ik kom later")).toBe(false);
    expect(containsNumbers("geen cijfers hier")).toBe(false);
  });
});


