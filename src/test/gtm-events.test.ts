import { describe, expect, it, beforeEach } from "vitest";
import { trackInitiateCheckout, trackerSnippet } from "@/lib/meta-pixel";

describe("GTM events", () => {
  beforeEach(() => { (window as Window & {dataLayer?: unknown[]}).dataLayer = []; });
  it("creates distinct ids and preserves checkout data", () => {
    trackInitiateCheckout({id:"demo", name:"Exemplo", value:17.9});
    trackInitiateCheckout({id:"demo", name:"Exemplo", value:17.9});
    const events = (window as Window & {dataLayer?: Array<Record<string, unknown>>}).dataLayer!;
    expect(events).toHaveLength(2);
    expect(events[0].event).toBe("meta_initiate_checkout");
    expect(events[0].event_id).toBeTruthy();
    expect(events[0].event_id).not.toBe(events[1].event_id);
    expect(events[0].meta_product).toMatchObject({value:17.9,currency:"BRL"});
  });
  it("loads GTM and does not initialize the old pixel directly", () => {
    const snippet = trackerSnippet("https://example.test/gv.js");
    expect(snippet).toContain("GTM-K8KKPHQK");
    expect(snippet).toContain("meta_page_view");
    expect(snippet).not.toContain("fbq('track','PageView')");
  });
});
