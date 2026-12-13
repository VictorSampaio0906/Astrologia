// Leva a origem do anúncio (UTMs, fbclid...) até o checkout, mesmo se o script do GV não responder.
const PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "src",
  "sck",
] as const;
const STORAGE_KEY = "gv_origem";
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

export type AdOrigin = Partial<Record<(typeof PARAMS)[number], string>>;

/** Adds the stored ad-origin params to an outbound URL without overwriting ones it already has. */
export function withAdOrigin(href: string, origin: AdOrigin): string {
  const url = new URL(href);
  for (const param of PARAMS) {
    const value = origin[param];
    if (value && !url.searchParams.has(param)) url.searchParams.set(param, value);
  }
  return url.toString();
}

function readAdOrigin(): AdOrigin | null {
  try {
    const query = new URLSearchParams(window.location.search);
    const fresh: AdOrigin = {};
    let found = false;
    for (const param of PARAMS) {
      const value = query.get(param);
      if (value) {
        fresh[param] = value.slice(0, 300);
        found = true;
      }
    }
    if (found) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ts: Date.now(), dados: fresh }));
      } catch {
        // storage unavailable: keep the in-memory origin
      }
      return fresh;
    }
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as {
      ts?: number;
      dados?: AdOrigin;
    } | null;
    if (stored?.dados && typeof stored.ts === "number" && Date.now() - stored.ts < THIRTY_DAYS_MS) {
      return stored.dados;
    }
  } catch {
    // ignore malformed storage
  }
  return null;
}

/** Call once in the browser. Returns a cleanup function. */
export function installAdOriginForwarding(): () => void {
  const origin = readAdOrigin();
  if (!origin) return () => {};

  const handler = (event: Event) => {
    if ((window as unknown as { gv?: unknown }).gv) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor) return;
    try {
      const url = new URL(anchor.href);
      if (url.host === window.location.host || !/^https?:$/.test(url.protocol)) return;
      anchor.href = withAdOrigin(anchor.href, origin);
    } catch {
      // not a valid URL
    }
  };

  const events = ["click", "auxclick", "contextmenu"] as const;
  for (const name of events) document.addEventListener(name, handler, true);
  return () => {
    for (const name of events) document.removeEventListener(name, handler, true);
  };
}

/** Meta pixel InitiateCheckout, fired only by the "Comprar" buttons. */
export function trackInitiateCheckout(value: number, name: string): void {
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  if (typeof fbq !== "function") return;
  let eventID: string;
  try {
    eventID = crypto.randomUUID();
  } catch {
    eventID = `ic-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
  fbq(
    "track",
    "InitiateCheckout",
    { value, currency: "BRL", content_name: name },
    { eventID },
  );
}
