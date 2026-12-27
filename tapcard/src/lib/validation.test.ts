import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { honeypotFilled, leadSchema } from "./validation";

describe("lead validation", () => {
  it("accepts a visitor lead", () => {
    const parsed = leadSchema.parse({
      name: "Maly",
      phone: "2055550000",
      email: "",
    });
    assert.equal(parsed.name, "Maly");
    assert.equal(parsed.email, undefined);
  });

  it("rejects a short name", () => {
    const result = leadSchema.safeParse({ name: "A" });
    assert.equal(result.success, false);
  });

  it("detects a filled honeypot", () => {
    assert.equal(honeypotFilled("bot"), true);
    assert.equal(honeypotFilled(""), false);
  });
});
