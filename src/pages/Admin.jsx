import React, { useState, useEffect } from 'react';
import { Lock, Plus, Edit2, Trash2, Save, X, Upload, Eye, EyeOff, LogOut, Mail } from 'lucide-react';
import { getPromoTimeRemaining } from '../utils/timeUtils';
import { checkPassword, loginUser, logoutUser, isUserAuthenticated } from '../utils/auth';
const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(isUserAuthenticated());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'منتجات زيادة الوزن',
    description: '',
    fullDescription: '',
    image: '',
    images: [],
    hasPromo: false,
    promoPrice: '',
    promoEndDate: ''
  });
  useEffect(() => {
    const savedProducts = localStorage.getItem('adminProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      import('../data/products').then(module => {
        setProducts(module.products);
        localStorage.setItem('adminProducts', JSON.stringify(module.products));
      });
    }
  }, []);
  const saveProducts = (updatedProducts) => {
    setProducts(updatedProducts);
    localStorage.setItem('adminProducts', JSON.stringify(updatedProducts));
  };
  useEffect(() => {
    setIsAuthenticated(isUserAuthenticated());
  }, []);
  const handleLogin = async (e) => {
    e.preventDefault();
    if (email.toLowerCase() !== 'mohammedelmalki2005@gmail.com') {
      alert('البريد الإلكتروني غير صحيح!');
      return;
    }
    const isValid = await checkPassword(password);
    if (isValid) {
      loginUser();
      setIsAuthenticated(true);
      setEmail('');
      setPassword('');
    } else {
      alert('كلمة المرور غير صحيحة!');
    }
  };
  const handleLogout = () => {
    logoutUser();
    setIsAuthenticated(false);
    setPassword('');
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      files.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData(prev => ({
            ...prev,
            images: [...(prev.images || []), reader.result],
            // Primary image is the first one uploaded if not already set
            image: prev.image || reader.result
          }));
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index) => {
    setFormData(prev => {
      const newImages = prev.images.filter((_, i) => i !== index);
      return {
        ...prev,
        images: newImages,
        image: newImages.length > 0 ? newImages[0] : ''
      };
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      const updatedProducts = products.map(p => 
        p.id === editingProduct.id 
          ? { ...formData, id: editingProduct.id }
          : p
      );
      saveProducts(updatedProducts);
    } else {
      const newProduct = {
        ...formData,
        id: Date.now(),
        price: parseFloat(formData.price)
      };
      saveProducts([...products, newProduct]);
    }
    setFormData({
      name: '',
      price: '',
      category: 'منتجات زيادة الوزن',
      description: '',
      fullDescription: '',
      image: '',
      images: [],
      hasPromo: false,
      promoPrice: '',
      promoEndDate: ''
    });
    setEditingProduct(null);
    setShowForm(false);
  };
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      description: product.description,
      fullDescription: product.fullDescription,
      image: product.image,
      images: product.images || (product.image ? [product.image] : []),
      hasPromo: product.hasPromo || false,
      promoPrice: product.promoPrice ? product.promoPrice.toString() : '',
      promoEndDate: product.promoEndDate || ''
    });
    setShowForm(true);
  };
  const handleDelete = (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      const updatedProducts = products.filter(p => p.id !== id);
      saveProducts(updatedProducts);
    }
  };
  const handleCancel = () => {
    setFormData({
      name: '',
      price: '',
      category: 'منتجات زيادة الوزن',
      description: '',
      fullDescription: '',
      image: '',
      images: [],
      hasPromo: false,
      promoPrice: '',
      promoEndDate: ''
    });
    setEditingProduct(null);
    setShowForm(false);
  };
  if (!isAuthenticated) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '2rem'
      }}>
        <div style={{
          background: 'white',
          padding: '3rem',
          borderRadius: '1.5rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          maxWidth: '400px',
          width: '100%'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem'
            }}>
              <Lock size={40} color="white" />
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              لوحة التحكم
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              الرجاء إدخال كلمة المرور للدخول
            </p>
          </div>
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '1rem', position: 'relative' }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="البريد الإلكتروني"
                style={{
                  width: '100%',
                  padding: '1rem',
                  paddingRight: '3rem',
                  border: '2px solid var(--border)',
                  borderRadius: '0.75rem',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                required
              />
              <div style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-secondary)'
              }}>
                <Mail size={20} />
              </div>
            </div>
            <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="كلمة المرور"
                style={{
                  width: '100%',
                  padding: '1rem',
                  paddingRight: '3rem',
                  border: '2px solid var(--border)',
                  borderRadius: '0.75rem',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-secondary)'
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '1rem' }}
            >
              <Lock size={20} />
              دخول
            </button>
          </form>
        </div>
      </div>
    );
  }
  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)', paddingTop: '2rem' }}>
      <div className="container" style={{ maxWidth: '1200px', padding: '2rem' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '3rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              لوحة التحكم
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              إدارة المنتجات ({products.length} منتج)
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              <Plus size={20} />
              إضافة منتج جديد
            </button>
            <button
              onClick={handleLogout}
              className="btn"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)'
              }}
            >
              <LogOut size={20} />
              تسجيل الخروج
            </button>
          </div>
        </div>
        {/* Form Modal */}
        {showForm && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem',
            overflowY: 'auto'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '1.5rem',
              padding: '2rem',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
              }}>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                  {editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}
                </h2>
                <button
                  onClick={handleCancel}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* اسم المنتج */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                      اسم المنتج
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="مثال: باك زيادة الوزن"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid var(--border)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                      required
                    />
                  </div>
                  {/* السعر */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                      السعر (درهم)
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="450"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid var(--border)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                      required
                    />
                  </div>
                  {/* الفئة */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                      الفئة
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid var(--border)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                      required
                    >
                      <option value="منتجات زيادة الوزن">منتجات زيادة الوزن</option>
                      <option value="منتجات الشعر">منتجات الشعر</option>
                      <option value="منتجات العناية بالبشرة">منتجات العناية بالبشرة</option>
                      <option value="منتجات انقاص الوزن">منتجات انقاص الوزن</option>
                    </select>
                  </div>
                  {/* الوصف المختصر */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                      الوصف المختصر
                    </label>
                    <input
                      type="text"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="وصف قصير للمنتج"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid var(--border)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                      required
                    />
                  </div>
                  {/* الوصف الكامل */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                      الوصف الكامل
                    </label>
                    <textarea
                      name="fullDescription"
                      value={formData.fullDescription}
                      onChange={handleInputChange}
                      placeholder="وصف تفصيلي للمنتج"
                      rows="4"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid var(--border)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        resize: 'vertical'
                      }}
                      required
                    />
                  </div>
                  {/* العرض الترويجي */}
                  <div style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                    borderRadius: '0.75rem',
                    border: '2px solid #fbbf24'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                      <input
                        type="checkbox"
                        id="hasPromo"
                        checked={formData.hasPromo}
                        onChange={(e) => setFormData(prev => ({ ...prev, hasPromo: e.target.checked }))}
                        style={{
                          width: '20px',
                          height: '20px',
                          cursor: 'pointer'
                        }}
                      />
                      <label htmlFor="hasPromo" style={{ fontWeight: 700, fontSize: '1.1rem', cursor: 'pointer', color: '#92400e' }}>
                        🎉 تفعيل عرض ترويجي
                      </label>
                    </div>
                    {formData.hasPromo && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#92400e' }}>
                            سعر العرض (درهم)
                          </label>
                          <input
                            type="number"
                            name="promoPrice"
                            value={formData.promoPrice}
                            onChange={handleInputChange}
                            placeholder="مثال: 350"
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              border: '2px solid #fbbf24',
                              borderRadius: '0.5rem',
                              fontSize: '1rem',
                              background: 'white'
                            }}
                          />
                        </div>
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#92400e' }}>
                            تاريخ انتهاء العرض
                          </label>
                          <input
                            type="datetime-local"
                            name="promoEndDate"
                            value={formData.promoEndDate}
                            onChange={handleInputChange}
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              border: '2px solid #fbbf24',
                              borderRadius: '0.5rem',
                              fontSize: '1rem',
                              background: 'white'
                            }}
                          />
                        </div>
                        {formData.price && formData.promoPrice && (
                          <div style={{
                            padding: '0.75rem',
                            background: 'rgba(255, 255, 255, 0.7)',
                            borderRadius: '0.5rem',
                            textAlign: 'center'
                          }}>
                            <p style={{ fontWeight: 700, color: '#92400e' }}>
                              💰 التوفير: <span className="numerals">{parseFloat(formData.price) - parseFloat(formData.promoPrice)}</span> درهم
                              ({Math.round(((parseFloat(formData.price) - parseFloat(formData.promoPrice)) / parseFloat(formData.price)) * 100)}%)
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  {/* رفع الصور */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                      صور المنتج (يمكنك اختيار عدة صور)
                    </label>
                    
                    {/* Image Preview Grid */}
                    {formData.images && formData.images.length > 0 && (
                      <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', 
                        gap: '1rem',
                        marginBottom: '1rem'
                      }}>
                        {formData.images.map((img, index) => (
                          <div key={index} style={{ position: 'relative', aspectRatio: '1/1' }}>
                            <img 
                              src={img} 
                              alt={`Preview ${index}`} 
                              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '0.5rem', border: '1px solid var(--border)' }} 
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              style={{
                                position: 'absolute',
                                top: '-0.5rem',
                                right: '-0.5rem',
                                background: '#ef4444',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '20px',
                                height: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                              }}
                            >
                              <X size={12} />
                            </button>
                            {index === 0 && (
                              <div style={{
                                position: 'absolute',
                                bottom: '0',
                                left: '0',
                                right: '0',
                                background: 'rgba(99, 102, 241, 0.8)',
                                color: 'white',
                                fontSize: '0.6rem',
                                textAlign: 'center',
                                padding: '0.2rem',
                                borderBottomLeftRadius: '0.5rem',
                                borderBottomRightRadius: '0.5rem'
                              }}>
                                الصورة الأساسية
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    <div style={{
                      border: '2px dashed var(--border)',
                      borderRadius: '0.5rem',
                      padding: '2rem',
                      textAlign: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      background: 'var(--background)'
                    }}>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                        id="image-upload"
                        multiple
                      />
                      <label htmlFor="image-upload" style={{ cursor: 'pointer', display: 'block' }}>
                        <div>
                          <Upload size={40} color="var(--text-secondary)" />
                          <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                            اضغط لرفع صور إضافية
                          </p>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            يمكنك رفع عدة صور في آن واحد
                          </p>
                        </div>
                      </label>
                    </div>
                  </div>
                  {/* Buttons */}
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ flex: 1 }}
                    >
                      <Save size={20} />
                      {editingProduct ? 'حفظ التعديلات' : 'إضافة المنتج'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="btn"
                      style={{
                        flex: 1,
                        background: 'var(--surface)',
                        border: '1px solid var(--border)'
                      }}
                    >
                      <X size={20} />
                      إلغاء
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
        {/* Products Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {products.map(product => (
            <div
              key={product.id}
              style={{
                background: 'white',
                borderRadius: '1rem',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease'
              }}
            >
              <div style={{
                height: '200px',
                background: `url(${product.image}) center/cover`,
                backgroundColor: 'var(--surface)',
                position: 'relative'
              }}>
                {product.hasPromo && product.promoEndDate && new Date(product.promoEndDate) > new Date() && (
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '2rem',
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)'
                  }}>
                    🎉 عرض خاص
                  </div>
                )}
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                  {product.name}
                </h3>
                <p style={{
                  color: 'var(--text-secondary)',
                  marginBottom: '0.5rem',
                  fontSize: '0.875rem'
                }}>
                  {product.category}
                </p>
                <p style={{
                  color: 'var(--text-secondary)',
                  marginBottom: '1rem',
                  lineHeight: 1.6
                }}>
                  {product.description}
                </p>
                {/* Price Display with Promo */}
                {product.hasPromo && product.promoPrice && product.promoEndDate && new Date(product.promoEndDate) > new Date() ? (
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '0.5rem' }}>
                      <p style={{
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        color: '#ef4444',
                        margin: 0,
                        lineHeight: 1.2
                      }}>
                        <span className="numerals">{product.promoPrice}</span> MAD
                      </p>
                      <p style={{
                        fontSize: '0.875rem',
                        color: 'var(--text-secondary)',
                        margin: 0,
                        fontWeight: 500
                      }}>
                        <span className="numerals" style={{ textDecoration: 'line-through' }}>{product.price}</span> MAD
                      </p>
                    </div>
                    <p style={{
                      fontSize: '0.75rem',
                      color: '#92400e',
                      background: '#fef3c7',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      display: 'inline-block',
                      margin: 0
                    }}>
                      ⏰ ينتهي: {new Date(product.promoEndDate).toLocaleString('ar-MA')}
                    </p>
                  </div>
                ) : (
                  <p style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    marginBottom: '1rem'
                  }}>
                    <span className="numerals">{product.price}</span> MAD
                  </p>
                )}
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleEdit(product)}
                    className="btn"
                    style={{
                      flex: 1,
                      background: 'var(--primary)',
                      color: 'white'
                    }}
                  >
                    <Edit2 size={16} />
                    تعديل
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="btn"
                    style={{
                      flex: 1,
                      background: '#ef4444',
                      color: 'white'
                    }}
                  >
                    <Trash2 size={16} />
                    حذف
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {products.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            color: 'var(--text-secondary)'
          }}>
            <p style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
              لا توجد منتجات حالياً
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              <Plus size={20} />
              إضافة أول منتج
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default Admin;
