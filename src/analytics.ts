// Analytics: GA4 + Meta Pixel + TikTok Pixel (checklist item 23).
// IDs are filled in once the accounts are created; events are queued safely before that.
export const GA4_ID = 'G-LM8B2W28HG'; // e.g. 'G-XXXXXXXXXX'
export const META_PIXEL_ID = ''; // e.g. '123456789012345'
export const TIKTOK_PIXEL_ID = ''; // e.g. 'CXXXXXXXXXXXXXXXXXXX'

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
    ttq?: any;
  }
}

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  if (GA4_ID) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: any[]) => window.dataLayer!.push(args);
    window.gtag('js', new Date());
    /* config + first page_view already sent by the static snippet in index.html */
  }
  if (META_PIXEL_ID) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    window.fbq = (...args: any[]) => {
      (window.fbq as any).queue = (window.fbq as any).queue || [];
      (window.fbq as any).queue.push(args);
    };
    window.fbq('init', META_PIXEL_ID);
  }
  if (TIKTOK_PIXEL_ID) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://analytics.tiktok.com/i18n/pixel/events.js';
    document.head.appendChild(s);
    window.ttq = window.ttq || [];
    window.ttq.load?.(TIKTOK_PIXEL_ID);
  }
}

export function trackPageView(path: string) {
  initAnalytics();
  window.gtag?.('event', 'page_view', { page_path: path });
  window.fbq?.('track', 'PageView');
  window.ttq?.page?.();
}

export function trackViewItem(productId: string, name: string, price: number) {
  initAnalytics();
  window.gtag?.('event', 'view_item', { currency: 'PKR', value: price, items: [{ item_id: productId, item_name: name, price }] });
  window.fbq?.('track', 'ViewContent', { content_ids: [productId], content_name: name, value: price, currency: 'PKR' });
  window.ttq?.track?.('ViewContent', { content_id: productId, content_name: name, value: price, currency: 'PKR' });
}

export function trackAddToCart(productId: string, name: string, price: number) {
  initAnalytics();
  window.gtag?.('event', 'add_to_cart', { currency: 'PKR', value: price, items: [{ item_id: productId, item_name: name, price }] });
  window.fbq?.('track', 'AddToCart', { content_ids: [productId], content_name: name, value: price, currency: 'PKR' });
  window.ttq?.track?.('AddToCart', { content_id: productId, content_name: name, value: price, currency: 'PKR' });
}

export function trackBeginCheckout(value: number) {
  initAnalytics();
  window.gtag?.('event', 'begin_checkout', { currency: 'PKR', value });
  window.fbq?.('track', 'InitiateCheckout', { value, currency: 'PKR' });
  window.ttq?.track?.('InitiateCheckout', { value, currency: 'PKR' });
}

export function trackPurchase(orderId: string, value: number) {
  initAnalytics();
  window.gtag?.('event', 'purchase', { transaction_id: orderId, currency: 'PKR', value });
  window.fbq?.('track', 'Purchase', { value, currency: 'PKR' });
  window.ttq?.track?.('CompletePayment', { value, currency: 'PKR' });
}
