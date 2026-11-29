'use client';

import { useMemo, useState } from 'react';

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  tag?: string;
};

const categories = ['الكل', 'غرف المعيشة', 'غرف النوم', 'السفرة', 'الإضاءة', 'ديكور'];

const products: Product[] = [
  { id: 1, name: 'كنبة مودرن بثلاثة مقاعد', category: 'غرف المعيشة', price: 18500, oldPrice: 21000, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85', tag: 'الأكثر طلبًا' },
  { id: 2, name: 'كرسي استرخاء بتصميم هادئ', category: 'غرف المعيشة', price: 6900, image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'سرير بتصميم طبيعي', category: 'غرف النوم', price: 22000, image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'طاولة سفرة بتفاصيل خشبية', category: 'السفرة', price: 12400, image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=900&q=85', tag: 'اختيار نوفارو' },
  { id: 5, name: 'مصباح جانبي أنيق', category: 'الإضاءة', price: 1850, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'قطعة ديكور بطابع طبيعي', category: 'ديكور', price: 950, image: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85' },
];

const money = (value: number) => new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 0 }).format(value) + ' ج.م';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [sortOrder, setSortOrder] = useState('featured');

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory = activeCategory === 'الكل' || product.category === activeCategory;
      const matchesSearch = product.name.includes(search.trim());
      const matchesFavorite = !showFavorites || favorites.includes(product.id);
      return matchesCategory && matchesSearch && matchesFavorite;
    });
    return [...filtered].sort((a, b) => {
      if (sortOrder === 'price-asc') return a.price - b.price;
      if (sortOrder === 'price-desc') return b.price - a.price;
      if (sortOrder === 'name') return a.name.localeCompare(b.name, 'ar');
      return a.id - b.id;
    });
  }, [activeCategory, search, showFavorites, favorites, sortOrder]);

  function toggleFavorite(id: number) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  const cartItems = products.filter((product) => cart[product.id]);
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const cartTotal = cartItems.reduce((sum, product) => sum + product.price * cart[product.id], 0);

  function addToCart(id: number) {
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
    setCartOpen(true);
  }

  return (
    <main>
      <div className="announcement">اختيارات بتفاصيل أجمل… لأن بيتك يستحق الأفضل</div>
      <header className="header">
        <a className="brand" href="#home" aria-label="نوفارو - الرئيسية"><span className="brand-mark">ر</span><span>نوفارو</span></a>
        <nav className="main-nav" aria-label="القائمة الرئيسية">
          <a href="#home">الرئيسية</a><a href="#categories">الأقسام</a><a href="#products">منتجاتنا</a><a href="#about">عن نوفارو</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="عرض المفضلة" onClick={() => { setShowFavorites((value) => !value); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}>المفضلة <span className="cart-count">{favorites.length}</span></button>
          <button className="icon-button" aria-label="فتح السلة" onClick={() => setCartOpen(true)}>السلة <span className="cart-count">{cartCount}</span></button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">أناقة تسكن تفاصيل بيتك</p>
          <h1>مساحتك تحكي<br /><span>ذوقك.</span></h1>
          <p className="hero-description">أثاث وقطع منزلية مختارة بعناية، تجمع بين جمال التصميم وراحة الاستخدام لتصنع بيتًا يشبهك.</p>
          <div className="hero-actions"><a className="button button-gold" href="#products">اكتشف التشكيلة <span>←</span></a><a className="text-link" href="#about">حكاية نوفارو</a></div>
          <div className="hero-note"><span className="note-line" /> تفاصيل بسيطة، فرق كبير.</div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=90" alt="غرفة معيشة أنيقة بألوان طبيعية" />
          <div className="hero-stamp"><span>NOVARO</span><small>HOME COLLECTION</small></div>
        </div>
      </section>

      <section className="trust-strip" aria-label="مميزات نوفارو">
        <div><span className="trust-icon">✦</span><p><b>اختيارات بعناية</b><small>تصميم وجودة يليقان ببيتك</small></p></div>
        <div><span className="trust-icon">⌂</span><p><b>توصيل حتى باب البيت</b><small>خدمة توصيل خاصة بالمتجر</small></p></div>
        <div><span className="trust-icon">♡</span><p><b>تجربة تسوق مريحة</b><small>من الاختيار وحتى الاستلام</small></p></div>
      </section>

      <section className="section categories-section" id="categories">
        <div className="section-heading"><div><p className="eyebrow">اكتشف مساحتك</p><h2>تسوّق حسب <em>المكان</em></h2></div><p>لكل ركن حكاية، ولكل مساحة اختيارها.</p></div>
        <div className="category-grid">
          {[
            { name: 'غرف المعيشة', sub: 'دفء يجمع العائلة', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85' },
            { name: 'غرف النوم', sub: 'راحة تبدأ من هنا', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85' },
            { name: 'السفرة', sub: 'لحظات حول مائدة واحدة', image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=900&q=85' },
          ].map((category) => <a className="category-tile" href="#products" key={category.name} onClick={() => setActiveCategory(category.name)}><img src={category.image} alt="" /><span className="category-shade" /><span className="category-text"><b>{category.name}</b><small>{category.sub}</small></span><span className="category-arrow">↖</span></a>)}
        </div>
      </section>

      <section className="section products-section" id="products">
        <div className="section-heading products-heading"><div><p className="eyebrow">مختارة لك</p><h2>قطع تضيف <em>روحًا</em></h2></div><label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ابحث عن قطعة..." aria-label="ابحث عن منتج" /></label></div>
        <div className="filter-toolbar"><div className="filter-row">{categories.map((category) => <button key={category} className={activeCategory === category ? 'filter active' : 'filter'} onClick={() => { setActiveCategory(category); setShowFavorites(false); }}>{category}</button>)}<button className={showFavorites ? 'filter active' : 'filter'} onClick={() => setShowFavorites((value) => !value)}>♡ المفضلة ({favorites.length})</button></div><label className="sort-control">ترتيب حسب <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}><option value="featured">المقترحة</option><option value="price-asc">السعر: الأقل أولًا</option><option value="price-desc">السعر: الأعلى أولًا</option><option value="name">الاسم</option></select></label></div>
        <div className="product-grid">
          {visibleProducts.map((product) => <article className="product-card" key={product.id}>
            <div className="product-image"><img src={product.image} alt={product.name} loading="lazy" />{product.tag && <span className="product-tag">{product.tag}</span>}<button className={favorites.includes(product.id) ? "favorite-button selected" : "favorite-button"} onClick={() => toggleFavorite(product.id)} aria-label={favorites.includes(product.id) ? "إزالة من المفضلة" : "إضافة إلى المفضلة"} aria-pressed={favorites.includes(product.id)}>♡</button><button className="quick-add" onClick={() => addToCart(product.id)} aria-label={'أضف ' + product.name + ' إلى السلة'}>+</button></div>
            <div className="product-info"><p className="product-category">{product.category}</p><h3>{product.name}</h3><div className="product-price"><b>{money(product.price)}</b>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div></div>
          </article>)}
        </div>
        {visibleProducts.length === 0 && <p className="empty-state">{showFavorites ? "لم تضف منتجات إلى المفضلة بعد." : "لا توجد منتجات مطابقة لبحثك حاليًا."}</p>}
        <p className="demo-note">ملاحظة: المنتجات والأسعار المعروضة تجريبية لتوضيح التصميم، وسيتم استبدالها ببيانات المتجر الفعلية عند ربط لوحة الإدارة.</p>
      </section>

      <section className="about-banner" id="about"><div className="about-image"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85" alt="تفاصيل ديكور منزلي هادئة" loading="lazy" /></div><div className="about-copy"><p className="eyebrow">حكاية نوفارو</p><h2>البيت ليس مكانًا فقط،<br /><em>بل إحساس.</em></h2><p>نؤمن أن التفاصيل الصغيرة تصنع الفرق. لذلك نعمل على تقديم اختيارات منزلية تجمع بين العملية والجمال، لتكون كل زاوية أقرب إلى ذوقك وحياتك.</p><a className="button button-dark" href="#contact">تواصل معنا <span>←</span></a></div></section>

      <footer className="footer" id="contact"><div className="footer-main"><div><a className="brand footer-brand" href="#home"><span className="brand-mark">ر</span><span>نوفارو</span></a><p>بيتك يبدأ من هنا.</p></div><div className="footer-links"><a href="#categories">الأقسام</a><a href="#products">المنتجات</a><a href="#about">عن نوفارو</a></div><div className="footer-contact"><b>يسعدنا تواصلك</b><span>أضف رقم الهاتف ووسائل التواصل الرسمية من لوحة الإدارة بعد تجهيزها.</span></div></div><div className="footer-bottom"><span>نوفارو © {new Date().getFullYear()}</span><span>صُمم بعناية لبيتك.</span></div></footer>

      {cartOpen && <div className="cart-backdrop" role="presentation" onClick={() => setCartOpen(false)}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="سلة المشتريات" onClick={(event) => event.stopPropagation()}><div className="cart-title"><h2>سلة مشترياتك</h2><button onClick={() => setCartOpen(false)} aria-label="إغلاق">×</button></div>{cartItems.length === 0 ? <p className="empty-state">السلة فارغة حاليًا. اكتشف منتجات نوفارو وأضف ما يعجبك.</p> : <>{cartItems.map((product) => <div className="cart-item" key={product.id}><img src={product.image} alt="" /><div><b>{product.name}</b><small>{money(product.price)}</small><div className="quantity"><button onClick={() => setCart((current) => ({ ...current, [product.id]: Math.max(0, current[product.id] - 1) }))}>−</button><span>{cart[product.id]}</span><button onClick={() => addToCart(product.id)}>+</button></div></div></div>)}<div className="cart-total"><span>الإجمالي التقريبي</span><b>{money(cartTotal)}</b></div><p className="demo-note">إتمام الطلب والدفع غير متاحين بعد، وسيتم تفعيلهما بعد ربط نظام الطلبات.</p></>}</aside></div>}
    </main>
  );
}
