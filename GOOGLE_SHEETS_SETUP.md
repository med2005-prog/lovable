# 📊 دليل ربط الموقع مع Google Sheets

## الخطوة 1: إنشاء Google Sheet

1. افتح [Google Sheets](https://sheets.google.com)
2. أنشئ جدول بيانات جديد
3. سمّه "طلبات الموقع" أو أي اسم تريده
4. في الصف الأول، أضف العناوين التالية:

| التاريخ والوقت | اسم المنتج | السعر | اسم العميل | رقم الهاتف | العنوان | الحالة |
| -------------- | ---------- | ----- | ---------- | ---------- | ------- | ------ |

## الخطوة 2: إنشاء Google Apps Script

1. في Google Sheet، اذهب إلى: **Extensions** > **Apps Script**
2. احذف الكود الموجود والصق الكود التالي:

\`\`\`javascript
function doPost(e) {
try {
// الحصول على الورقة النشطة
var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // تحويل البيانات من JSON
    var data = JSON.parse(e.postData.contents);

    // إضافة صف جديد مع البيانات
    sheet.appendRow([
      data.timestamp,
      data.productName,
      data.productPrice,
      data.customerName,
      data.phone,
      data.address,
      data.status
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
\`\`\`

3. احفظ المشروع باسم "Orders API"

## الخطوة 3: نشر Script كـ Web App

1. اضغط على **Deploy** > **New deployment**
2. اضغط على أيقونة الترس ⚙️ واختر **Web app**
3. املأ المعلومات:
   - **Description**: Orders API
   - **Execute as**: Me
   - **Who has access**: Anyone
4. اضغط **Deploy**
5. **انسخ الرابط** الذي سيظهر (Web app URL)

## الخطوة 4: إضافة الرابط في الكود

1. افتح الملف: \`src/services/googleSheets.js\`
2. استبدل \`YOUR_GOOGLE_APPS_SCRIPT_URL_HERE\` بالرابط الذي نسخته
3. احفظ الملف

مثال:
\`\`\`javascript
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby.../exec';
\`\`\`

## ✅ اختبار النظام

1. افتح الموقع في المتصفح
2. اختر منتج واضغط "أضف إلى السلة"
3. املأ البيانات واضغط "تأكيد الطلب"
4. افتح Google Sheet وتحقق من ظهور الطلب!

## 📝 ملاحظات مهمة

- كل طلب جديد سيُضاف تلقائياً كصف جديد في الجدول
- يمكنك تغيير حالة الطلب يدوياً في Google Sheet (جديد، قيد المعالجة، مكتمل، ملغي)
- التاريخ والوقت سيكون بتوقيت المغرب
- يمكنك إضافة أعمدة إضافية حسب حاجتك

## 🔒 الأمان

- الرابط الذي تحصل عليه من Google Apps Script آمن
- فقط أنت من يمكنه الوصول إلى Google Sheet
- البيانات تُرسل مباشرة من الموقع إلى Google Sheet

## 💡 نصائح

1. يمكنك إضافة تنسيقات شرطية في Google Sheet لتلوين الطلبات حسب الحالة
2. استخدم الفلاتر لترتيب الطلبات
3. يمكنك إنشاء ورقة ثانية للإحصائيات والتقارير
4. فعّل الإشعارات في Google Sheet لتصلك رسالة عند كل طلب جديد

---

إذا واجهت أي مشكلة، تأكد من:

- ✅ الرابط صحيح في ملف googleSheets.js
- ✅ Google Apps Script منشور بصلاحية "Anyone"
- ✅ العناوين في Google Sheet مطابقة تماماً
