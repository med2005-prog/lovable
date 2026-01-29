# 🧪 اختبار الاتصال مع Google Sheets

## خطوات الاختبار:

### 1️⃣ افتح الموقع:

http://localhost:5173

### 2️⃣ افتح Console في المتصفح:

- اضغط **F12** أو **Ctrl + Shift + I**
- اذهب إلى تبويب **Console**

### 3️⃣ اختر منتج واملأ الاستمارة:

- اختر أي منتج
- اضغط "أضف إلى السلة"
- املأ البيانات:
  - الاسم: اختبار
  - الهاتف: 0612345678
  - العنوان: الدار البيضاء
- اضغط "تأكيد الطلب"

### 4️⃣ شاهد الرسائل في Console:

ستظهر رسائل مثل:

```
🚀 بدء إرسال البيانات إلى Google Sheets...
📦 البيانات المرسلة: {productName: "...", ...}
📋 البيانات النهائية: {...}
✅ تم إرسال البيانات بنجاح!
🔗 الرابط المستخدم: https://script.google.com/...
```

### 5️⃣ تحقق من Google Sheet:

- افتح: https://docs.google.com/spreadsheets/d/12-BzchjY2Tk8eDnJ-JCKqUUBusrzXNWNmRsY3zUMswE/edit
- حدّث الصفحة (F5)
- يجب أن تجد الطلب في صف جديد!

---

## ❌ إذا لم تظهر البيانات:

### تحقق من Google Apps Script:

1. **افتح Google Sheet**
2. **Extensions → Apps Script**
3. تأكد أن الكود موجود ومحفوظ
4. **اضغط Deploy → Manage deployments**
5. تحقق من:
   - ✅ **Execute as**: Me
   - ✅ **Who has access**: **Anyone**
6. إذا كانت الصلاحيات خاطئة:
   - اضغط ✏️ (Edit) على الـ deployment
   - غيّر **Who has access** إلى **Anyone**
   - اضغط **Deploy**
   - **انسخ الرابط الجديد** إذا تغير

---

## 🔧 إصلاح سريع:

إذا ما اشتغل، جرب:

1. **في Google Apps Script**:
   - اضغط **Deploy → New deployment**
   - اختر **Web app**
   - **Who has access**: Anyone
   - اضغط **Deploy**
   - انسخ الرابط الجديد

2. **في الكود**:
   - افتح `src/services/googleSheets.js`
   - استبدل الرابط القديم بالجديد
   - احفظ الملف

---

## 📞 إذا احتجت مساعدة:

أخبرني بالرسائل التي تظهر في Console، وسأساعدك في حل المشكلة!
