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

  // تحميل المنتجات من localStorage أو استخدام المنتجات الافتراضية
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
      <header style={{ 
        background: 'linear-gradient(135deg, #f0fdf4 0%, #e0e7ff 100%)', 
        padding: '5rem 0', 
        position: 'relative', 
        overflow: 'hidden',
        textAlign: 'center'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <span style={{ 
            display: 'inline-block', 
            padding: '0.5rem 1rem', 
            background: 'rgba(99, 102, 241, 0.1)', 
            color: 'var(--primary)', 
            borderRadius: '2rem', 
            fontWeight: 700,
            marginBottom: '1.5rem',
            border: '1px solid rgba(99, 102, 241, 0.2)'
          }}>
            تشكيلة جديدة <span className="numerals">2026</span>
          </span>
          <h1 className="hero-title">
            اكتشف منتجاتنا المميزة<br />لأسلوب حياة عصري
          </h1>
          <p style={{ 
            fontSize: '1.25rem', 
            color: 'var(--text-secondary)', 
            marginBottom: '2.5rem',
            maxWidth: '600px',
            margin: '0 auto 2.5rem' 
          }}>
            نقدم لك أفضل المنتجات بجودة عالية وأسعار منافسة. تسوق الآن واستمتع بتجربة فريدة.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <a href="#products" className="btn btn-primary">
              <ShoppingBag size={20} />
              تسوق الآن
            </a>
          </div>
        </div>

        {/* Decorative Circles */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '400px',
          height: '400px',
          background: 'var(--primary)',
          opacity: '0.05',
          borderRadius: '50%',
          filter: 'blur(50px)'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: '300px',
          height: '300px',
          background: 'var(--secondary)',
          opacity: '0.05',
          borderRadius: '50%',
          filter: 'blur(40px)'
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
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .category-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .category-btn.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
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
            font-size: 2.5rem;
          }
        }
        
        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </>
  );
};

export default Home;
