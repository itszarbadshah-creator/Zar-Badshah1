// Zarbadshah backend on Cloudflare Pages + D1: orders, coupons, verified reviews, stock, newsletter
const COUPONS = {
  WELCOME10: { discountPercent: 10, minPurchase: 0, description: '10% OFF on your first order' },
  ZARBADSHAH10: { discountPercent: 10, minPurchase: 0, description: '10% OFF' },
  ROYAL20: { discountPercent: 20, minPurchase: 10000, description: '20% OFF on orders above Rs. 10,000' }
};
const GIFT_WRAP_FEE = 250;
const PRODUCT_IDS = ['majnu', 'laila', 'dream', 'royal-trio-combo', 'tester-5ml'];

function validateCoupon(code, subtotal) {
  const c = COUPONS[String(code || '').toUpperCase().trim()];
  if (!c) return { ok: false, error: 'Ye code durust nahi hai.' };
  if (Number(subtotal || 0) < c.minPurchase) {
    return { ok: false, error: `Is code ke liye kam az kam Rs. ${c.minPurchase.toLocaleString()} ka order chahiye.` };
  }
  return { ok: true, code: String(code).toUpperCase().trim(), discountPercent: c.discountPercent };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // www -> apex redirect (checklist item 3)
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }

    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, x-admin-key'
    };
    const json = (obj, init = {}) => Response.json(obj, { ...init, headers: { ...(init.headers || {}), ...cors } });
    if (request.method === 'OPTIONS' && url.pathname.startsWith('/api/')) {
      return new Response(null, { status: 204, headers: cors });
    }

    const ensureTables = async () => {
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS orders (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          order_id TEXT UNIQUE,
          customer_name TEXT,
          phone TEXT,
          email TEXT,
          address TEXT,
          city TEXT,
          items TEXT,
          subtotal REAL,
          discount REAL,
          total REAL,
          payment_method TEXT,
          status TEXT DEFAULT 'Order Received',
          created_at TEXT DEFAULT (datetime('now'))
        )`
      ).run();
      await env.DB.prepare(`CREATE TABLE IF NOT EXISTS counters (name TEXT PRIMARY KEY, value INTEGER NOT NULL DEFAULT 0)`).run();
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS reviews (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          product_id TEXT,
          author TEXT,
          rating INTEGER,
          comment TEXT,
          order_id TEXT,
          verified INTEGER DEFAULT 1,
          created_at TEXT DEFAULT (datetime('now'))
        )`
      ).run();
      await env.DB.prepare(`CREATE TABLE IF NOT EXISTS stock (product_id TEXT PRIMARY KEY, in_stock INTEGER NOT NULL DEFAULT 1)`).run();
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS newsletter (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT UNIQUE,
          created_at TEXT DEFAULT (datetime('now'))
        )`
      ).run();
      // province + gift wrap columns (added later; ignore if they already exist)
      try { await env.DB.prepare(`ALTER TABLE orders ADD COLUMN province TEXT`).run(); } catch { /* exists */ }
      try { await env.DB.prepare(`ALTER TABLE orders ADD COLUMN gift_wrap INTEGER DEFAULT 0`).run(); } catch { /* exists */ }
      try { await env.DB.prepare(`ALTER TABLE orders ADD COLUMN coupon_code TEXT`).run(); } catch { /* exists */ }
    };

    if (url.pathname === '/api/coupon' && request.method === 'POST') {
      try {
        const body = await request.json();
        const v = validateCoupon(body.code, body.subtotal);
        return json(v, { status: v.ok ? 200 : 400 });
      } catch {
        return json({ ok: false, error: 'server error' }, { status: 500 });
      }
    }

    if (url.pathname === '/api/order' && request.method === 'POST') {
      try {
        const o = await request.json();
        if (!o.customerName || !o.phone || !Array.isArray(o.items) || o.items.length === 0) {
          return json({ ok: false, error: 'missing fields' }, { status: 400 });
        }
        await ensureTables();
        // Server-side totals: recompute discount from the coupon rules, add gift wrap fee
        const subtotal = Number(o.subtotal || 0);
        let discount = 0;
        let couponCode = '';
        if (o.couponCode) {
          const v = validateCoupon(o.couponCode, subtotal);
          if (v.ok) {
            discount = Math.round((subtotal * v.discountPercent) / 100);
            couponCode = v.code;
          }
        }
        const giftWrap = o.giftWrap ? 1 : 0;
        const total = subtotal - discount + (giftWrap ? GIFT_WRAP_FEE : 0);
        const counter = await env.DB.prepare(
          `INSERT INTO counters (name, value) VALUES ('order_seq', 1)
           ON CONFLICT(name) DO UPDATE SET value = value + 1
           RETURNING value`
        ).first();
        const seq = counter ? Number(counter.value) : 1;
        const orderId = 'ZB-' + String(seq).padStart(3, '0');
        await env.DB.prepare(
          `INSERT INTO orders (order_id, customer_name, phone, email, address, city, province, items, subtotal, discount, total, payment_method, gift_wrap, coupon_code)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          orderId, String(o.customerName), String(o.phone), String(o.email || ''),
          String(o.address || ''), String(o.city || ''), String(o.province || ''),
          JSON.stringify(o.items), subtotal, discount, total,
          String(o.paymentMethod || 'cod'), giftWrap, couponCode
        ).run();
        return json({ ok: true, orderId, discount, total });
      } catch (e) {
        return json({ ok: false, error: 'server error' }, { status: 500 });
      }
    }

    if (url.pathname === '/api/orders' && request.method === 'GET') {
      const key = request.headers.get('x-admin-key') || '';
      if (!env.ADMIN_KEY || key !== env.ADMIN_KEY) {
        return json({ ok: false, error: 'unauthorized' }, { status: 401 });
      }
      const after = Number(url.searchParams.get('after') || 0);
      const { results } = await env.DB.prepare(
        'SELECT * FROM orders WHERE id > ? ORDER BY id ASC LIMIT 500'
      ).bind(after).all();
      return json({ ok: true, orders: results });
    }

    if (url.pathname === '/api/order-status' && request.method === 'PATCH') {
      const key = request.headers.get('x-admin-key') || '';
      if (!env.ADMIN_KEY || key !== env.ADMIN_KEY) {
        return json({ ok: false, error: 'unauthorized' }, { status: 401 });
      }
      try {
        const body = await request.json();
        const allowed = ['Order Received', 'Confirmed', 'Dispatched', 'Delivered', 'Cancelled'];
        if (!body.orderId || !allowed.includes(body.status)) {
          return json({ ok: false, error: 'invalid' }, { status: 400 });
        }
        await env.DB.prepare('UPDATE orders SET status = ? WHERE order_id = ?').bind(body.status, String(body.orderId)).run();
        return json({ ok: true });
      } catch (e) {
        return json({ ok: false, error: 'server error' }, { status: 500 });
      }
    }

    if (url.pathname === '/api/track' && request.method === 'GET') {
      try {
        const ref = (url.searchParams.get('ref') || '').toUpperCase().trim();
        const phone = (url.searchParams.get('phone') || '').replace(/\D/g, '');
        if (!ref || phone.length < 10) {
          return json({ ok: false, error: 'not found' }, { status: 404 });
        }
        const row = await env.DB.prepare('SELECT * FROM orders WHERE order_id = ?').bind(ref).first();
        const rowPhone = row ? String(row.phone || '').replace(/\D/g, '') : '';
        if (!row || rowPhone.slice(-10) !== phone.slice(-10)) {
          return json({ ok: false, error: 'not found' }, { status: 404 });
        }
        return json({
          ok: true,
          order: {
            orderId: row.order_id,
            customerName: row.customer_name,
            city: row.city,
            items: JSON.parse(row.items || '[]'),
            subtotal: row.subtotal,
            discount: row.discount,
            total: row.total,
            paymentMethod: row.payment_method,
            status: row.status,
            createdAt: row.created_at
          }
        });
      } catch (e) {
        return json({ ok: false, error: 'server error' }, { status: 500 });
      }
    }

    // Verified reviews (checklist items 7 + 19): only real buyers (order ref + phone match)
    if (url.pathname === '/api/reviews' && request.method === 'GET') {
      try {
        await ensureTables();
        const product = url.searchParams.get('product') || '';
        const { results } = await env.DB.prepare(
          'SELECT id, author, rating, comment, verified, created_at FROM reviews WHERE product_id = ? ORDER BY id DESC LIMIT 100'
        ).bind(product).all();
        const count = results.length;
        const average = count ? results.reduce((a, r) => a + Number(r.rating || 0), 0) / count : 0;
        return json({ ok: true, reviews: results, count, average });
      } catch (e) {
        return json({ ok: false, error: 'server error' }, { status: 500 });
      }
    }

    if (url.pathname === '/api/reviews' && request.method === 'POST') {
      try {
        await ensureTables();
        const b = await request.json();
        const productId = String(b.productId || '');
        const rating = Number(b.rating || 0);
        const author = String(b.author || '').trim();
        const comment = String(b.comment || '').trim();
        const orderRef = String(b.orderRef || '').toUpperCase().trim();
        const phone = String(b.phone || '').replace(/\D/g, '');
        if (!PRODUCT_IDS.includes(productId) || !author || !comment || rating < 1 || rating > 5 || !orderRef || phone.length < 10) {
          return json({ ok: false, error: 'Saari maloomat durust likhen — naam, review, order number aur mobile number.' }, { status: 400 });
        }
        const order = await env.DB.prepare('SELECT * FROM orders WHERE order_id = ?').bind(orderRef).first();
        const orderPhone = order ? String(order.phone || '').replace(/\D/g, '') : '';
        if (!order || orderPhone.slice(-10) !== phone.slice(-10)) {
          return json({ ok: false, error: 'Order number aur mobile number match nahi hue. Sirf asal kharidar review de sakte hain.' }, { status: 403 });
        }
        const items = JSON.parse(order.items || '[]');
        const bought = items.some(it => {
          const n = String(it.name || '').toLowerCase();
          return n.includes(productId.replace('-5ml', '').replace('royal-trio-combo', 'royal trio').split('-')[0]) ||
            (productId === 'royal-trio-combo' && n.includes('trio')) ||
            (productId === 'tester-5ml' && n.includes('tester'));
        });
        if (!bought) {
          return json({ ok: false, error: 'Ye perfume is order mein shamil nahi tha, is liye is par review nahi lag sakta.' }, { status: 403 });
        }
        const existing = await env.DB.prepare('SELECT id FROM reviews WHERE order_id = ? AND product_id = ?').bind(orderRef, productId).first();
        if (existing) {
          return json({ ok: false, error: 'Is order par is perfume ka review pehle se lag chuka hai.' }, { status: 409 });
        }
        await env.DB.prepare(
          'INSERT INTO reviews (product_id, author, rating, comment, order_id, verified) VALUES (?, ?, ?, ?, ?, 1)'
        ).bind(productId, author, rating, comment, orderRef).run();
        return json({ ok: true });
      } catch (e) {
        return json({ ok: false, error: 'server error' }, { status: 500 });
      }
    }

    // Stock states (checklist item 28)
    if (url.pathname === '/api/stock' && request.method === 'GET') {
      try {
        await ensureTables();
        const { results } = await env.DB.prepare('SELECT product_id, in_stock FROM stock').all();
        const stock = {};
        for (const id of PRODUCT_IDS) stock[id] = true;
        for (const r of results) stock[r.product_id] = r.in_stock === 1;
        return json({ ok: true, stock });
      } catch (e) {
        return json({ ok: false, error: 'server error' }, { status: 500 });
      }
    }

    if (url.pathname === '/api/stock' && request.method === 'PATCH') {
      const key = request.headers.get('x-admin-key') || '';
      if (!env.ADMIN_KEY || key !== env.ADMIN_KEY) {
        return json({ ok: false, error: 'unauthorized' }, { status: 401 });
      }
      try {
        await ensureTables();
        const body = await request.json();
        if (!PRODUCT_IDS.includes(body.productId)) return json({ ok: false, error: 'invalid' }, { status: 400 });
        await env.DB.prepare(
          `INSERT INTO stock (product_id, in_stock) VALUES (?, ?) ON CONFLICT(product_id) DO UPDATE SET in_stock = excluded.in_stock`
        ).bind(body.productId, body.inStock ? 1 : 0).run();
        return json({ ok: true });
      } catch (e) {
        return json({ ok: false, error: 'server error' }, { status: 500 });
      }
    }

    // Newsletter signup (checklist item 25)
    if (url.pathname === '/api/newsletter' && request.method === 'POST') {
      try {
        await ensureTables();
        const b = await request.json();
        const email = String(b.email || '').trim().toLowerCase();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
          return json({ ok: false, error: 'invalid email' }, { status: 400 });
        }
        await env.DB.prepare('INSERT OR IGNORE INTO newsletter (email) VALUES (?)').bind(email).run();
        return json({ ok: true, code: 'WELCOME10' });
      } catch (e) {
        return json({ ok: false, error: 'server error' }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
