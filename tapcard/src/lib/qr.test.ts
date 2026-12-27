import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { publicCardUrl, qrPayloadForCard } from "./qr";

describe("qr payload", () => {
  it("encodes the public card URL", () => {
    assert.equal(
      qrPayloadForCard("http://localhost:3000", "somphone"),
      "http://localhost:3000/card/somphone",
    );
    assert.equal(
      publicCardUrl("https://example.test/", "somphone"),
      "https://example.test/card/somphone",
    );
  });
});
