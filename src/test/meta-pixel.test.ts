import { describe, expect, it } from "vitest";

import { pixelProductParams } from "@/lib/meta-pixel";

describe("pixelProductParams", () => {
  it("sends the plan price, currency and product id", () => {
    expect(
      pixelProductParams({
        id: "atlas-essencial",
        name: "Atlas Visual de Mapas Astrais - Plano Essencial",
        value: 17.9,
      }),
    ).toEqual({
      content_ids: ["atlas-essencial"],
      content_type: "product",
      content_name: "Atlas Visual de Mapas Astrais - Plano Essencial",
      content_category: "Astrologia",
      contents: [{ id: "atlas-essencial", quantity: 1, item_price: 17.9 }],
      num_items: 1,
      value: 17.9,
      currency: "BRL",
    });
  });
});
