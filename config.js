// קובץ ההגדרות של האתר. זה הקובץ היחיד שצריך לשנות.
// משנים רק את מה שאחרי הנקודתיים, ושומרים על המירכאות והפסיקים.
// true פירושו מופעל, false פירושו כבוי.
window.CONFIG = {
  // מספר הטלפון כמו שהוא מוצג באתר
  phone: "058-668-6137",
  // אותו מספר לקישורי הוואטסאפ: קידומת 972, בלי ה-0 הראשון, בלי מקפים
  phoneIntl: "972586686137",
  // כתובת האתר, כמו שהיא מופיעה בהודעות השיתוף
  siteUrl: "https://israelchayotvteva-arch.github.io/melech-hachayot/",
  // שם החידון
  title: "מלך החיות",
  // כותרת המשנה
  subtitle: "טריוויית החנוכה הגדולה",
  // שאלת הפתיחה בדף הבית
  hook: "כמה אתם באמת מכירים את עולם החיות?",
  // כמה חידות בכל משחק: 15 או 20 בלבד
  questionsPerGame: 15,
  // לערבב את סדר התשובות
  shuffleAnswers: true,
  // מעבר לבד לחידה הבאה אחרי מספר שניות. 0 פירושו רק בלחיצה
  autoNextSeconds: 0,
  // אחרי שעונים: "short" מציג את הבחירה והתשובה הנכונה, "all" מציג את כל הארבע
  showAfterAnswer: "short",
  // תנועה בציורים
  animations: true,
  // תמונות אחרי התשובה, בחידות שיש להן תמונה
  showPictures: true,
  // מסך בין שער לשער
  showGates: true,
  // כרטיסי הפרסום של העסק, בין השערים ובסוף
  showPromoCards: true,
  // תעודה בסוף המשחק
  showCertificate: true,
  // הצעת חוברת החנוכה במתנה
  showBookletGift: true,
  // שיתוף מדף הבית
  showLandingShare: true,
  // כפתור הוספה לאנשי הקשר
  showContactButton: true,
  // להוסיף את כתובת האתר להודעות השיתוף
  shareIncludeSiteLink: true,
  // בשיתוף לחבר ולמשפחה: לבקש שההודעה תישלח דרך אבא או אמא
  askParentsLine: true,
  // שורת היוטיוב בסוף המשחק
  showYoutubeLine: false,
  // להשמיט מהאתר 20 חידות מהמאגר. שינוי כאן נכנס לתוקף רק אחרי בניה מחדש של האתר
  holdBackWhatsappQuiz: false
};
