import React, { useEffect, useState } from 'react';

const API = 'http://localhost:8080/api';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('agri_token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('agri_user') || 'null'));
  const [mode, setMode] = useState('login');
  const [authForm, setAuthForm] = useState({ username: '', email: '', password: '', role: 'CUSTOMER' });
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [newProduct, setNewProduct] = useState({
    farmerId: 1, categoryId: 1, name: 'Organic Sona Masoori Rice',
    description: 'Freshly harvested rice', unit: 'kg', pricePerUnit: 65, isOrganic: true
  });
  const [statusMsg, setStatusMsg] = useState('');

  const headers = token ? { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` } : { 'Content-Type': 'application/json' };

  async function loadProducts(q = '') {
    try {
      const res = await fetch(`${API}/products${q ? `?q=${encodeURIComponent(q)}` : ''}`, { headers });
      if (res.ok) setProducts(await res.json());
    } catch { /* backend offline */ }
  }

  async function loadOrdersAndNotifications() {
    if (!token) return;
    try {
      const [oRes, nRes] = await Promise.all([
        fetch(`${API}/orders`, { headers }),
        fetch(`${API}/notifications`, { headers })
      ]);
      if (oRes.ok) setOrders(await oRes.json());
      if (nRes.ok) setNotifications(await nRes.json());
    } catch { /* ignore */ }
  }

  useEffect(() => {
    if (token) {
      loadProducts();
      loadOrdersAndNotifications();
    }
  }, [token]);

  async function handleAuth(e) {
    e.preventDefault();
    const endpoint = mode === 'login' ? 'login' : 'register';
    const payload = mode === 'login'
      ? { username: authForm.username, password: authForm.password }
      : authForm;
    const res = await fetch(`${API}/auth/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) {
      setStatusMsg(data.error || 'Authentication failed');
      return;
    }
    localStorage.setItem('agri_token', data.token);
    localStorage.setItem('agri_user', JSON.stringify(data));
    setToken(data.token);
    setUser(data);
    setStatusMsg(`Signed in as ${data.username} (${data.role})`);
  }

  function logout() {
    localStorage.removeItem('agri_token');
    localStorage.removeItem('agri_user');
    setToken('');
    setUser(null);
  }

  async function addProduct(e) {
    e.preventDefault();
    const res = await fetch(`${API}/products`, { method: 'POST', headers, body: JSON.stringify(newProduct) });
    if (res.ok) {
      setStatusMsg('Crop product listed');
      loadProducts(search);
    }
  }

  async function placeOrder(product) {
    const qty = 50;
    const res = await fetch(`${API}/orders`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        customerUserId: user?.userId || 1,
        productId: product.id,
        quantity: qty,
        totalAmount: Number(product.pricePerUnit) * qty,
        shippingAddress: 'Vijayawada, Andhra Pradesh'
      })
    });
    if (res.ok) {
      const created = await res.json();
      setStatusMsg(`Order ${created.orderNumber} placed (${qty} ${product.unit})`);
      loadOrdersAndNotifications();
    }
  }

  async function payOrder(order) {
    const res = await fetch(`${API}/payments`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ orderId: order.id, amount: order.totalAmount, method: 'UPI' })
    });
    if (res.ok) {
      await fetch(`${API}/orders/${order.id}/status`, {
        method: 'PATCH', headers, body: JSON.stringify({ status: 'PAID' })
      });
      setStatusMsg(`Payment completed for ${order.orderNumber}`);
      loadOrdersAndNotifications();
    }
  }

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 1040, margin: '24px auto', padding: '0 16px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0 }}>Agriculture Marketplace Platform</h1>
          <small>Wipro TalentNext Capstone (#17) — Roll 2300030292</small>
        </div>
        {user && (
          <div>
            <span style={{ marginRight: 12 }}>{user.username} ({user.role})</span>
            <button onClick={logout}>Logout</button>
          </div>
        )}
      </header>

      {statusMsg && (
        <div style={{ padding: 10, background: '#eef6ee', border: '1px solid #9ec79e', borderRadius: 6, marginBottom: 16 }}>
          {statusMsg}
        </div>
      )}

      {!token ? (
        <form onSubmit={handleAuth} style={{ maxWidth: 420, display: 'grid', gap: 10, padding: 20, border: '1px solid #ddd', borderRadius: 8 }}>
          <h2>{mode === 'login' ? 'Sign In' : 'Register'}</h2>
          <input placeholder="Username" required value={authForm.username} onChange={e => setAuthForm({ ...authForm, username: e.target.value })} />
          {mode === 'register' && (
            <>
              <input type="email" placeholder="Email" required value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} />
              <select value={authForm.role} onChange={e => setAuthForm({ ...authForm, role: e.target.value })}>
                <option value="CUSTOMER">CUSTOMER (Retailer / Buyer)</option>
                <option value="FARMER">FARMER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </>
          )}
          <input type="password" placeholder="Password" required value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} />
          <button type="submit">{mode === 'login' ? 'Login' : 'Create Account'}</button>
          <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            Switch to {mode === 'login' ? 'Register' : 'Login'}
          </button>
        </form>
      ) : (
        <>
          {(user?.role === 'FARMER' || user?.role === 'ADMIN') && (
            <section style={{ padding: 16, border: '1px solid #ddd', borderRadius: 8, marginBottom: 20 }}>
              <h3>Farmer Listing Form</h3>
              <form onSubmit={addProduct} style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <input placeholder="Product name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} />
                <input type="number" placeholder="Price/unit" value={newProduct.pricePerUnit} onChange={e => setNewProduct({ ...newProduct, pricePerUnit: Number(e.target.value) })} />
                <input placeholder="Unit" value={newProduct.unit} onChange={e => setNewProduct({ ...newProduct, unit: e.target.value })} />
                <button type="submit">Publish Crop</button>
              </form>
            </section>
          )}

          <section style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <input placeholder="Search rice, wheat, vegetables..." value={search} onChange={e => setSearch(e.target.value)} />
              <button onClick={() => loadProducts(search)}>Search</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
              {products.map(p => (
                <div key={p.id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
                  <strong>{p.name}</strong>
                  <p style={{ margin: '6px 0' }}>₹{p.pricePerUnit} / {p.unit} {p.isOrganic ? '(Organic)' : ''}</p>
                  <button onClick={() => placeOrder(p)}>Order 50 {p.unit}</button>
                </div>
              ))}
            </div>
          </section>

          <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <h3>Orders</h3>
              {orders.map(o => (
                <div key={o.id} style={{ border: '1px solid #ddd', borderRadius: 6, padding: 10, marginBottom: 8 }}>
                  <div><strong>{o.orderNumber}</strong> — {o.status} — ₹{o.totalAmount}</div>
                  {o.status !== 'PAID' && <button style={{ marginTop: 6 }} onClick={() => payOrder(o)}>Pay via UPI</button>}
                </div>
              ))}
            </div>
            <div>
              <h3>Kafka Notifications</h3>
              {notifications.map(n => (
                <div key={n.id} style={{ border: '1px solid #ddd', borderRadius: 6, padding: 10, marginBottom: 8 }}>
                  <div>{n.message}</div>
                  <small>{n.orderNumber}</small>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
