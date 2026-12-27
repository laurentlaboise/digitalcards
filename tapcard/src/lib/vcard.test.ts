import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { generateVCardString, vcardFilename } from "./vcard";

describe("vcard", () => {
  it("includes identity and contact fields", () => {
    const card = generateVCardString({
      fullName: "Somphone Phommachanh",
      jobTitle: "Shop owner",
      company: "Talat Sao stall",
      phone: "+856 20 5555 0101",
      email: "somphone@example.test",
      cardUrl: "http://localhost:3000/card/somphone",
    });
    assert.match(card, /BEGIN:VCARD/);
    assert.match(card, /FN:Somphone Phommachanh/);
    assert.match(card, /TEL;TYPE=CELL:\+856 20 5555 0101/);
    assert.match(card, /URL:http:\/\/localhost:3000\/card\/somphone/);
    assert.match(card, /END:VCARD/);
  });

  it("builds a download filename", () => {
    assert.equal(vcardFilename("Somphone Phommachanh"), "somphone-phommachanh.vcf");
  });
});
