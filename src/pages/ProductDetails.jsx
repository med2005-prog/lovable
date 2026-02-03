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
  const [reviewForm, setReviewForm] = useState({ name: '', rating: 5, comment: '' });

  useEffect(() => {
    const savedProducts = localStorage.getItem('adminProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(defaultProducts);
    }
  }, []);

  const product = products.find(p => p.id === parseInt(id));

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.comment) return;

    const newReview = {
      id: Date.now(),
      ...reviewForm,
      date: new Date().toISOString(),
    };

    const updatedProducts = products.map(p => {
      if (p.id === product.id) {
        return {
          ...p,
          reviews: [newReview, ...(p.reviews || [])]
        };
      }
      return p;
    });

    setProducts(updatedProducts);
    localStorage.setItem('adminProducts', JSON.stringify(updatedProducts));
    setReviewForm({ name: '', rating: 5, comment: '' });
  };
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
    }
  }, [product]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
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
          <div className="gallery-container">
            {product.images && product.images.length > 1 && (
              <div className="thumbnails-side">
                {product.images.map((img, index) => (
                  <button 
                    key={index} 
                    onClick={() => setActiveImage(img)}
                    className={`thumbnail-btn ${activeImage === img ? 'active' : ''}`}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
            <div className="main-image-wrapper">
              <div className="card" style={{ padding: '0', overflow: 'hidden', background: '#f8fafc', height: '100%' }}>
                <img 
                  src={activeImage || product.image} 
                  alt={product.name} 
                  style={{ width: '100%', height: 'auto', objectFit: 'contain', maxHeight: '500px' }}
                />
              </div>
            </div>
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
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ef4444', lineHeight: 1.2 }}>
                          <span className="numerals">{product.promoPrice}</span> <span style={{ fontSize: '1.25rem' }}>MAD</span>
                        </span>
                        <span style={{ 
                          fontSize: '1.25rem', 
                          color: 'var(--text-secondary)', 
                          fontWeight: 500
                        }}>
                          <span className="numerals" style={{ textDecoration: 'line-through' }}>{product.price}</span> MAD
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
                style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', marginBottom: '1.5rem' }}
              >
                <ShoppingCart size={24} />
                أضف إلى السلة
              </button>

              {/* Trust Badges */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr 1fr', 
                gap: '0.75rem',
                borderTop: '1px solid var(--border)',
                paddingTop: '1.5rem'
              }}>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  padding: '0.75rem 0.5rem',
                  background: 'var(--background)',
                  borderRadius: '0.75rem',
                  textAlign: 'center'
                }}>
                  <div style={{ color: 'var(--primary)', background: 'white', padding: '0.5rem', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/><path d="M6 15h.01"/><path d="M10 15h.01"/></svg>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '0.75rem' }}>الدفع عند التوصيل</span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  padding: '0.75rem 0.5rem',
                  background: 'var(--background)',
                  borderRadius: '0.75rem',
                  textAlign: 'center'
                }}>
                  <div style={{ color: '#059669', background: 'white', padding: '0.5rem', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 18H3c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h11c1.1 0 2 .9 2 2v1h5c1.1 0 2 .9 2 2v5l-3 3H15v3c0 1.1-.9 2-2 2h-2"/><circle cx="7" cy="18" r="2"/><circle cx="13" cy="18" r="2"/></svg>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '0.75rem' }}>توصيل سريع</span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  padding: '0.75rem 0.5rem',
                  background: 'var(--background)',
                  borderRadius: '0.75rem',
                  textAlign: 'center'
                }}>
                  <div style={{ color: '#f59e0b', background: 'white', padding: '0.5rem', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '0.75rem' }}>ضمان لمدة شهر</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Reviews Section */}
      <div className="container" style={{ padding: '0 1.5rem 4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4rem' }}>
          {/* Review Stats & List */}
          <div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              آراء الزبائن 
              <span style={{ fontSize: '1rem', background: 'var(--primary)', color: 'white', padding: '0.2rem 0.6rem', borderRadius: '1rem' }}>
                {product.reviews?.length || 0}
              </span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {(!product.reviews || product.reviews.length === 0) ? (
                <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px dashed var(--border)' }}>
                  <p style={{ color: 'var(--text-secondary)' }}>لا توجد تعليقات بعد. كن أول من يشارك رأيه!</p>
                </div>
              ) : (
                product.reviews.map(review => (
                  <div key={review.id} className="card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '40px', height: '40px', background: 'var(--background)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--primary)' }}>
                          {review.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h4 style={{ fontWeight: 700 }}>{review.name}</h4>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {new Date(review.date).toLocaleDateString('ar-MA')}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', color: '#f59e0b' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill={i < review.rating ? "#f59e0b" : "none"} />
                        ))}
                      </div>
                    </div>
                    <p style={{ color: 'var(--text-main)', lineHeight: 1.6 }}>{review.comment}</p>
                    <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#166534', fontSize: '0.8rem', fontWeight: 600 }}>
                      <Check size={14} />
                      <span>شراء مؤكد</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Add Review Form */}
          <div className="card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>أضف رأيك</h3>
            <form onSubmit={handleAddReview} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>الاسم الكامل</label>
                <input 
                  type="text" 
                  value={reviewForm.name}
                  onChange={(e) => setReviewForm({...reviewForm, name: e.target.value})}
                  required
                  placeholder="مثال: أحمد محمد"
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontSize: '1rem' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>التقييم</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setReviewForm({...reviewForm, rating: num})}
                      style={{ background: 'none', padding: '0', cursor: 'pointer', color: '#f59e0b' }}
                    >
                      <Star size={24} fill={num <= reviewForm.rating ? "#f59e0b" : "none"} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>تعليقك</label>
                <textarea 
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                  required
                  placeholder="اكتب تجربتك مع المنتج..."
                  rows="4"
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontSize: '1rem', resize: 'vertical' }}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                نشر التعليق
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="container" style={{ padding: '0 1.5rem 4rem' }}>
        <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '2rem' }}>منتجات قد تعجبك</h3>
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
        
        .gallery-container {
          display: flex;
          flex-direction: column-reverse;
          gap: 1rem;
        }

        .thumbnails-side {
          display: flex;
          gap: 0.75rem;
          overflow-x: auto;
          padding: 0.5rem 0;
          scrollbar-width: thin;
        }

        .thumbnail-btn {
          flex: 0 0 80px;
          height: 80px;
          padding: 0;
          border-radius: 0.75rem;
          overflow: hidden;
          background: white;
          cursor: pointer;
          border: 2px solid transparent;
          transition: all 0.2s ease;
        }

        .thumbnail-btn.active {
          border-color: var(--primary);
          box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
        }

        .thumbnail-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .main-image-wrapper {
          flex: 1;
          min-width: 0;
        }

        @media (min-width: 900px) {
          .product-layout {
            grid-template-columns: 1.2fr 1fr;
            align-items: start;
          }
          
          .gallery-container {
            flex-direction: row;
            height: 500px;
          }

          .thumbnails-side {
            flex-direction: column;
            overflow-y: auto;
            overflow-x: hidden;
            flex: 0 0 100px;
            padding: 0;
          }

          .thumbnail-btn {
            flex: 0 0 100px;
            width: 100%;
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
