import { describe, expect, it } from "vitest";

import { withAdOrigin } from "@/lib/ad-origin";

describe("withAdOrigin", () => {
  it("carries the ad origin to the checkout link", () => {
    const url = new URL(
      withAdOrigin("https://pay.wiapy.com/NeGuJJW8t6c8", { utm_source: "meta", fbclid: "abc" }),
    );
    expect(url.searchParams.get("utm_source")).toBe("meta");
    expect(url.searchParams.get("fbclid")).toBe("abc");
  });

  it("keeps a value the link already has", () => {
    const url = new URL(
      withAdOrigin("https://pay.wiapy.com/NeGuJJW8t6c8?utm_source=direto", { utm_source: "meta" }),
    );
    expect(url.searchParams.get("utm_source")).toBe("direto");
  });
});
