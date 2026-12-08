// Pictures between the riddles (v9). Each card has one photo and one short line. A game shows five cards, one from each field in this order: general, shows, clubs, trips, lectures.
// When a field has several cards one of them is drawn. field: general = כללי, shows = הפעלות, clubs = חוגים, lectures = הרצאות, trips = טיולים.
// w, h: the real size of a photo that is not 4:3 (these photos are shown whole, never cropped). credit: "צילום: ..." text shown under the picture, if one is needed.
// The show photos (show-*.jpg) are the blurred, approved copies from photos-week-2026-12-08. The originals are never used.
// v9 photos round 8/12: the new af-* (Africa) and me-* (Israel with animals) photos come from photos-pool-2026-12-08. No credit line (photographer unknown). app.js never shows the same file twice in a game and avoids the previous game's photos on the same device.
// Wording round 8/12: every line matches its own photo. general = a plain caption; shows, clubs, trips, lectures = one promise for that service, nothing invented (no counts, prices, claims about results).
window.INTERLUDES = [
  {file:'me-snake-neck.jpg',  field:'general',  text:'ישראל מביא את הטבע אליכם!', alt:'ישראל עם נחש על הצוואר', w:1000, h:750},
  {file:'me-tortoise.jpg',    field:'general',  text:'צב ענק נח על מזרן אדום באולם, ולא ממהר לשום מקום.', alt:'צב ענק רגוע באולם התעמלות'},
  {file:'af-sea-urchin.jpg', field:'general', text:'קיפוד ים בכף היד, בחוף בקניה. הקוצים חדים, ולכן מחזיקים אותו בזהירות.', alt:'קיפוד ים בכף יד פתוחה מעל מים צלולים', w:900, h:1200},
  {file:'af-white-mongoose.jpg', field:'general', text:'נמייה לבנה על סלע, בקניה. את הצבע הזה לא רואים כל יום.', alt:'נמייה לבנה על סלע', w:904, h:1200},
  {file:'af-vervet-baby.jpg', field:'general', text:'קוף מחזיק גור קטן קרוב אליו, על סלע בקניה.', alt:'קוף מחזיק גור קטן על סלע', w:904, h:1200},
  {file:'af-waxbill.jpg', field:'general', text:'ציפור זעירה בכחול, עם כתם אדום בלחי. בעשב היבש כמעט לא רואים אותה.', alt:'ציפור זעירה כחולה עם לחי אדומה על הקרקע', w:1200, h:800},
  {file:'af-vervet-flame-tree.jpg', field:'general', text:'קוף יושב בעץ מלא פרחים אדומים, בקניה.', alt:'קוף יושב בעץ פורח באדום', w:1200, h:800},
  {file:'af-jeep-storm.jpg', field:'general', text:'שמיים כבדים מעל דרך עפר אדומה, והג׳יפ ממשיך בדרכו.', alt:'ג׳יפ ספארי על דרך עפר אדומה מתחת לשמיים סוערים', w:900, h:1200},
  {file:'af-storm-clouds.jpg', field:'general', text:'ענן ענק מעל דרך עפר אדומה בקניה. השמיים כאן גדולים מאוד.', alt:'ענן ענק מעל דרך עפר אדומה וג׳יפ רחוק', w:900, h:1200},
  {file:'af-sunset-acacia.jpg', field:'general', text:'השמש האדומה שוקעת מאחורי עץ שיטה. כך נגמר יום באפריקה.', alt:'שמש אדומה שוקעת מאחורי עץ שיטה', w:825, h:1100},
  {file:'af-beach-dhow.jpg', field:'general', text:'חוף חולי עם עצים, וסירה מסורתית במים הטורקיז. זה החוף בקניה.', alt:'חוף חולי עם עצים וסירה מסורתית במים טורקיז', w:1100, h:733},
  {file:'af-dhow-sea.jpg', field:'general', text:'סירה מסורתית על ים כחול, בחוף של קניה.', alt:'סירה מסורתית על ים כחול', w:1200, h:800},
  {file:'af-hills-waterhole.jpg', field:'general', text:'מישור ירוק, בריכת מים והרים רחוקים, ובעשב חיות רועות.', alt:'מישור ירוק עם בריכת מים והרים, וחיות רועות בעשב', w:675, h:1200},
  {file:'af-mombasa-tusks.jpg', field:'general', text:'שער ענק בצורת חטי פיל מעל הכביש הראשי במומבסה, בקניה.', alt:'שני שערי חטים לבנים ענקיים מעל כביש במומבסה', w:1200, h:800},
  {file:'show-hen.jpg',       field:'shows',    text:'ישראל מחזיק תרנגולת. פינת ליטוף עם חיות אמיתיות מגיעה עד אליכם.', alt:'ישראל מחזיק תרנגולת בהפעלה', w:1300, h:812},
  {file:'me-macaw.jpg', field:'shows', text:'תוכי מקאו על הכתף של ישראל. בהפעלה הילדים פוגשים תוכי גדול ממש מקרוב.', alt:'ישראל עם תוכי מקאו כחול וצהוב על הכתף', w:898, h:1200},
  {file:'me-owl.jpg', field:'shows', text:'ינשוף קטן ליד הלחי של ישראל. בהפעלה הילדים רואים אותו מקרוב וברוגע.', alt:'ישראל מחזיק ינשוף קטן ליד הלחי', w:898, h:1200},
  {file:'me-cockatoo-car.jpg', field:'shows', text:'קקדו לבן על הכתף של ישראל. ההפעלה באה אליכם, עם חיות אמיתיות.', alt:'ישראל ברכב עם קקדו לבן על הכתף', w:898, h:1200},
  {file:'me-two-parrots.jpg', field:'shows', text:'מקאו על היד וקקדו על הכתף. הפעלה אחת, ושני תוכים גדולים.', alt:'ישראל עם מקאו על היד וקקדו על הכתף', w:898, h:1200},
  {file:'show-lizards.jpg',   field:'clubs',    text:'שתי לטאות על היד של ישראל. בחוג הילדים לומדים להכיר זוחלים.', alt:'ישראל מחזיק שתי לטאות על היד', w:710, h:1067},
  {file:'show-tarantula.jpg', field:'clubs',    text:'טרנטולה על היד של ישראל. בחוג מכירים גם חיות שלא רגילים לראות מקרוב.', alt:'ישראל עם טרנטולה על היד', w:1040, h:1067},
  {file:'show-boa.jpg',       field:'clubs',    text:'בואה בידיים של ישראל. בחוג מסבירים לילדים על נחשים, ברוגע.', alt:'ישראל מחזיק בואה', w:930, h:925},
  {file:'me-iguana-hat.jpg', field:'clubs', text:'איגואנה ירוקה על היד של ישראל. בחוג הילדים לומדים על חיות מול חיה אמיתית.', alt:'ישראל בכובע ספארי עם איגואנה ירוקה על היד', w:898, h:1200},
  {file:'me-camel.jpg', field:'clubs', text:'ישראל מלטף גמל. בחוג שואלים כל שאלה על החיה, ומקבלים תשובה ברורה.', alt:'ישראל בכובע ספארי מלטף גמל', w:898, h:1200},
  {file:'me-tegu.jpg', field:'clubs', text:'לטאת טגו בשחור ולבן, מדרום אמריקה. בחוג מכירים חיות מרחבי העולם.', alt:'ישראל מחזיק לטאת טגו שחורה ולבנה', w:898, h:1200},
  {file:'af-elephants-water.jpg', field:'trips', text:'עדר פילים ליד בריכה באדמה אדומה. בטיול לאפריקה אפשר לפגוש אותם בטבע.', alt:'עדר פילים ליד בריכה באדמה אדומה'},
  {file:'af-impalas.jpg',         field:'trips', text:'אימפלות בעשב היבש. טיולים לאפריקה עם אוכל כשר.', alt:'עדר אימפלות בעשב יבש, ביניהן זכר עם קרניים'},
  {file:'af-sky-waterhole.jpg',   field:'trips', text:'ג׳יפים על דרך אדומה ליד בריכת מים. בטיול לאפריקה נוסעים בג׳יפ בין החיות.', alt:'שמיים עם עננים וג׳יפים על דרך אדומה ליד בריכת מים'},
  {file:'af-elephant.jpg',        field:'trips', text:'פיל גדול מול הרים רחוקים. בטיול לאפריקה יש גם הרצאות על החיות.', alt:'פיל בשדה עשב, הרים ברקע'},
  {file:'af-zebras.jpg',          field:'trips', text:'שתי זברות עומדות קרוב זו לזו. בטיול לאפריקה אפשר לפגוש זברות חופשיות.', alt:'שתי זברות בשדה'},
  {file:'af-elephant-front.jpg', field:'trips', text:'פיל מביט ישר למצלמה. כך נראה פיל מקרוב, בטיול לאפריקה.', alt:'פיל מביט אל המצלמה, עננים מעליו', w:1000, h:880},
  {file:'af-four-elephants.jpg', field:'trips', text:'ארבעה פילים ליד בריכה באדמה האדומה של קניה. הטיול כולל הרצאות על החיות שפוגשים.', alt:'ארבעה פילים ליד בריכת מים באדמה אדומה', w:1200, h:904},
  {file:'af-lioness-pond.jpg', field:'trips', text:'לביאה נחה בעשב הירוק ליד בריכה. בטיול לאפריקה מחפשים אריות בטבע.', alt:'לביאה שוכבת בעשב ירוק ליד בריכה, מאחור', w:900, h:900},
  {file:'af-elephant-river.jpg', field:'trips', text:'פיל על גדת הנהר. הטיולים שלנו לאפריקה הם בכשרות למהדרין.', alt:'פיל על גדת נהר', w:900, h:1200},
  {file:'af-kudu.jpg', field:'trips', text:'קודו עם קרניים ספירליות ארוכות. בטיול לאפריקה לומדים להכיר גם חיות כאלה.', alt:'קודו גדול עם קרניים ספירליות ליד שיח', w:675, h:1200},
  {file:'af-antelope.jpg', field:'trips', text:'אנטילופה עומדת לבד בסוואנה הרחבה. חיות חופשיות כאלה פוגשים בטיול לאפריקה.', alt:'אנטילופה עומדת בסוואנה פתוחה', w:1200, h:900},
  {file:'me-stage.jpg',       field:'lectures', text:'ישראל על הבמה, מול שלט ישראל חיות וטבע. הרצאה על בעלי חיים בשפה פשוטה.', alt:'ישראל על במה מול שלט ישראל חיות וטבע'},
  {file:'me-giraffes-kenya.jpg', field:'lectures', text:'ישראל בקניה, וג׳ירפות מאחוריו. הרצאה על אפריקה מפי מי שהיה שם.', alt:'ישראל בסלפי עם שתי ג׳ירפות מאחוריו, בקניה', w:751, h:1000},
  {file:'me-elephant-jeep.jpg', field:'lectures', text:'ישראל בג׳יפ ספארי, ופיל מאחוריו. הרצאה עם סיפורים מהשטח.', alt:'ישראל בג׳יפ ספארי ופיל מאחוריו', w:1200, h:900}
];
