import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { absoluteAppUrl } from "./app-url";

describe("absolute app url", () => {
  it("builds redirects from APP_URL", () => {
    const previous = process.env.APP_URL;
    process.env.APP_URL = "https://tapcard.asia";
    try {
      assert.equal(
        absoluteAppUrl("/card/somphone?lead=ok").toString(),
        "https://tapcard.asia/card/somphone?lead=ok",
      );
    } finally {
      if (previous === undefined) delete process.env.APP_URL;
      else process.env.APP_URL = previous;
    }
  });
});
