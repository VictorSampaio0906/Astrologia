export const META_PIXEL_ID = "1496750769328328";
export const GTM_CONTAINER_ID = "GTM-K8KKPHQK";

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
window.dataLayer=window.dataLayer||[];
var pvId=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():'pv-'+Date.now();
var _c=function(n){var m=document.cookie.match('(^|;)\\s*'+n+'\\s*=\\s*([^;]+)');return m?m[2]:''};var _fbclid=new URLSearchParams(location.search).get('fbclid');
window.dataLayer.push({event:'meta_page_view',event_id:pvId,fbp:_c('_fbp'),fbc:_c('_fbc')||(_fbclid?'fb.1.'+Date.now()+'.'+_fbclid:''),meta_product:{content_name:'Atlas Visual de Mapas Astrais',content_type:'product',currency:'BRL'}});
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${'GTM-K8KKPHQK'}');
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView',{},{eventID:pvId});
if(window.__flushMetaPixel)window.__flushMetaPixel();
var tr=document.createElement('script');tr.src='https://connect.vertentelab.com/tracker.js';tr.defer=true;document.body.appendChild(tr);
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
  const id = eventID(item.event);
  const params = pixelProductParams(item.product);
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  const vl = (window as unknown as { __vl?: { fbc?: string; fbp?: string } }).__vl || {};
  const cookie = (n: string) => document.cookie.match(`(^|;)\\s*${n}\\s*=\\s*([^;]+)`)?.[2] || "";
  const fbclid = new URLSearchParams(location.search).get("fbclid");
  if (!vl.fbp) vl.fbp = cookie("_fbp");
  if (!vl.fbc) vl.fbc = cookie("_fbc") || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : "");
  w.dataLayer.push({
    event: item.event === "ViewContent" ? "meta_view_content" : "meta_initiate_checkout",
    event_id: id,
    value: params.value,
    currency: params.currency,
    content_ids: params.content_ids.join(","),
    fbc: vl.fbc || "",
    fbp: vl.fbp || "",
    meta_product: params,
  });
  track("trackSingle", META_PIXEL_ID, item.event, params, { eventID: id });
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
