import React, { useState } from 'react';
import { X, CheckCircle, Send } from 'lucide-react';
import { sendOrderToGoogleSheets } from '../services/googleSheets';
import { useCart } from '../context/CartContext';


const CheckoutModal = ({ product, isOpen, onClose }) => {
  const { addToCart, items, clearCart } = useCart();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  // Determine if this is a single product checkout or a cart checkout
  const isCartCheckout = !product;
  const checkoutItems = isCartCheckout ? items : [product];
  
  // Calculate total price
  const totalPrice = checkoutItems.reduce((sum, item) => {
    // Check for active promo on each item
    const hasPromo = item.hasPromo && item.promoPrice && item.promoEndDate && new Date(item.promoEndDate) > new Date();
    return sum + (hasPromo ? parseFloat(item.promoPrice) : parseFloat(item.price));
  }, 0);

  // Verification 
  if (checkoutItems.length === 0) return null;

  const validateForm = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'المرجو إدخال الاسم الكامل';
    }

    // Phone validation (Exactly 10 digits)
    const phoneRegex = /^0\d{9}$/;
    const cleanPhone = formData.phone.replace(/\s/g, '');
    if (!formData.phone) {
      newErrors.phone = 'المرجو إدخال رقم الهاتف';
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.phone = 'رقم الهاتف يجب أن يتكون من 10 أرقام ويبدأ بـ 0';
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = 'المرجو إدخال العنوان';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'phone') {
      // Only allow numbers
      const numericValue = value.replace(/[^0-9]/g, '');
      setFormData({ ...formData, [name]: numericValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return; // Prevent double submission

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
       // Aggregate products significantly to show "Product x3"
       const aggregatedItems = checkoutItems.reduce((acc, item) => {
         // Create a unique key based on ID and price (in case same product has different promo states effectively, though strictly ID should be enough)
         const key = item.id;
         if (!acc[key]) {
           acc[key] = { ...item, count: 0 };
         }
         acc[key].count += 1;
         return acc;
       }, {});

       // Prepare product name list with counts
       const productNames = Object.values(aggregatedItems).map(item => {
         const countStr = item.count > 1 ? ` x${item.count}` : '';
         return `${item.name}${countStr}`;
       }).join(' + ');

       // إرسال البيانات إلى Google Sheets
       const orderData = {
         productName: productNames, 
         productPrice: totalPrice,
         fullName: formData.fullName,
         phone: formData.phone,
         address: formData.address
       };
      
      const result = await sendOrderToGoogleSheets(orderData);
      
      if (result.success) {
        if (!isCartCheckout) {
             addToCart(product); 
        } else {
             clearCart();
        }
        console.log('Order submitted:', { productNames, ...formData });
        setIsSubmitted(true);
      } else {
        alert('عذراً، حدث خطأ أثناء إرسال الطلب. يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass fade-in">
        <button onClick={onClose} className="close-btn">
          <X size={24} />
        </button>

        {isSubmitted ? (
          <div className="success-message">
            <div className="icon-wrapper">
              <CheckCircle size={64} color="#166534" />
            </div>
            <h3>تم استلام طلبك بنجاح!</h3>
            <p>شكراً لك {formData.fullName}. سنتواصل معك قريباً عبر الهاتف لتأكيد الطلب.</p>
            <button onClick={onClose} className="btn btn-primary">
              متابعة التسوق
            </button>
          </div>
        ) : (
          <>
            <h2 className="modal-title">إتمام الشراء</h2>
            
            <div className="order-summary" style={isCartCheckout ? {flexDirection: 'column', alignItems: 'flex-start'} : {}}>
              {isCartCheckout ? (
                <div style={{width: '100%'}}>
                  <h4 style={{marginBottom: '0.5rem'}}>ملخص السلة ({checkoutItems.length} منتجات)</h4>
                  <ul style={{listStyle: 'none', padding: 0, maxHeight: '100px', overflowY: 'auto', marginBottom: '0.5rem'}}>
                    {checkoutItems.map((item, idx) => (
                      <li key={idx} style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.25rem'}}>
                        <span>{item.name}</span>
                        <span>{item.hasPromo && new Date(item.promoEndDate) > new Date() ? item.promoPrice : item.price}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{borderTop: '1px solid var(--border)', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold'}}>
                     <span>المجموع الكلي:</span>
                     <span style={{color: '#ef4444'}}>{totalPrice} MAD</span>
                  </div>
                </div>
              ) : (
                <>
                  <img src={product.image} alt={product.name} className="summary-img" />
                  <div>
                    <h4>{product.name}</h4>
                    {product.hasPromo && product.promoPrice && product.promoEndDate && new Date(product.promoEndDate) > new Date() ? (
                      <div className="price">
                        <span className="numerals" style={{color: '#ef4444'}}>{product.promoPrice}</span> MAD
                        <span className="numerals" style={{textDecoration: 'line-through', color: '#9ca3af', fontSize: '0.875em', marginRight: '0.5rem'}}>{product.price}</span>
                      </div>
                    ) : (
                      <p className="price"><span className="numerals">{product.price}</span> MAD</p>
                    )}
                  </div>
                </>
              )}
            </div>

            <form onSubmit={handleSubmit} className="checkout-form">


              <div className="form-group">
                <label>الاسم الكامل</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="الاسم واللقب"
                  value={formData.fullName}
                  onChange={handleChange}
                  style={errors.fullName ? {borderColor: '#ef4444'} : {}}
                />
                {errors.fullName && <span className="error-msg">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label>رقم الهاتف</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  dir="ltr"
                  placeholder="06XXXXXXXX"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={10}
                  style={errors.phone ? {borderColor: '#ef4444'} : {}}
                />
                {errors.phone && <span className="error-msg">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label>العنوان</label>
                <textarea
                  name="address"
                  required
                  placeholder="العنوان الكامل (المدينة، الحي، رقم المنزل...)"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                  style={errors.address ? {borderColor: '#ef4444'} : {}}
                ></textarea>
                {errors.address && <span className="error-msg">{errors.address}</span>}
              </div>

              <button 
                type="submit" 
                className="btn btn-primary submit-btn"
                disabled={isSubmitting}
                style={{ opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
              >
                <span>{isSubmitting ? 'جاري الإرسال...' : 'تأكيد الطلب'}</span>
                {!isSubmitting && <Send size={18} />}
              </button>
            </form>
          </>
        )}
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          backdrop-filter: blur(5px);
          padding: 1rem;
        }
        
        .modal-content {
          background: var(--surface);
          width: 100%;
          max-width: 500px;
          padding: 2rem;
          border-radius: 1.5rem;
          position: relative;
          box-shadow: var(--shadow-lg);
          max-height: 90vh;
          overflow-y: auto;
        }

        .close-btn {
          position: absolute;
          top: 1.5rem;
          left: 1.5rem;
          background: transparent;
          color: var(--text-secondary);
          padding: 0.5rem;
          border-radius: 50%;
        }

        .close-btn:hover {
          background: rgba(0,0,0,0.05);
          color: var(--text-main);
        }

        .modal-title {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 2rem;
          text-align: center;
        }

        .order-summary {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--background);
          padding: 1rem;
          border-radius: 0.75rem;
          margin-bottom: 2rem;
        }

        .summary-img {
          width: 60px;
          height: 60px;
          object-fit: cover;
          border-radius: 0.5rem;
        }

        .price {
          color: var(--primary);
          font-weight: 700;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          font-family: inherit;
          font-size: 1rem;
          transition: border-color 0.3s ease;
          outline: none;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .submit-btn {
          width: 100%;
          justify-content: center;
          margin-top: 1rem;
        }

        .success-message {
          text-align: center;
          padding: 2rem 0;
        }

        .icon-wrapper {
          background: #dcfce7;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
        }

        .success-message h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .success-message p {
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .error-msg {
          color: #ef4444;
          font-size: 0.875rem;
          margin-top: 0.25rem;
          display: block;
        }
      `}</style>
    </div>
  );
};

export default CheckoutModal;
