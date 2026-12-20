// Zarbadshah order backend on Cloudflare Pages + D1
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/order' && request.method === 'POST') {
      try {
        const o = await request.json();
        if (!o.orderId || !o.customerName || !o.phone || !Array.isArray(o.items) || o.items.length === 0) {
          return Response.json({ ok: false, error: 'missing fields' }, { status: 400 });
        }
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
        await env.DB.prepare(
          `INSERT OR IGNORE INTO orders (order_id, customer_name, phone, email, address, city, items, subtotal, discount, total, payment_method)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          String(o.orderId), String(o.customerName), String(o.phone), String(o.email || ''),
          String(o.address || ''), String(o.city || ''), JSON.stringify(o.items),
          Number(o.subtotal || 0), Number(o.discount || 0), Number(o.total || 0),
          String(o.paymentMethod || 'cod')
        ).run();
        return Response.json({ ok: true, orderId: o.orderId });
      } catch (e) {
        return Response.json({ ok: false, error: 'server error' }, { status: 500 });
      }
    }

    if (url.pathname === '/api/orders' && request.method === 'GET') {
      const key = request.headers.get('x-admin-key') || '';
      if (!env.ADMIN_KEY || key !== env.ADMIN_KEY) {
        return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 });
      }
      const after = Number(url.searchParams.get('after') || 0);
      const { results } = await env.DB.prepare(
        'SELECT * FROM orders WHERE id > ? ORDER BY id ASC LIMIT 100'
      ).bind(after).all();
      return Response.json({ ok: true, orders: results });
    }

    return env.ASSETS.fetch(request);
  }
};
