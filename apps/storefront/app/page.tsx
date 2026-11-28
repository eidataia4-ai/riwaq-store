const categories = ['غرف النوم', 'غرف المعيشة', 'السفرة', 'المطابخ', 'الأدوات المنزلية', 'الديكور'];

export default function HomePage() {
  return (
    <main>
      <header className="header">
        <a className="brand" href="/">رِواق</a>
        <nav><a href="#categories">الأقسام</a><a href="#about">عن رِواق</a><a href="#contact">تواصل معنا</a></nav>
        <a className="cart" href="#cart">السلة</a>
      </header>
      <section className="hero">
        <p className="eyebrow">أناقة تسكن تفاصيل بيتك</p>
        <h1>بيت أجمل، يبدأ من <span>رِواق</span></h1>
        <p className="intro">اختيارات أنيقة من الأثاث والأدوات المنزلية، تجمع بين الجودة والراحة والتفاصيل الجميلة.</p>
        <a className="primary" href="#categories">اكتشف المنتجات</a>
      </section>
      <section id="categories" className="section">
        <p className="eyebrow">تسوّق حسب احتياجك</p>
        <h2>أقسام رِواق</h2>
        <div className="categories">{categories.map((item) => <article className="category" key={item}>{item}<span>اكتشف القسم ←</span></article>)}</div>
      </section>
      <section id="about" className="about"><h2>تفاصيل تصنع فرقًا</h2><p>نعمل على تجهيز تجربة تسوق منزلية سهلة وواضحة، من اختيار المنتج حتى وصوله إلى باب بيتك.</p></section>
      <footer id="contact">رِواق © {new Date().getFullYear()} — بيتك يبدأ من هنا.</footer>
    </main>
  );
}
