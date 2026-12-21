// Prerender: generate a static HTML file per route with its own title, meta description,
// canonical URL, Open Graph tags and JSON-LD schema (checklist items 26-27).
// The React app boots from the same JS bundle and replaces the static fallback content.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const SITE = 'https://zarbadshah.com';

const PRODUCTS = [
  { id: 'majnu', name: 'Majnu', price: 2499, original: 4200, size: '50ml', image: '/images/products/majnu.jpg', desc: 'Majnu by Zarbadshah — deep leather, saffron and amber. Lasting 12+ hours. Rs. 2,499 (50ml), Cash on Delivery across Pakistan.' },
  { id: 'laila', name: 'Laila', price: 2199, original: 4200, size: '50ml', image: '/images/products/laila.jpg', desc: 'Laila by Zarbadshah — soft roses, peony and white musk. Lasting 6–8 hours. Rs. 2,199 (50ml), Cash on Delivery across Pakistan.' },
  { id: 'dream', name: 'Dream', price: 2199, original: 4600, size: '50ml', image: '/images/products/dream.jpg', desc: 'Dream by Zarbadshah — fresh bergamot, sea breeze and lavender, unisex. Lasting 8–12 hours. Rs. 2,199 (50ml), Cash on Delivery across Pakistan.' },
  { id: 'royal-trio-combo', name: 'Royal Trio Combo', price: 5999, original: 6897, size: '3 × 50ml', image: '/images/royal-trio-poster.jpg', desc: 'Royal Trio Combo — Majnu, Laila and Dream together (3 × 50ml) for Rs. 5,999. Save Rs. 898. Cash on Delivery across Pakistan.' },
  { id: 'tester-5ml', name: '5ml Tester', price: 499, original: 499, size: '5ml', image: '/images/products/dream.jpg', desc: 'Zarbadshah 5ml Tester — try Majnu, Laila or Dream before the full bottle. Rs. 499, Cash on Delivery across Pakistan.' }
];

const GUIDES = [
  { slug: 'majnu-vs-laila-vs-dream', title: 'Majnu vs Laila vs Dream — Konsa Perfume Aap Ke Liye Hai?', desc: 'Majnu, Laila aur Dream ka muqabla: lasting, mauqa, mosam aur kis ke liye behtareen. Zarbadshah ki royal collection ki mukammal rehnumai.' },
  { slug: 'perfume-lasting-guide', title: 'Perfume Kitni Der Rehta Hai? Longevity aur Sillage ki Rehnumai', desc: 'Longevity aur sillage mein farq, perfume zyada der tak rehne ke tareeqe, aur Majnu, Laila, Dream ki asal lasting.' },
  { slug: 'perfume-gift-guide-pakistan', title: 'Pakistan Mein Perfume Gift Guide — Eid, Shadi aur Khaas Mauqe', desc: 'Pakistan mein perfume gift karne ki rehnumai: kis ke liye konsi khushbu, gift wrapping, Cash on Delivery aur Royal Trio Combo gift set.' }
];

const productSchema = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: `${p.name} Perfume (${p.size})`,
  image: `${SITE}${p.image}`,
  description: p.desc,
  brand: { '@type': 'Brand', name: 'Zarbadshah' },
  offers: {
    '@type': 'Offer',
    url: `${SITE}/product/${p.id}`,
    priceCurrency: 'PKR',
    price: p.price,
    availability: 'https://schema.org/InStock',
    shippingDetails: {
      '@type': 'OfferShippingDetails',
      shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'PKR' },
      deliveryTime: {
        '@type': 'ShippingDeliveryTime',
        handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
        transitTime: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 5, unitCode: 'DAY' }
      }
    }
  }
});

const ROUTES = [
  { path: '/', title: 'Zarbadshah Perfumes | Royal Luxury Fragrances — Majnu, Laila, Dream', desc: 'Zarbadshah — The Scent of Royalty. Majnu Rs. 2,499, Laila Rs. 2,199, Dream Rs. 2,199, Royal Trio Combo Rs. 5,999. Free delivery, Cash on Delivery across Pakistan.', heading: 'Zarbadshah — The Scent of Royalty', body: 'Majnu (Rs. 2,499), Laila (Rs. 2,199), Dream (Rs. 2,199) aur Royal Trio Combo (Rs. 5,999). Free delivery, dispatch 24 ghanton mein, delivery 3–5 working days, Cash on Delivery poore Pakistan mein.' },
  { path: '/shop', title: 'Shop Perfumes | Zarbadshah — Majnu, Laila, Dream, Royal Trio', desc: 'Zarbadshah ke saare perfumes: Majnu, Laila, Dream, Royal Trio Combo (3 × 50ml) aur 5ml Tester. Free delivery, Cash on Delivery.', heading: 'All Fragrances', body: 'Majnu Rs. 2,499 · Laila Rs. 2,199 · Dream Rs. 2,199 · Royal Trio Combo Rs. 5,999 (3 × 50ml) · 5ml Tester Rs. 499.' },
  { path: '/shop/men', title: "Men's Perfumes | Zarbadshah — Majnu", desc: 'Majnu by Zarbadshah — bold leather, saffron and amber for men. Lasting 12+ hours, Rs. 2,499. Cash on Delivery.', heading: "Men's Collection", body: 'Majnu — Rs. 2,499 (50ml). Lasting 12+ hours.' },
  { path: '/shop/women', title: "Women's Perfumes | Zarbadshah — Laila", desc: 'Laila by Zarbadshah — soft roses, peony and white musk for women. Lasting 6–8 hours, Rs. 2,199. Cash on Delivery.', heading: "Women's Collection", body: 'Laila — Rs. 2,199 (50ml). Lasting 6–8 hours.' },
  { path: '/shop/unisex', title: 'Unisex Perfumes | Zarbadshah — Dream & Royal Trio', desc: 'Dream unisex perfume aur Royal Trio Combo by Zarbadshah. Cash on Delivery across Pakistan.', heading: 'Unisex Fragrances', body: 'Dream — Rs. 2,199 (50ml). Royal Trio Combo — Rs. 5,999 (3 × 50ml).' },
  ...PRODUCTS.map(p => ({ path: `/product/${p.id}`, title: `${p.name} Perfume — ${p.size} Rs. ${p.price.toLocaleString('en-PK')} | Zarbadshah`, desc: p.desc, heading: `${p.name} — ${p.size}`, body: p.desc, schema: productSchema(p), image: p.image })),
  { path: '/cart', title: 'Your Cart | Zarbadshah', desc: 'Apna Zarbadshah cart dekhen aur checkout karen. Free delivery, Cash on Delivery.', heading: 'Shopping Cart', body: 'Cart dekhen, coupon lagayen aur checkout karen.' },
  { path: '/checkout', title: 'Checkout | Zarbadshah', desc: 'Zarbadshah checkout — Cash on Delivery ya EasyPaisa. Free delivery, 3–5 working days.', heading: 'Checkout', body: 'Naam, mobile number aur address likhen. Cash on Delivery ya EasyPaisa se order karen.' },
  { path: '/wishlist', title: 'Wishlist | Zarbadshah', desc: 'Aap ki Zarbadshah wishlist.', heading: 'Wishlist', body: 'Pasandeeda perfumes yahan mehfooz hain.' },
  { path: '/track-order', title: 'Track Your Order | Zarbadshah', desc: 'Apna Zarbadshah order track karen — order number (ZB-001) aur mobile number se live status dekhen.', heading: 'Track Your Order', body: 'Order number aur mobile number likhen, live status dekhen: Order Received, Confirmed, Dispatched, Delivered.' },
  { path: '/thank-you', title: 'Thank You | Zarbadshah', desc: 'Shukriya! Aap ka Zarbadshah order mil gaya hai.', heading: 'Shukriya!', body: 'Aap ka order mil gaya hai. Order number se tracking kar sakte hain.' },
  { path: '/policies', title: 'Shipping, Returns & Privacy Policy | Zarbadshah', desc: 'Zarbadshah shipping policy (free delivery, 3–5 working days, TCS/Leopards), 7-day exchange aur privacy policy.', heading: 'Policies', body: 'Free delivery across Pakistan. Dispatch 24 ghanton mein, delivery 3–5 working days via TCS/Leopards. 7-day exchange policy.' },
  { path: '/about', title: 'About Zarbadshah | The Scent of Royalty — Mansehra, Pakistan', desc: 'Zarbadshah ki kahani: 2024 mein Mansehra se shuruaat, founder Huzaifa, Balakot outlet aur sachhi lasting wali khushbuen.', heading: 'About Zarbadshah', body: 'Zarbadshah 2024 mein Mansehra se shuru hua. Founder: Huzaifa. Outlet: Ahsaniya Cash & Carry, Balakot.' },
  { path: '/contact', title: 'Contact Zarbadshah | WhatsApp 0300 1211872', desc: 'Zarbadshah se rabta karen: WhatsApp 0300 1211872, email support@zarbadshah.com. Mon–Sat 9 AM–9 PM.', heading: 'Contact Us', body: 'WhatsApp: 0300 1211872. Email: support@zarbadshah.com. Support: Mon–Sat 9 AM–9 PM PKT.' },
  { path: '/faqs', title: 'FAQs | Zarbadshah — Delivery, COD, Exchange, Tracking', desc: 'Zarbadshah ke aam sawalat: delivery kitni der, Cash on Delivery, exchange policy aur order tracking.', heading: 'Frequently Asked Questions', body: 'Delivery 3–5 working days, Cash on Delivery dastiyab, 7-day exchange, order tracking is website par.' },
  { path: '/scent-finder', title: 'Scent Finder Quiz | Zarbadshah — Apni Khushbu Chunen', desc: 'Teen sawalon ka jawab dein aur jaanain ke Majnu, Laila, Dream ya Royal Trio mein se konsi khushbu aap ke liye behtareen hai.', heading: 'Scent Finder', body: 'Teen sawalon ke jawab dein, hum aap ke liye behtareen perfume tajweez karenge.' },
  { path: '/guides', title: 'Perfume Guides | Zarbadshah — Khushbu ki Rehnumai', desc: 'Majnu vs Laila vs Dream, perfume lasting guide aur Pakistan gift guide — Zarbadshah ki mukammal rehnumaen.', heading: 'Khushbu ki Rehnumai', body: 'Perfume guides: Majnu vs Laila vs Dream, lasting guide, gift guide.' },
  ...GUIDES.map(g => ({ path: `/guides/${g.slug}`, title: `${g.title} | Zarbadshah`, desc: g.desc, heading: g.title, body: g.desc, schema: { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.desc, author: { '@type': 'Organization', name: 'Zarbadshah' } } }))
];

function renderRoute(route) {
  const canonical = `${SITE}${route.path === '/' ? '/' : route.path}`;
  const ogImage = `${SITE}${route.image || '/images/royal-trio-banner.jpg'}`;
  const schema = route.schema ? `\n    <script type="application/ld+json">${JSON.stringify(route.schema)}</script>` : '';
  const fallback = `<main style="max-width:800px;margin:40px auto;padding:0 20px;font-family:Georgia,serif;color:#f5e9f7"><h1>${route.heading}</h1><p>${route.body}</p><p><a href="/shop" style="color:#E3B778">Perfumes dekhen</a> · <a href="/track-order" style="color:#E3B778">Order track karen</a></p></main>`;
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${route.desc}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${route.title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${route.desc}" />`)
    .replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${ogImage}" />`)
    .replace(/<div id="root"><\/div>/, `<div id="root">${fallback}</div>`);
  html = html.replace('</head>', `    <link rel="canonical" href="${canonical}" />\n    <meta property="og:url" content="${canonical}" />${schema}\n  </head>`);
  return html;
}

for (const route of ROUTES) {
  const html = renderRoute(route);
  if (route.path === '/') {
    writeFileSync(join(dist, 'index.html'), html);
  } else {
    const dir = join(dist, route.path.slice(1));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
  }
}

// 404 page (proper 404 instead of homepage)
const notFound = renderRoute({ path: '/404', title: 'Page Not Found | Zarbadshah', desc: 'Ye page nahi mila. Zarbadshah perfumes dekhen — Majnu, Laila, Dream.', heading: '404 — Ye page nahi mila', body: 'Jo page aap dhoond rahe hain woh yahan nahi hai.' });
writeFileSync(join(dist, '404.html'), notFound);

// sitemap.xml
const urls = ROUTES.filter(r => !['/cart', '/checkout', '/wishlist', '/thank-you'].includes(r.path));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(r => `  <url><loc>${SITE}${r.path === '/' ? '/' : r.path}</loc></url>`).join('\n')}\n</urlset>\n`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

// robots.txt
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin-orders\nDisallow: /cart\nDisallow: /checkout\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`prerendered ${ROUTES.length} routes + 404 + sitemap + robots`);
