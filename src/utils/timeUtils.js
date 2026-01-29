// دالة لحساب الوقت المتبقي وعرضه بشكل ذكي
export const getPromoTimeRemaining = (endDate) => {
  const now = new Date();
  const end = new Date(endDate);
  const diffMs = end - now;
  
  // إذا انتهى العرض
  if (diffMs <= 0) {
    return { expired: true, text: 'انتهى العرض' };
  }
  
  // حساب الوقت المتبقي
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  // إذا كان أقل من ساعة - اعرض بالدقائق
  if (diffHours < 1) {
    return {
      expired: false,
      text: `⏰ باقي ${diffMinutes} دقيقة`,
      urgent: true
    };
  }
  
  // إذا كان أقل من 24 ساعة - اعرض بالساعات
  if (diffHours < 24) {
    const remainingMinutes = diffMinutes % 60;
    return {
      expired: false,
      text: `⏰ باقي ${diffHours} ساعة و ${remainingMinutes} دقيقة`,
      urgent: true
    };
  }
  
  // إذا كان أكثر من يوم - اعرض التاريخ
  return {
    expired: false,
    text: `⏰ ينتهي: ${end.toLocaleDateString('ar-MA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })}`,
    urgent: false
  };
};

// دالة لحساب الوقت المتبقي بالتفصيل (لصفحة المنتج)
export const getPromoTimeRemainingDetailed = (endDate) => {
  const now = new Date();
  const end = new Date(endDate);
  const diffMs = end - now;
  
  if (diffMs <= 0) {
    return { expired: true, text: 'انتهى العرض' };
  }
  
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  // أقل من ساعة
  if (diffHours < 1) {
    return {
      expired: false,
      text: `⏰ العرض ينتهي خلال ${diffMinutes} دقيقة فقط!`,
      urgent: true
    };
  }
  
  // أقل من 24 ساعة
  if (diffHours < 24) {
    const remainingMinutes = diffMinutes % 60;
    return {
      expired: false,
      text: `⏰ العرض ينتهي خلال ${diffHours} ساعة و ${remainingMinutes} دقيقة`,
      urgent: true
    };
  }
  
  // أكثر من يوم
  return {
    expired: false,
    text: `⏰ العرض ينتهي: ${end.toLocaleString('ar-MA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })}`,
    urgent: false
  };
};
