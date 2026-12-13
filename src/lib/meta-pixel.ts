export const META_PIXEL_ID = "1496750769328328";

/**
 * Loads the pixel and the GV script after the page is on screen, so a slow
 * phone spends its first connection on the HTML, CSS and the hero image.
 * PageView still fires, then any checkout event that happened earlier is flushed.
 */
export function trackerSnippet(gvSrc: string): string {
  return `(function(){
var started=false;
function start(){
if(started)return;started=true;
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView');
if(window.__flushMetaPixel)window.__flushMetaPixel();
var g=document.createElement('script');
g.src=${JSON.stringify(gvSrc)};
g.defer=true;
document.body.appendChild(g);
}
function later(){
if(window.requestIdleCallback)requestIdleCallback(start,{timeout:2000});
else setTimeout(start,1);
}
function arm(){
var events=['pointerdown','keydown','touchstart','scroll'];
function go(event){
if(event&&event.type==='scroll'&&window.scrollY<8)return;
events.forEach(function(name){window.removeEventListener(name,go,true);});
later();
}
events.forEach(function(name){window.addEventListener(name,go,{capture:true,passive:true});});
setTimeout(go,8000);
}
if(document.readyState==='complete')arm();
else window.addEventListener('load',arm,{once:true});
})();`;
}

export const META_PIXEL_NOSCRIPT_SRC = `https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`;

export type PixelProduct = {
  id: string;
  name: string;
  value: number;
};

/** Parameters Meta uses to score the event and optimize for value. */
export function pixelProductParams(product: PixelProduct) {
  return {
    content_ids: [product.id],
    content_type: "product" as const,
    content_name: product.name,
    content_category: "Astrologia",
    contents: [{ id: product.id, quantity: 1, item_price: product.value }],
    num_items: 1,
    value: product.value,
    currency: "BRL" as const,
  };
}

type Fbq = (...args: unknown[]) => void;

function fbq(): Fbq | null {
  if (typeof window === "undefined") return null;
  const track = (window as unknown as { fbq?: Fbq }).fbq;
  return typeof track === "function" ? track : null;
}

function eventID(name: string): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${name}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

type QueuedEvent = {
  event: "ViewContent" | "InitiateCheckout";
  product: PixelProduct;
};

const pending: QueuedEvent[] = [];

function deliver(item: QueuedEvent): void {
  const track = fbq();
  if (!track) {
    pending.push(item);
    return;
  }
  track("trackSingle", META_PIXEL_ID, item.event, pixelProductParams(item.product), {
    eventID: eventID(item.event),
  });
}

export function flushMetaPixel(): void {
  if (!fbq() || pending.length === 0) return;
  const batch = pending.splice(0);
  for (const item of batch) deliver(item);
}

if (typeof window !== "undefined") {
  (window as unknown as { __flushMetaPixel?: () => void }).__flushMetaPixel = flushMetaPixel;
}

let viewContentSent = false;

/** One product view per page load, for the offer the page recommends. */
export function trackViewContent(product: PixelProduct): void {
  if (viewContentSent) return;
  viewContentSent = true;
  deliver({ event: "ViewContent", product });
}

/** Fired only by the buy buttons, with that plan's price. */
export function trackInitiateCheckout(product: PixelProduct): void {
  deliver({ event: "InitiateCheckout", product });
}
