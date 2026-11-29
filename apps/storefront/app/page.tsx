'use client';

import { useMemo, useState } from 'react';

const categories = ['الكل', 'إلكترونيات', 'موبايلات', 'ملابس وأزياء', 'أحذية وحقائب', 'المنزل والمطبخ', 'جمال وعناية', 'رياضة', 'ألعاب', 'كتب ومستلزمات'];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [search, setSearch] = useState('');
  const [sellerInfoOpen, setSellerInfoOpen] = useState(false);

  const visibleCategories = useMemo(() => categories.filter((item) =>
    item === 'الكل' || item.includes(search.trim())
  ), [search]);

  return (
    <main dir="rtl">
      <div className="announcement">NOVARO — سوق واحد، آلاف الاختيارات</div>
      <header className="header">
        <a className="brand" href="#home" aria-label="NOVARO الرئيسية"><span className="brand-mark">N</span><span>NOVARO</span></a>
        <nav className="main-nav" aria-label="القائمة الرئيسية">
          <a href="#home">الرئيسية</a><a href="#categories">الأقسام</a><a href="#sellers">بع على نوفارو</a>
        </nav>
        <div className="header-actions">
          <a className="icon-button" href="#categories">تصفح المنتجات</a>
          <a className="icon-button" href="#sellers">حساب البائع</a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">مرحبًا بك في NOVARO</p>
          <h1>كل ما تحتاجه،<br /><span>في مكان واحد.</span></h1>
          <p className="hero-description">سوق إلكتروني يجمع متاجر وبائعين مستقلين في مكان واحد. اكتشف منتجات متنوعة، وقارن الاختيارات، وتسوق من البائع المناسب.</p>
          <div className="hero-actions"><a className="button button-gold" href="#categories">اكتشف الأقسام <span>←</span></a><a className="text-link" href="#sellers">ابدأ البيع على نوفارو</a></div>
          <div className="hero-note"><span className="note-line" /> منصة مفتوحة لفئات ومنتجات متعددة.</div>
        </div>
        <div className="hero-visual">
          <div className="marketplace-visual">
            <span className="marketplace-orbit orbit-one" /><span className="marketplace-orbit orbit-two" />
            <div className="marketplace-core"><b>N</b><span>NOVARO</span><small>ONE MARKETPLACE</small></div>
            <div className="marketplace-chip chip-one">إلكترونيات</div><div className="marketplace-chip chip-two">أزياء</div><div className="marketplace-chip chip-three">المنزل</div><div className="marketplace-chip chip-four">رياضة</div>
          </div>
          <div className="hero-stamp"><span>NOVARO</span><small>YOUR WORLD. ONE MARKETPLACE.</small></div>
        </div>
      </section>

      <section className="trust-strip" aria-label="مميزات المنصة">
        <div><span className="trust-icon">▦</span><p><b>متاجر متعددة</b><small>بائعون مستقلون في منصة واحدة</small></p></div>
        <div><span className="trust-icon">⌕</span><p><b>اختيارات متنوعة</b><small>فئات ومنتجات من مجالات مختلفة</small></p></div>
        <div><span className="trust-icon">♧</span><p><b>فرصة لكل بائع</b><small>مساحة لعرض المنتجات والوصول للعملاء</small></p></div>
      </section>

      <section className="section categories-section" id="categories">
        <div className="section-heading"><div><p className="eyebrow">تسوق بطريقتك</p><h2>اكتشف <em>الأقسام</em></h2></div><p>من المنتجات اليومية إلى أحدث الاختيارات.</p></div>
        <div className="filter-toolbar">
          <label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ابحث عن قسم..." aria-label="ابحث عن قسم" /></label>
        </div>
        <div className="filter-row marketplace-categories">
          {visibleCategories.map((category) => <button key={category} className={activeCategory === category ? 'filter active' : 'filter'} onClick={() => setActiveCategory(category)}>{category}</button>)}
        </div>
        <div className="marketplace-empty">
          <div className="empty-market-icon">▤</div>
          <h3>{activeCategory === 'الكل' ? 'السوق يستعد لاستقبال أول المنتجات' : 'لا توجد منتجات معروضة في هذا القسم بعد'}</h3>
          <p>سيتم عرض المنتجات التي يضيفها البائعون هنا بعد تفعيل حسابات البائعين وربط نظام المنتجات.</p>
        </div>
      </section>

      <section className="about-banner" id="sellers">
        <div className="about-copy">
          <p className="eyebrow">لأصحاب المتاجر والتجار</p>
          <h2>اعرض منتجاتك،<br /><em>وابدأ تجارتك.</em></h2>
          <p>نوفارو منصة تستهدف جمع بائعين مستقلين ومتاجر متنوعة. سيتمكن كل بائع من إدارة منتجاته وطلباته من لوحة خاصة بعد استكمال نظام التسجيل ومراجعة الحسابات.</p>
          <button className="button button-dark" onClick={() => setSellerInfoOpen((value) => !value)}>{sellerInfoOpen ? 'إخفاء التفاصيل' : 'معلومات البيع على نوفارو'} <span>←</span></button>
          {sellerInfoOpen && <p className="seller-status">تسجيل البائعين ولوحة التحكم قيد التجهيز. لم يتم فتح استقبال حسابات أو طلبات بيع حقيقية بعد.</p>}
        </div>
        <div className="about-image marketplace-seller-art"><div className="seller-art-card"><span>SELLER CENTER</span><b>متجرك في مكان واحد</b><small>منتجاتك • طلباتك • مبيعاتك</small></div></div>
      </section>

      <footer className="footer" id="contact"><div className="footer-main"><div><a className="brand footer-brand" href="#home"><span className="brand-mark">N</span><span>NOVARO</span></a><p>YOUR WORLD. ONE MARKETPLACE.</p></div><div className="footer-links"><a href="#categories">الأقسام</a><a href="#sellers">للبائعين</a><a href="#home">الرئيسية</a></div><div className="footer-contact"><b>منصة متعددة البائعين</b><span>سوق عام للمنتجات والمتاجر المستقلة.</span></div></div><div className="footer-bottom"><span>NOVARO © {new Date().getFullYear()}</span><span>YOUR WORLD. ONE MARKETPLACE.</span></div></footer>
    </main>
  );
}
