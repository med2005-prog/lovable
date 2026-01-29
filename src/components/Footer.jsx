import React from 'react';
import { ShoppingBag } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" style={{ background: '#1e293b', color: 'white', padding: '4rem 0', marginTop: 'auto' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShoppingBag />
              Fatiha beauty
            </h3>
            <p style={{ color: '#94a3b8', maxWidth: '300px' }}>
              متجرك الأول للتسوق الإلكتروني. جودة، سرعة، وثقة.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>روابط سريعة</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#94a3b8' }}>
              <li><a href="/">الرئيسية</a></li>
              <li><a href="/#products">المنتجات</a></li>
              <li><a href="/#contact">من نحن</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>تواصل معنا</h4>
            <a 
              href="https://www.instagram.com/fatihabeauty8?igsh=MnR2c2FpajAyNnow" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '0.5rem' }}
              className="hover-text"
            >
              <img src="/icons/social_1.jpg" alt="Instagram" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} /> Instagram
            </a>
            <a 
              href="https://www.facebook.com/share/14WCikEX7Rv/?mibextid=wwXIfr" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '0.5rem' }}
              className="hover-text"
            >
              <img src="/icons/social_2.jpg" alt="Facebook" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} /> Facebook
            </a>
            <a 
              href="https://www.tiktok.com/@fatihabeauty5" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '0.5rem' }}
              className="hover-text"
            >
              <img src="/icons/social_3.jpg" alt="TikTok" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} /> TikTok
            </a>
            <a 
              href="https://wa.me/212609143706" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: '#94a3b8', direction: 'ltr', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}
              className="hover-text"
            >
              <img src="/icons/social_0.jpg" alt="WhatsApp" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} /> +212 609 143 706
            </a>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #334155', marginTop: '3rem', paddingTop: '1.5rem', textAlign: 'center', color: '#64748b' }}>
          &copy; <span className="numerals">2026</span> Fatiha beauty. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

<style>{`
  .hover-text:hover {
    color: #4ade80 !important;
  }
`}</style>
