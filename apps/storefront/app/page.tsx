'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'https://novaro-api-production.up.railway.app/api';
type Category = { id: string; name: string; slug: string };
type Product = { id: string; name: string; description?: string | null; price: number | string; category?: Category; images?: { url: string }[]; vendor?: { name: string } | null };
const money = (value: number | string) => new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP', maximumFractionDigits: 2 }).format(Number(value));

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [sellerOpen, setSellerOpen] = useState(false);
  const [sellerName, setSellerName] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [vendorKey, setVendorKey] = useState('');
  const [newKey, setNewKey] = useState('');
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productImage, setProductImage] = useState('');
  const [sellerMessage, setSellerMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function loadMarket() {
    setLoading(true); setLoadError('');
    try {
      const [categoryResponse, productResponse] = await Promise.all([
        fetch(API + '/categories', { cache: 'no-store' }),
        fetch(API + '/products', { cache: 'no-store' }),
      ]);
      if (!categoryResponse.ok || !productResponse.ok) throw new Error('تعذر تحميل بيانات السوق.');
      const [categoryData, productData] = await Promise.all([categoryResponse.json(), productResponse.json()]);
      setCategories(Array.isArray(categoryData) ? categoryData : []);
      setProducts(Array.isArray(productData) ? productData : []);
      if (!productCategory && Array.isArray(categoryData) && categoryData[0]) setProductCategory(categoryData[0].id);
    } catch (error) { setLoadError(error instanceof Error ? error.message : 'حدث خطأ أثناء الاتصال بالسوق.'); }
    finally { setLoading(false); }
  }
  useEffect(() => { void loadMarket(); }, []);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category?.id === activeCategory;
    const query = search.trim().toLocaleLowerCase();
    const matchesSearch = !query || product.name.toLocaleLowerCase().includes(query) || (product.description || '').toLocaleLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }), [products, activeCategory, search]);

  async function registerSeller(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setSellerMessage('');
    try {
      const response = await fetch(API + '/vendors/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: sellerName, email: sellerEmail, phone: sellerPhone }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'تعذر إنشاء حساب البائع.');
      setNewKey(data.apiKey); setVendorKey(data.apiKey);
      setSellerMessage('تم إنشاء متجرك. انسخ مفتاح البائع واحفظه؛ لن يظهر مرة أخرى.');
    } catch (error) { setSellerMessage(error instanceof Error ? error.message : 'حدث خطأ.'); }
    finally { setBusy(false); }
  }

  async function addProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setSellerMessage('');
    try {
      const response = await fetch(API + '/vendors/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-vendor-key': vendorKey.trim() },
        body: JSON.stringify({ name: productName, price: Number(productPrice), categoryId: productCategory, description: productDescription, images: productImage.trim() ? [productImage.trim()] : [] }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'تعذر إضافة المنتج.');
      setSellerMessage('تم نشر المنتج في السوق بنجاح.');
      setProductName(''); setProductPrice(''); setProductDescription(''); setProductImage('');
      await loadMarket();
    } catch (error) { setSellerMessage(error instanceof Error ? error.message : 'حدث خطأ.'); }
    finally { setBusy(false); }
  }

  return (
    <main dir="rtl">
      <div className="announcement">NOVARO — سوق واحد، آلاف الاختيارات</div>
      <header className="header">
        <a className="brand" href="#home" aria-label="NOVARO الرئيسية"><span className="brand-mark">N</span><span>NOVARO</span></a>
        <nav className="main-nav"><a href="#home">الرئيسية</a><a href="#categories">الأقسام</a><a href="#products">المنتجات</a><a href="#sellers">للبائعين</a></nav>
        <div className="header-actions"><a className="icon-button" href="#products">تصفح المنتجات</a><button className="icon-button" onClick={() => setSellerOpen(!sellerOpen)}>ابدأ البيع</button></div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">مرحبًا بك في NOVARO</p>
          <h1>كل ما تحتاجه،<br /><span>في مكان واحد.</span></h1>
          <p className="hero-description">سوق إلكتروني يجمع متاجر وبائعين مستقلين في مكان واحد. اكتشف المنتجات، وقارن الاختيارات، وتسوق من البائع المناسب.</p>
          <div className="hero-actions"><a className="button button-gold" href="#products">اكتشف المنتجات <span>←</span></a><button className="text-link" onClick={() => { setSellerOpen(true); document.getElementById('sellers')?.scrollIntoView({ behavior: 'smooth' }); }}>ابدأ البيع على نوفارو</button></div>
          <div className="hero-note"><span className="note-line" /> منتجات من بائعين ومتاجر متعددة.</div>
        </div>
        <div className="hero-visual"><div className="marketplace-visual"><span className="marketplace-orbit orbit-one" /><span className="marketplace-orbit orbit-two" /><div className="marketplace-core"><b>N</b><span>NOVARO</span><small>ONE MARKETPLACE</small></div><div className="marketplace-chip chip-one">إلكترونيات</div><div className="marketplace-chip chip-two">أزياء</div><div className="marketplace-chip chip-three">المنزل</div><div className="marketplace-chip chip-four">رياضة</div></div><div className="hero-stamp"><span>NOVARO</span><small>YOUR WORLD. ONE MARKETPLACE.</small></div></div>
      </section>

      <section className="trust-strip"><div><span className="trust-icon">▦</span><p><b>متاجر متعددة</b><small>بائعون مستقلون في منصة واحدة</small></p></div><div><span className="trust-icon">⌕</span><p><b>اختيارات متنوعة</b><small>فئات ومنتجات من مجالات مختلفة</small></p></div><div><span className="trust-icon">♧</span><p><b>النشر المباشر</b><small>منتجات البائع تظهر فور إضافتها</small></p></div></section>

      <section className="section categories-section" id="categories">
        <div className="section-heading"><div><p className="eyebrow">تسوق بطريقتك</p><h2>اكتشف <em>الأقسام</em></h2></div><p>من المنتجات اليومية إلى أحدث الاختيارات.</p></div>
        <div className="filter-row marketplace-categories"><button className={activeCategory === 'all' ? 'filter active' : 'filter'} onClick={() => setActiveCategory('all')}>كل الأقسام</button>{categories.map((category) => <button key={category.id} className={activeCategory === category.id ? 'filter active' : 'filter'} onClick={() => setActiveCategory(category.id)}>{category.name}</button>)}</div>
      </section>

      <section className="section products-section" id="products">
        <div className="section-heading products-heading"><div><p className="eyebrow">سوق نوفارو</p><h2>أحدث <em>المنتجات</em></h2></div><label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ابحث عن منتج..." aria-label="ابحث عن منتج" /></label></div>
        {loading ? <div className="marketplace-empty"><h3>جارٍ تحميل المنتجات...</h3></div> : loadError ? <div className="marketplace-empty"><h3>تعذر الاتصال بالسوق</h3><p>{loadError}</p><button className="button button-dark" onClick={() => void loadMarket()}>إعادة المحاولة</button></div> : visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id}><div className="product-image">{product.images?.[0]?.url ? <img src={product.images[0].url} alt={product.name} /> : <div className="product-placeholder">NOVARO</div>}<span className="product-tag">{product.category?.name || 'منتج'}</span></div><div className="product-info"><p className="product-category">{product.vendor?.name || 'متجر نوفارو'}</p><h3>{product.name}</h3><div className="product-price"><b>{money(product.price)}</b></div></div></article>)}</div> : <div className="marketplace-empty"><div className="empty-market-icon">▤</div><h3>{products.length ? 'لا توجد نتائج مطابقة' : 'السوق جاهز لاستقبال المنتجات'}</h3><p>{products.length ? 'جرّب البحث بكلمات أخرى أو اختر قسمًا مختلفًا.' : 'كن أول من يعرض منتجاته على نوفارو، أو ارجع لاحقًا لمشاهدة منتجات البائعين.'}</p><button className="button button-dark" onClick={() => { setSellerOpen(true); document.getElementById('sellers')?.scrollIntoView({ behavior: 'smooth' }); }}>أضف أول منتج</button></div>}
      </section>

      <section className="about-banner" id="sellers"><div className="about-copy"><p className="eyebrow">لأصحاب المتاجر والتجار</p><h2>اعرض منتجاتك،<br /><em>وابدأ تجارتك.</em></h2><p>أنشئ متجرك وابدأ إضافة منتجاتك. المنتجات المقبولة تُنشر مباشرة في السوق دون انتظار موافقة يدوية.</p><button className="button button-dark" onClick={() => setSellerOpen(!sellerOpen)}>{sellerOpen ? 'إغلاق مركز البائع' : 'افتح مركز البائع'} <span>←</span></button></div><div className="about-image marketplace-seller-art"><div className="seller-art-card"><span>SELLER CENTER</span><b>متجرك في مكان واحد</b><small>منتجاتك • طلباتك • مبيعاتك</small></div></div></section>

      {sellerOpen && <section className="section seller-panel"><div className="section-heading"><div><p className="eyebrow">NOVARO SELLER CENTER</p><h2>مركز <em>البائع</em></h2></div><p>أنشئ حسابك ثم أضف منتجاتك مباشرة.</p></div>
        <div className="seller-forms"><form className="seller-form" onSubmit={registerSeller}><h3>1. إنشاء متجر جديد</h3><label>اسم المتجر<input required minLength={2} maxLength={100} value={sellerName} onChange={(e) => setSellerName(e.target.value)} placeholder="اسم متجرك" /></label><label>البريد الإلكتروني<input required type="email" value={sellerEmail} onChange={(e) => setSellerEmail(e.target.value)} placeholder="name@example.com" /></label><label>رقم الهاتف (اختياري)<input value={sellerPhone} onChange={(e) => setSellerPhone(e.target.value)} placeholder="رقم الهاتف" /></label><button className="button button-dark" disabled={busy}>إنشاء المتجر</button></form>
        <form className="seller-form" onSubmit={addProduct}><h3>2. إضافة منتج</h3><label>مفتاح البائع<input required value={vendorKey} onChange={(e) => setVendorKey(e.target.value)} placeholder="ألصق مفتاح البائع هنا" /></label><label>اسم المنتج<input required minLength={2} value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="اسم المنتج" /></label><label>السعر بالجنيه المصري<input required type="number" min="0.01" step="0.01" value={productPrice} onChange={(e) => setProductPrice(e.target.value)} placeholder="السعر" /></label><label>القسم<select required value={productCategory} onChange={(e) => setProductCategory(e.target.value)}><option value="">اختر القسم</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label><label>وصف المنتج<textarea rows={3} value={productDescription} onChange={(e) => setProductDescription(e.target.value)} placeholder="تفاصيل المنتج" /></label><label>رابط صورة HTTPS (اختياري)<input type="url" value={productImage} onChange={(e) => setProductImage(e.target.value)} placeholder="https://..." /></label><button className="button button-dark" disabled={busy || !vendorKey.trim() || !categories.length}>نشر المنتج الآن</button></form></div>
        {newKey && <div className="seller-key"><b>مفتاح متجرك — احفظه الآن ولن يظهر مرة أخرى:</b><code>{newKey}</code><button className="button button-dark" type="button" onClick={() => void navigator.clipboard?.writeText(newKey)}>نسخ المفتاح</button></div>}
        {sellerMessage && <p className="seller-status" role="status">{sellerMessage}</p>}
        <p className="seller-warning">تنبيه: التسجيل الحالي نموذج أولي بمفتاح API، وليس نظام دخول آمنًا كاملًا. لا تشارك مفتاح البائع مع أي شخص.</p>
      </section>}

      <footer className="footer"><div className="footer-main"><div><a className="brand footer-brand" href="#home"><span className="brand-mark">N</span><span>NOVARO</span></a><p>YOUR WORLD. ONE MARKETPLACE.</p></div><div className="footer-links"><a href="#categories">الأقسام</a><a href="#sellers">للبائعين</a><a href="#home">الرئيسية</a></div><div className="footer-contact"><b>منصة متعددة البائعين</b><span>سوق عام للمنتجات والمتاجر المستقلة.</span></div></div><div className="footer-bottom"><span>NOVARO © {new Date().getFullYear()}</span><span>YOUR WORLD. ONE MARKETPLACE.</span></div></footer>
    </main>
  );
}
