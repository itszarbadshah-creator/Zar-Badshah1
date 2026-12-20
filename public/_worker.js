// Zarbadshah order backend on Cloudflare Pages + D1
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, x-admin-key'
    };
    const json = (obj, init = {}) => Response.json(obj, { ...init, headers: { ...(init.headers || {}), ...cors } });
    if (request.method === 'OPTIONS' && url.pathname.startsWith('/api/')) {
      return new Response(null, { status: 204, headers: cors });
    }

    if (url.pathname === '/api/order' && request.method === 'POST') {
      try {
        const o = await request.json();
        if (!o.customerName || !o.phone || !Array.isArray(o.items) || o.items.length === 0) {
          return json({ ok: false, error: 'missing fields' }, { status: 400 });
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
          `CREATE TABLE IF NOT EXISTS counters (name TEXT PRIMARY KEY, value INTEGER NOT NULL DEFAULT 0)`
        ).run();
        const counter = await env.DB.prepare(
          `INSERT INTO counters (name, value) VALUES ('order_seq', 1)
           ON CONFLICT(name) DO UPDATE SET value = value + 1
           RETURNING value`
        ).first();
        const seq = counter ? Number(counter.value) : 1;
        const orderId = 'ZB-' + String(seq).padStart(3, '0');
        await env.DB.prepare(
          `INSERT INTO orders (order_id, customer_name, phone, email, address, city, items, subtotal, discount, total, payment_method)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          orderId, String(o.customerName), String(o.phone), String(o.email || ''),
          String(o.address || ''), String(o.city || ''), JSON.stringify(o.items),
          Number(o.subtotal || 0), Number(o.discount || 0), Number(o.total || 0),
          String(o.paymentMethod || 'cod')
        ).run();
        return json({ ok: true, orderId });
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

    return env.ASSETS.fetch(request);
  }
};
