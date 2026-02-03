import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { products as defaultProducts } from '../data/products';
import { ShoppingBag, Filter } from 'lucide-react';
const categories = [
  "الكل",
  "منتجات زيادة الوزن",
  "منتجات الشعر",
  "منتجات العناية بالبشرة",
  "منتجات انقاص الوزن"
];
const Home = () => {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const savedProducts = localStorage.getItem('adminProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(defaultProducts);
    }
  }, []);
  const filteredProducts = activeCategory === "الكل" 
    ? products 
    : products.filter(product => product.category === activeCategory);
  return (
    <>
      {/* Hero Section */}
      {/* Hero Section */}
      <header style={{ 
        background: `linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.95)), url('/logo.jpg')`,
        backgroundSize: '300px auto',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        minHeight: '50vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative', 
        overflow: 'hidden',
        textAlign: 'center',
        borderBottom: '1px solid var(--border)'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <span style={{ 
            display: 'inline-block', 
            padding: '0.3rem 0.8rem', 
            background: 'rgba(219, 39, 119, 0.1)', 
            color: '#db2777', 
            borderRadius: '2rem', 
            fontSize: '0.8rem',
            fontWeight: 700,
            marginBottom: '0.8rem',
            border: '1px solid rgba(219, 39, 119, 0.2)'
          }}>
            تألقي بجمال طبيعي <span className="numerals">2026</span>
          </span>
          <h1 className="hero-title" style={{ background: 'linear-gradient(to right, #db2777, #9d174d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
            اكتشف منتجاتنا المميزة<br />لأسلوب حياة عصري
          </h1>
          <p style={{ 
            fontSize: '1rem', 
            color: 'var(--text-main)', 
            marginBottom: '1.5rem',
            maxWidth: '500px',
            margin: '0 auto 1.5rem',
            fontWeight: 500
          }}>
            نقدم لك أفضل المنتجات بجودة عالية وأسعار منافسة. تسوق الآن واستمتع بتجربة فريدة.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem' }}>
            <a href="#products" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem', background: 'linear-gradient(135deg, #db2777 0%, #be185d 100%)', boxShadow: '0 4px 15px rgba(219, 39, 119, 0.3)' }}>
              <ShoppingBag size={18} />
              تسوق الآن
            </a>
          </div>
        </div>
        
        {/* Decorative Floating Logo elements instead of generic circles */}
        <div style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: '150px',
          height: '150px',
          backgroundImage: "url('/logo.jpg')",
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          opacity: '0.1',
          filter: 'blur(10px)',
          borderRadius: '50%'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: '100px',
          height: '100px',
          backgroundImage: "url('/logo.jpg')",
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          opacity: '0.08',
          filter: 'blur(8px)',
          borderRadius: '50%'
        }}></div>
      </header>
      {/* Products Section */}
      <section id="products" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>منتجاتنا المختارة</h2>
            <div style={{ width: '80px', height: '4px', background: 'var(--primary)', margin: '0 auto 3rem', borderRadius: '2px' }}></div>
            {/* Category Filters */}
            <div className="categories-scroll" style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: '1rem', 
              flexWrap: 'wrap',
              marginBottom: '2rem'
            }}>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="grid-products fade-in">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                <p>لا توجد منتجات في هذا القسم حالياً</p>
              </div>
            )}
          </div>
        </div>
      </section>
      <style>{`
        .categories-scroll {
          /* Allow horizontal scroll on mobile */
          -webkit-overflow-scrolling: touch;
        }
        .category-btn {
          padding: 0.75rem 1.5rem;
          border-radius: 2rem;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text-secondary);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          white-space: nowrap;
        }
        .category-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
          transform: translateY(-3px) scale(1.1);
          box-shadow: 0 5px 15px rgba(219, 39, 119, 0.1);
        }
        .category-btn:active {
          transform: scale(0.95);
        }
        .category-btn.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
          box-shadow: 0 4px 12px rgba(219, 39, 119, 0.3);
        }
        .hero-title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.8rem;
          background: linear-gradient(to right, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          line-height: 1.2;
        }
        @media (max-width: 768px) {
          .categories-scroll {
            justify-content: flex-start;
            overflow-x: auto;
            padding-bottom: 1rem;
          }
          .hero-title {
            font-size: 2rem;
          }
        }
        @media (max-width: 480px) {
          .hero-title {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </>
  );
};
export default Home;
