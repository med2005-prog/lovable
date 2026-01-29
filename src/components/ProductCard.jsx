import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { getPromoTimeRemaining } from '../utils/timeUtils';

const ProductCard = ({ product }) => {
  const [timeRemaining, setTimeRemaining] = useState(null);
  
  // Check if promo is active
  const isPromoActive = product.hasPromo && 
                        product.promoPrice && 
                        product.promoEndDate && 
                        new Date(product.promoEndDate) > new Date();

  // Update countdown every minute
  useEffect(() => {
    if (isPromoActive) {
      const updateTime = () => {
        const remaining = getPromoTimeRemaining(product.promoEndDate);
        setTimeRemaining(remaining);
      };
      
      updateTime(); // Initial update
      const interval = setInterval(updateTime, 60000); // Update every minute
      
      return () => clearInterval(interval);
    }
  }, [isPromoActive, product.promoEndDate]);

  return (
    <div className="card product-card">
      <Link to={`/product/${product.id}`} style={{ display: 'block', overflow: 'hidden', position: 'relative' }}>
        <div className="image-container" style={{ aspectRatio: '1/1', overflow: 'hidden' }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          />
          {isPromoActive && (
            <div style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '2rem',
              fontWeight: 700,
              fontSize: '0.875rem',
              boxShadow: '0 4px 12px rgba(239, 68, 68, 0.4)',
              zIndex: 10
            }}>
              🔥 -{Math.round(((product.price - product.promoPrice) / product.price) * 100)}%
            </div>
          )}
        </div>
      </Link>
      
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 700 }}>{product.name}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem', lineHeight: '1.5', height: '3em', overflow: 'hidden' }}>
          {product.description}
        </p>
        
        {/* Price Display */}
        {isPromoActive ? (
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ef4444' }}>
                <span className="numerals">{product.promoPrice}</span> <span style={{ fontSize: '0.9rem' }}>MAD</span>
              </span>
              <span style={{ 
                fontSize: '1rem', 
                color: 'var(--text-secondary)', 
                textDecoration: 'line-through',
                fontWeight: 600
              }}>
                <span className="numerals">{product.price}</span>
              </span>
            </div>
            {timeRemaining && !timeRemaining.expired && (
              <p style={{
                fontSize: '0.75rem',
                color: timeRemaining.urgent ? '#dc2626' : '#92400e',
                background: timeRemaining.urgent ? '#fee2e2' : '#fef3c7',
                padding: '0.25rem 0.5rem',
                borderRadius: '0.25rem',
                display: 'inline-block',
                fontWeight: timeRemaining.urgent ? 700 : 600,
                animation: timeRemaining.urgent ? 'pulse 2s infinite' : 'none'
              }}>
                {timeRemaining.text}
              </p>
            )}
          </div>
        ) : (
          <div style={{ marginBottom: '1rem' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>
              <span className="numerals">{product.price}</span> <span style={{ fontSize: '0.9rem' }}>MAD</span>
            </span>
          </div>
        )}
        
        <Link to={`/product/${product.id}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          <Plus size={20} />
          عرض التفاصيل
        </Link>
      </div>

      <style>{`
        .product-card:hover img {
          transform: scale(1.1);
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
    </div>
  );
};

export default ProductCard;
