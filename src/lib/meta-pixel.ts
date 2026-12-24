/** GTM is responsible for delivery. The same event_id is available for a future server copy. */
export function trackerSnippet(gvSrc: string): string {
  return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':Date.now(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-K8KKPHQK');
(function(){
var id=(window.crypto&&window.crypto.randomUUID)?window.crypto.randomUUID():'pageview-'+Date.now()+'-'+Math.random().toString(36).slice(2);
window.dataLayer.push({event:'meta_page_view',event_id:id});
var started=false;
function start(){if(started)return;started=true;var g=document.createElement('script');g.src=${JSON.stringify(gvSrc)};g.defer=true;document.body.appendChild(g);}
function later(){if(window.requestIdleCallback)requestIdleCallback(start,{timeout:2000});else setTimeout(start,1);}
function arm(){var events=['pointerdown','keydown','touchstart','scroll'];function go(event){if(event&&event.type==='scroll'&&window.scrollY<8)return;events.forEach(function(name){window.removeEventListener(name,go,true);});later();}events.forEach(function(name){window.addEventListener(name,go,{capture:true,passive:true});});setTimeout(go,8000);}
if(document.readyState==='complete')arm();else window.addEventListener('load',arm,{once:true});
})();`;
}

export type PixelProduct = { id: string; name: string; value: number };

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

type TrackingWindow = Window & { dataLayer?: Array<Record<string, unknown>> };

function eventID(name: string): string {
  try { return crypto.randomUUID(); }
  catch { return `${name}-${Date.now()}-${Math.random().toString(36).slice(2)}`; }
}

function deliver(event: "ViewContent" | "InitiateCheckout", product: PixelProduct): void {
  if (typeof window === "undefined") return;
  const target = window as TrackingWindow;
  target.dataLayer = target.dataLayer || [];
  target.dataLayer.push({
    event: event === "ViewContent" ? "meta_view_content" : "meta_initiate_checkout",
    event_id: eventID(event),
    meta_product: pixelProductParams(product),
  });
}

let viewContentSent = false;
export function trackViewContent(product: PixelProduct): void {
  if (viewContentSent) return;
  viewContentSent = true;
  deliver("ViewContent", product);
}

export function trackInitiateCheckout(product: PixelProduct): void {
  deliver("InitiateCheckout", product);
}
