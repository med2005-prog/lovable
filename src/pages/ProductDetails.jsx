import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products as defaultProducts } from '../data/products';
import { ArrowRight, ShoppingCart, Star, Check } from 'lucide-react';
import { getPromoTimeRemainingDetailed } from '../utils/timeUtils';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [timeRemaining, setTimeRemaining] = useState(null);
  
  // تحميل المنتجات من localStorage
  useEffect(() => {
    const savedProducts = localStorage.getItem('adminProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(defaultProducts);
    }
  }, []);

  const product = products.find(p => p.id === parseInt(id));

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Update countdown for promo
  useEffect(() => {
    if (product?.hasPromo && product?.promoEndDate && new Date(product.promoEndDate) > new Date()) {
      const updateTime = () => {
        const remaining = getPromoTimeRemainingDetailed(product.promoEndDate);
        setTimeRemaining(remaining);
      };
      
      updateTime(); // Initial update
      const interval = setInterval(updateTime, 60000); // Update every minute
      
      return () => clearInterval(interval);
    }
  }, [product]);

  if (!product) {
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <h2>المنتج غير موجود</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>العودة للرئيسية</Link>
      </div>
    );
  }

  return (
    <>
      
      <div className="container" style={{ padding: '4rem 1.5rem' }}>
        <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', background: 'none', color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: 600 }}>
          <ArrowRight size={20} />
          <span>العودة للمنتجات</span>
        </button>

        <div className="product-layout fade-in">
          {/* Image Section */}
          <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ width: '100%', height: '100%', objectFit: 'contain', maxHeight: '500px', background: '#f8fafc' }}
            />
          </div>

          {/* Details Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ background: '#dcfce7', color: '#166534', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem', fontWeight: 700 }}>متوفر في المخزون</span>
                {product.hasPromo && product.promoEndDate && new Date(product.promoEndDate) > new Date() && (
                  <span style={{ 
                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', 
                    color: 'white', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '1rem', 
                    fontSize: '0.875rem', 
                    fontWeight: 700 
                  }}>
                    🔥 عرض خاص -{Math.round(((product.price - product.promoPrice) / product.price) * 100)}%
                  </span>
                )}
                <div style={{ display: 'flex', color: '#f59e0b' }}>
                  <Star size={16} fill="#f59e0b" />
                  <Star size={16} fill="#f59e0b" />
                  <Star size={16} fill="#f59e0b" />
                  <Star size={16} fill="#f59e0b" />
                  <Star size={16} fill="#f59e0b" />
                </div>
              </div>
              <h1 className="product-title">{product.name}</h1>
            </div>

            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {product.fullDescription}
            </p>

            <div style={{ padding: '2rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
              {/* Price Display with Promo */}
              {product.hasPromo && product.promoPrice && product.promoEndDate && new Date(product.promoEndDate) > new Date() ? (
                <div style={{ marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>السعر:</span>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ef4444' }}>
                          <span className="numerals">{product.promoPrice}</span> <span style={{ fontSize: '1.25rem' }}>MAD</span>
                        </span>
                        <span style={{ 
                          fontSize: '1.5rem', 
                          color: 'var(--text-secondary)', 
                          textDecoration: 'line-through',
                          fontWeight: 600
                        }}>
                          <span className="numerals">{product.price}</span>
                        </span>
                      </div>
                      {timeRemaining && !timeRemaining.expired && (
                        <p style={{
                          fontSize: '0.875rem',
                          color: timeRemaining.urgent ? '#dc2626' : '#92400e',
                          background: timeRemaining.urgent ? 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)' : '#fef3c7',
                          padding: '0.5rem 1rem',
                          borderRadius: '0.5rem',
                          display: 'inline-block',
                          fontWeight: timeRemaining.urgent ? 700 : 600,
                          border: timeRemaining.urgent ? '2px solid #dc2626' : 'none',
                          animation: timeRemaining.urgent ? 'pulse 2s infinite' : 'none'
                        }}>
                          {timeRemaining.text}
                        </p>
                      )}
                    </div>
                  </div>
                  <div style={{
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                    borderRadius: '0.5rem',
                    textAlign: 'center',
                    marginBottom: '1rem'
                  }}>
                    <p style={{ fontWeight: 700, color: '#92400e', fontSize: '1.1rem' }}>
                      💰 وفر <span className="numerals">{product.price - product.promoPrice}</span> درهم الآن!
                    </p>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                  <span style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>السعر:</span>
                  <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>
                    <span className="numerals">{product.price}</span> <span style={{ fontSize: '1.25rem' }}>MAD</span>
                  </span>
                </div>
              )}

              <button 
                onClick={() => addToCart(product)}
                className="btn btn-primary" 
                style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
              >
                <ShoppingCart size={24} />
                أضف إلى السلة
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="container" style={{ padding: '0 1.5rem 4rem' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem' }}>منتجات قد تعجبك</h3>
        <div className="grid-products">
          {products
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 3)
            .map(relatedProduct => (
               <div key={relatedProduct.id} className="card fade-in">
                <Link to={`/product/${relatedProduct.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ height: '250px', overflow: 'hidden', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img 
                      src={relatedProduct.image} 
                      alt={relatedProduct.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'contain', transition: 'transform 0.3s ease' }}
                      onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                      onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                    />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>{relatedProduct.name}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {relatedProduct.description}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)' }}>
                        <span className="numerals">{relatedProduct.price}</span> MAD
                      </span>
                      <span className="btn-icon">
                        <ShoppingCart size={18} />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
        </div>
      </div>

      <style>{`
        .product-title {
          font-size: 2.5rem;
          font-weight: 800;
          line-height: 1.2;
        }

        .product-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
        }
        @media (min-width: 900px) {
          .product-layout {
            grid-template-columns: 1fr 1fr;
            align-items: start;
          }
        }
        
        @media (max-width: 768px) {
          .product-title {
            font-size: 1.75rem;
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
      `}</style>
    </>
  );
};

export default ProductDetails;
