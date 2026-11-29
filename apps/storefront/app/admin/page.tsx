'use client';

import { useCallback, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'https://novaro-api-production.up.railway.app/api';
type Stats = { products: number; vendors: number; activeVendors: number; categories: number; publishedProducts: number; suspendedVendors: number; customers: number; activeCustomers: number };
type Vendor = { id: string; name: string; email: string; phone?: string | null; status: 'ACTIVE' | 'SUSPENDED'; createdAt: string; _count: { products: number } };
type Product = { id: string; name: string; price: string | number; isPublished: boolean; createdAt: string; category?: { name: string }; vendor?: { name: string } | null; images?: { url: string }[] };
type Customer = { id: string; name: string; email?: string | null; phone?: string | null; isActive: boolean; createdAt: string };

export default function AdminPage() {
  const [key, setKey] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [tab, setTab] = useState<'vendors' | 'products' | 'users'>('vendors');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const request = useCallback(async (path: string, options: RequestInit = {}) => {
    const response = await fetch(API + '/admin/' + path, {
      ...options,
      headers: { 'Content-Type': 'application/json', 'x-admin-password': key, ...(options.headers || {}) },
      cache: 'no-store',
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(Array.isArray(data.message) ? data.message.join('، ') : data.message || 'تعذر تنفيذ الطلب.');
    return data;
  }, [key]);

  const refresh = useCallback(async () => {
    const [overview, vendorRows, productRows, userRows] = await Promise.all([request('overview'), request('vendors'), request('products'), request('users')]);
    setStats(overview); setVendors(vendorRows); setProducts(productRows); setCustomers(userRows);
  }, [request]);

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage('');
    try { await refresh(); setAuthenticated(true); setMessage('تم تسجيل الدخول إلى لوحة الإدارة.'); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'تعذر تسجيل الدخول.'); }
    finally { setBusy(false); }
  }

  async function changeVendor(vendor: Vendor) {
    const status = vendor.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    if (!window.confirm(status === 'SUSPENDED' ? 'إيقاف هذا البائع؟ لن تظهر منتجاته في السوق.' : 'إعادة تفعيل هذا البائع؟')) return;
    setBusy(true);
    try { await request('vendors/' + vendor.id + '/status', { method: 'PATCH', body: JSON.stringify({ status }) }); await refresh(); setMessage('تم تحديث حالة البائع.'); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'حدث خطأ.'); }
    finally { setBusy(false); }
  }

  async function deleteProduct(product: Product) {
    if (!window.confirm('حذف الإعلان «' + product.name + '» من السوق؟ سيختفي من العرض العام مع الاحتفاظ بسجل الطلبات السابقة.')) return;
    setBusy(true);
    try { await request('products/' + product.id, { method: 'DELETE' }); await refresh(); setMessage('تم حذف الإعلان من السوق.'); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'حدث خطأ أثناء الحذف.'); }
    finally { setBusy(false); }
  }

  async function changeProduct(product: Product) {
    const isPublished = !product.isPublished;
    setBusy(true);
    try { await request('products/' + product.id + '/publish', { method: 'PATCH', body: JSON.stringify({ isPublished }) }); await refresh(); setMessage(isPublished ? 'تم إظهار المنتج في السوق.' : 'تم إخفاء المنتج من السوق.'); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'حدث خطأ.'); }
    finally { setBusy(false); }
  }

  function logout() { setAuthenticated(false); setKey(''); setStats(null); setVendors([]); setProducts([]); setCustomers([]); setMessage('تم تسجيل الخروج.'); }

  return <main className="admin-shell" dir="rtl">
    <header className="admin-top"><a href="/" className="admin-brand"><span>N</span> NOVARO <small>ADMIN</small></a><a href="/">العودة إلى المتجر ↗</a></header>
    {!authenticated ? <section className="admin-login">
      <div className="admin-login-mark">N</div><p className="admin-kicker">NOVARO CONTROL CENTER</p><h1>لوحة <em>الإدارة</em></h1><p className="admin-muted">سجّل الدخول بكلمة مرور المالك السرية لمتابعة البائعين والمنتجات.</p>
      <form onSubmit={login}><label>كلمة مرور الإدارة<input type="password" autoComplete="off" value={key} onChange={e => setKey(e.target.value)} placeholder="أدخل كلمة مرور الإدارة" required minLength={32}/></label><button disabled={busy || key.length < 32}>{busy ? 'جارٍ التحقق...' : 'دخول لوحة الإدارة'}</button></form>
      {message && <p className="admin-message" role="status">{message}</p>}<small className="admin-security">المفتاح لا يُحفظ في المتصفح. لا تشاركه مع أي شخص.</small>
    </section> : <section className="admin-content">
      <div className="admin-heading"><div><p className="admin-kicker">NOVARO CONTROL CENTER</p><h1>مرحبًا بك في <em>الإدارة</em></h1><p className="admin-muted">إدارة حسابات المشتركين والبائعين والإعلانات المنشورة على المنصة.</p></div><button className="admin-logout" onClick={logout}>تسجيل الخروج</button></div>
      <div className="admin-stats">{[{label:'حسابات المشتركين',value:stats?.customers},{label:'الحسابات النشطة',value:stats?.activeCustomers},{label:'كل المنتجات',value:stats?.products},{label:'المنتجات المنشورة',value:stats?.publishedProducts},{label:'كل البائعين',value:stats?.vendors},{label:'البائعون النشطون',value:stats?.activeVendors},{label:'البائعون الموقوفون',value:stats?.suspendedVendors},{label:'الأقسام النشطة',value:stats?.categories}].map(item => <article key={item.label}><span>{item.label}</span><b>{item.value ?? '—'}</b></article>)}</div>
      <div className="admin-toolbar"><div className="admin-tabs"><button className={tab === 'vendors' ? 'selected' : ''} onClick={() => setTab('vendors')}>البائعون ({vendors.length})</button><button className={tab === 'products' ? 'selected' : ''} onClick={() => setTab('products')}>الإعلانات ({products.length})</button><button className={tab === 'users' ? 'selected' : ''} onClick={() => setTab('users')}>المشتركون ({customers.length})</button></div><button className="admin-refresh" disabled={busy} onClick={() => { setBusy(true); refresh().then(() => setMessage('تم تحديث البيانات.')).catch(e => setMessage(e.message)).finally(() => setBusy(false)); }}>تحديث البيانات ↻</button></div>
      {tab === 'vendors' ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>المتجر</th><th>البريد</th><th>المنتجات</th><th>الحالة</th><th>الإجراء</th></tr></thead><tbody>{vendors.map(v => <tr key={v.id}><td><b>{v.name}</b><small>{new Date(v.createdAt).toLocaleDateString('ar-EG')}</small></td><td>{v.email}</td><td>{v._count.products}</td><td><span className={v.status === 'ACTIVE' ? 'admin-pill active' : 'admin-pill suspended'}>{v.status === 'ACTIVE' ? 'نشط' : 'موقوف'}</span></td><td><button className="admin-action" disabled={busy} onClick={() => changeVendor(v)}>{v.status === 'ACTIVE' ? 'إيقاف' : 'تفعيل'}</button></td></tr>)}</tbody></table>{vendors.length === 0 && <p className="admin-empty">لا يوجد بائعون حتى الآن.</p>}</div> : tab === 'products' ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>الإعلان</th><th>القسم</th><th>البائع</th><th>السعر</th><th>الحالة</th><th>الإجراء</th></tr></thead><tbody>{products.map(p => <tr key={p.id}><td><div className="admin-product">{p.images?.[0]?.url ? <img src={p.images[0].url} alt=""/> : <span>N</span>}<b>{p.name}</b></div></td><td>{p.category?.name || '—'}</td><td>{p.vendor?.name || 'منصة'}</td><td>{new Intl.NumberFormat('ar-EG').format(Number(p.price))} ج.م</td><td><span className={p.isPublished ? 'admin-pill active' : 'admin-pill suspended'}>{p.isPublished ? 'منشور' : 'مخفي'}</span></td><td><button className="admin-action" disabled={busy} onClick={() => changeProduct(p)}>{p.isPublished ? 'إخفاء' : 'نشر'}</button> <button className="admin-action admin-delete" disabled={busy} onClick={() => deleteProduct(p)}>حذف</button></td></tr>)}</tbody></table>{products.length === 0 && <p className="admin-empty">لا توجد إعلانات حتى الآن.</p>}</div> : <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>حساب المشترك</th><th>البريد الإلكتروني</th><th>رقم الهاتف</th><th>تاريخ التسجيل</th><th>الحالة</th></tr></thead><tbody>{customers.map(u => <tr key={u.id}><td><b>{u.name}</b></td><td>{u.email || '—'}</td><td>{u.phone || '—'}</td><td>{new Date(u.createdAt).toLocaleDateString('ar-EG')}</td><td><span className={u.isActive ? 'admin-pill active' : 'admin-pill suspended'}>{u.isActive ? 'نشط' : 'غير نشط'}</span></td></tr>)}</tbody></table>{customers.length === 0 && <p className="admin-empty">لا توجد حسابات مشترِكين مسجلة حتى الآن.</p>}</div>}
      {message && <p className="admin-message" role="status">{message}</p>}
      <p className="admin-security">بيانات الحسابات المعروضة لا تشمل كلمات المرور أو بيانات الدخول السرية. إدارة الطلبات والمدفوعات والعمولات ستضاف في مرحلة لاحقة.</p>
    </section>}
    <footer className="admin-footer">NOVARO © {new Date().getFullYear()} — CONTROL CENTER</footer>
  </main>;
}
