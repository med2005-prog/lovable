import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartModal from './CartModal';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const location = useLocation();
  const { cartCount, isAnimating } = useCart();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 1000, padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>
            <ShoppingBag size={28} />
            <span>Fatiha beauty</span>
          </Link>

          {/* Desktop Menu */}
          <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <Link to="/" className={location.pathname === '/' ? 'active-link' : ''}>الرئيسية</Link>
            <a href="#products">المنتجات</a>
            <a href="#contact">اتصل بنا</a>
          </div>

          {/* Cart Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              className={`btn btn-primary ${isAnimating ? 'bump' : (cartCount > 0 ? 'attention' : '')}`} 
              style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart size={20} />
              <span>{cartCount}</span>
            </button>
            
            {/* Mobile Menu Button */}
            <button onClick={toggleMenu} className="mobile-menu-btn" style={{ display: 'none' }}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div className="mobile-menu glass" style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
            borderTop: '1px solid var(--border)'
          }}>
            <Link to="/" onClick={toggleMenu}>الرئيسية</Link>
            <a href="#products" onClick={toggleMenu}>المنتجات</a>
            <a href="#contact" onClick={toggleMenu}>اتصل بنا</a>
          </div>
        )}

        <style>{`
          .active-link {
            color: var(--primary);
            font-weight: 700;
          }
          
          /* Jump Animation */
          .bump {
            animation: jump-basket 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          }

          /* Attention Animation for Cart with Items */
          .attention {
             animation: pulse-shake 2s infinite; /* Faster and continuous */
             box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); /* Red glow pulse */
          }

          @keyframes jump-basket {
            0% { transform: scale(1) translateY(0); }
            20% { transform: scale(0.9) translateY(3px); }
            50% { transform: scale(1.2) translateY(-10px); }
            80% { transform: scale(1.05) translateY(-2px); }
            100% { transform: scale(1) translateY(0); }
          }

          @keyframes pulse-shake {
            0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
            
            /* Shake phase */
            5%, 15% { transform: scale(1.1) rotate(-10deg); }
            10%, 20% { transform: scale(1.1) rotate(10deg); }
            25% { transform: scale(1.1) rotate(0); }
            
            /* Pulse phase */
            50% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
            75% { transform: scale(1.05); }
            
            100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
          }

          @media (max-width: 768px) {
            .desktop-menu {
              display: none !important;
            }
            .mobile-menu-btn {
              display: block !important;
            }
          }
        `}</style>
      </nav>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
