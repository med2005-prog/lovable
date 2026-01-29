// خدمة إرسال البيانات إلى Google Sheets
// ستحتاج إلى إنشاء Google Apps Script وإضافة الرابط هنا

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwMECySMMPCmeHvK_R1o6hTLCcAVI2LCoKiby6jdVfvHxQAIOH9gC-NZxohRD5hDejD/exec';

export const sendOrderToGoogleSheets = async (orderData) => {
  try {
    console.log('🚀 بدء إرسال البيانات إلى Google Sheets...');
    console.log('📦 البيانات المرسلة:', orderData);
    
    const dataToSend = {
      timestamp: new Date().toLocaleString('ar-MA', { 
        timeZone: 'Africa/Casablanca',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      }),
      productName: orderData.productName,
      productPrice: orderData.productPrice,
      customerName: orderData.fullName,
      phone: orderData.phone,
      address: orderData.address
    };
    
    console.log('📋 البيانات النهائية:', dataToSend);
    
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain',
      },
      body: JSON.stringify(dataToSend)
    });

    console.log('✅ تم إرسال البيانات بنجاح!');
    console.log('🔗 الرابط المستخدم:', GOOGLE_SCRIPT_URL);
    
    // بسبب no-cors، لن نحصل على response، لكن البيانات ستُرسل
    return { success: true };
  } catch (error) {
    console.error('❌ خطأ في إرسال البيانات إلى Google Sheets:', error);
    console.error('📝 تفاصيل الخطأ:', error.message);
    // في حالة الخطأ، نرجع false لنخبر المستخدم
    return { success: false, error: error.message };
  }
};
