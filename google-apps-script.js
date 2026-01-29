// Google Apps Script للصق في Google Sheets
// Extensions > Apps Script

function doPost(e) {
  try {
    // الحصول على الورقة النشطة
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // تحويل البيانات من JSON
    var data = JSON.parse(e.postData.contents);
    
    // إضافة صف جديد مع البيانات
    sheet.appendRow([
      data.timestamp,           // التاريخ والوقت
      data.productName,         // اسم المنتج
      data.productPrice,        // السعر
      data.customerName,        // اسم العميل
      "'" + data.phone,        // رقم الهاتف (بإضافة ' للحفاظ على الصفر)
      data.address             // العنوان
    ]);
    
    // إرجاع استجابة نجاح
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'message': 'تم إضافة الطلب بنجاح'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch(error) {
    // إرجاع استجابة خطأ
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// دالة اختبارية (اختيارية)
function testScript() {
  var testData = {
    timestamp: new Date().toLocaleString('ar-MA'),
    productName: 'منتج تجريبي',
    productPrice: 100,
    customerName: 'محمد',
    phone: '0612345678',
    address: 'الدار البيضاء، المغرب',
    status: 'جديد'
  };
  
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([
    testData.timestamp,
    testData.productName,
    testData.productPrice,
    testData.customerName,
    testData.phone,
    testData.address,
    testData.status
  ]);
  
  Logger.log('تم إضافة البيانات التجريبية بنجاح!');
}
