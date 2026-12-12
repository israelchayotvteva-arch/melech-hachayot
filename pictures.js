// התמונות שמופיעות אחרי כל תשובה.
//
// איך זה עובד: לכל חידה יש תמונה. אם יש צילום אמיתי, מציגים אותו. אם אין, מציגים איור זמני.
//
// להחליף איור זמני בצילום אמיתי (שינוי בקובץ אחד):
//   1. שומרים את הצילום בתיקייה  assets/photos  בשם של מזהה החידה, למשל  assets/photos/q25.jpg
//   2. זהו. האתר מחפש לבד קובץ בשם הזה, ואם הוא קיים מציג אותו במקום האיור.
//   3. אם צריך כיתוב קטן בפינה (למשל קרדיט צילום), מוסיפים שורה אחת ל-PHOTO_NOTES למטה.
//      קרדיט צילום רק לצילום שנבחר: "צילום: חיים דיקמן". בלי כיתוב, לא מופיע כלום בפינה.
//
// איורי הביניים נמצאים ב-assets/cards. בגלל שהם זמניים, הכיתוב מתחתם הוא "איור".

// מזהה חידה -> שם קובץ האיור (assets/cards/<שם>.svg)
window.CARD_OF = {
  q01: 'cheetah', q02: 'blue_whale', q05: 'elephant', q07: 'koala', q08: 'platypus', q09: 'camel',
  q10: 'bat', q11: 'ant', q12: 'dolphin', q13: 'bee', q14: 'chameleon', q15: 'sloth', q16: 'owl',
  q17: 'salmon', q19: 'ibex', q20: 'oryx', q21: 'lion', q22: 'penguin', q23: 'giraffe', q25: 'hippo',
  q26: 'rhino', q27: 'elephant', q28: 'giraffe', q29: 'cheetah', q30: 'whale_shark', q31: 'sea_turtle',
  q33: 'sea_otter', q34: 'axolotl',
  n02: 'koala', n03: 'flamingo', n04: 'ostrich', n05: 'falcon', n06: 'frigatebird', n07: 'crow',
  n08: 'hoopoe', n09: 'snake', n10: 'snake', n11: 'tortoise', n12: 'crocodile', n14: 'corn_snake',
  n15: 'hamster', n16: 'hamster_white', n17: 'hamster', n18: 'shark', n19: 'sperm_whale',
  n20: 'humpback', n23: 'bee', n24: 'termites', n25: 'frog', n27: 'hedgehog', n28: 'rhino',
  n29: 'okapi', n30: 'leopard', n32: 'wildebeest', n33: 'asian_elephant', n34: 'camel', n35: 'hippo',
  n36: 'cow', n37: 'giraffe', n38: 'gazelle', n39: 'ant', n40: 'ibex', n42: 'panda', n43: 'penguin',
  n101: 'squirrel', n102: 'beaver', n103: 'red_fox', n104: 'brown_bear', n105: 'red_deer', n106: 'zebra', n107: 'bison', n108: 'woodpecker', n109: 'peacock', n110: 'pelican', n111: 'common_crane', n112: 'marine_iguana', n113: 'komodo_dragon', n114: 'starfish', n115: 'hermit_crab', n116: 'manta_ray', n117: 'ladybug', n118: 'praying_mantis', n119: 'garden_snail', n120: 'orb_weaver', n121: 'wolf_spider', n122: 'peacock_spider', n123: 'diving_bell_spider'
};

// שם החיה בעברית, לכיתוב ולתיאור לקורא מסך
window.CARD_NAME = {
  cheetah: 'ברדלס', blue_whale: 'לוויתן כחול', elephant: 'פיל אפריקני', asian_elephant: 'פיל אסייתי',
  koala: 'קואלה', platypus: 'ברווזן', camel: 'גמל', bat: 'עטלף', ant: 'נמלה', dolphin: 'דולפין',
  bee: 'דבורה', chameleon: 'זיקית', sloth: 'עצלן', owl: 'ינשוף', salmon: 'סלמון', ibex: 'יעל',
  oryx: 'ראם', lion: 'אריה', penguin: 'פינגווין', giraffe: 'ג׳ירפה', hippo: 'היפופוטם', rhino: 'קרנף',
  whale_shark: 'כריש לווייתני', sea_turtle: 'צב ים', sea_otter: 'לוטרת ים', axolotl: 'אקסולוטל',
  flamingo: 'פלמינגו', ostrich: 'יען', falcon: 'בז נודד', frigatebird: 'פריגטה', crow: 'עורב קלדוני',
  hoopoe: 'דוכיפת', snake: 'נחש', corn_snake: 'כרכן התירס', tortoise: 'צב יבשה', crocodile: 'תנין',
  hamster: 'אוגר', hamster_white: 'אוגר לבן', shark: 'כריש', sperm_whale: 'לוויתן זרע',
  humpback: 'לוויתן גיבן', termites: 'טרמיטים', frog: 'צפרדע', hedgehog: 'קיפוד', okapi: 'אוקפי',
  leopard: 'נמר', wildebeest: 'גנו', cow: 'פרה', gazelle: 'צבי', panda: 'פנדה ענקית',
  horse: 'סוס', rabbit: 'ארנבת', cat: 'חתול בית', gorilla: 'גורילת הרים', baboon: 'בבון', kangaroo: 'קנגורו', buffalo: 'תאו אפריקני',
  squirrel: 'סנאי', beaver: 'בונה', red_fox: 'שועל אדום', brown_bear: 'דוב חום', red_deer: 'האייל האציל', zebra: 'זברה', bison: 'ביזון אמריקאי', woodpecker: 'נקר', peacock: 'טווס', pelican: 'שקנאי', common_crane: 'עגור אפור', marine_iguana: 'איגואנה ימית', komodo_dragon: 'דרקון קומודו', starfish: 'כוכב ים', hermit_crab: 'סרטן נזיר', manta_ray: 'המנטה הענקית', ladybug: 'פרת משה רבנו', praying_mantis: 'גמל שלמה', garden_snail: 'חילזון', orb_weaver: 'עכביש אורג רשת עגולה', wolf_spider: 'עכביש זאב', peacock_spider: 'קופצן טווסי', diving_bell_spider: 'עכביש הבועה'
};

// חידות עם תשובות מצוירות: ארבע התשובות הן ארבע חיות שונות, וכל תשובה מוצגת כתמונה במקום כשם.
// הרשימה לפי סדר התשובות ב-data.js (תשובה ראשונה, שנייה, שלישית, רביעית), והערך הוא שם האיור ב-assets/cards.
// השם הכתוב נשמר לקורא מסך ומופיע מתחת לתמונה אחרי שעונים.
// להחזיר חידה לשמות כתובים: למחוק את השורה שלה כאן. לכבות הכול: pictureAnswers: false ב-config.js.
window.PICTURE_OPTIONS = {
  q02: ['shark', 'blue_whale', 'giraffe', 'elephant'],
  n04: ['owl', 'giraffe', 'ostrich', 'elephant'],
  q34: ['rabbit', 'owl', 'dolphin', 'axolotl'],
  n19: ['elephant', 'sperm_whale', 'giraffe', 'gorilla'],
  n30: ['cheetah', 'cat', 'leopard', 'lion'],
  n32: ['wildebeest', 'rhino', 'baboon', 'giraffe'],
  n37: ['rabbit', 'camel', 'horse', 'giraffe'],
  n38: ['gazelle', 'ostrich', 'cheetah', 'horse'],
  n02: ['rabbit', 'koala', 'horse', 'kangaroo'],
  q23: ['leopard', 'buffalo', 'giraffe', 'rhino']
};

// צילומים אמיתיים שיש להם כיתוב או תיאור מיוחד. אין חובה לרשום כאן צילום.
// cap = כיתוב קטן בפינה. alt = תיאור לקורא מסך.
// בתמונת בינה מלאכותית כותבים "הדמיה".
window.PHOTO_NOTES = {
  q05: {cap: 'הדמיה', alt: 'הדמיה: פילה וגור פיל לצידה'},
  n09: {cap: 'הדמיה', alt: 'הדמיה: נחש מוציא את לשונו המפוצלת'},
  n25: {cap: 'הדמיה', alt: 'הדמיה: צפרדע ירוקה על אבן ליד מים'}
};

// צילומי הדמיה שנוצרו בבינה מלאכותית (assets/ai/<שם>.jpg). חיה שמופיעה כאן מוצגת בצילום במקום באיור המצויר, כשההגדרה aiPictures ב-config.js פועלת.
// להחזיר חיה אחת לאיור מצויר: למחוק אותה מהרשימה.
window.AI_PICS = ['ant', 'asian_elephant', 'axolotl', 'baboon', 'bat', 'bee', 'blue_whale', 'buffalo', 'camel', 'cat', 'chameleon', 'cheetah', 'corn_snake', 'cow', 'crocodile', 'crow', 'dolphin', 'elephant', 'falcon', 'flamingo', 'frigatebird', 'frog', 'gazelle', 'giraffe', 'gorilla', 'hamster', 'hamster_white', 'hedgehog', 'hippo', 'hoopoe', 'horse', 'humpback', 'ibex', 'kangaroo', 'koala', 'leopard', 'lion', 'okapi', 'oryx', 'ostrich', 'owl', 'panda', 'penguin', 'platypus', 'rabbit', 'rhino', 'salmon', 'sea_otter', 'sea_turtle', 'shark', 'sloth', 'snake', 'sperm_whale', 'termites', 'tortoise', 'whale_shark', 'wildebeest', 'squirrel', 'beaver', 'red_fox', 'brown_bear', 'red_deer', 'zebra', 'bison', 'woodpecker', 'peacock', 'pelican', 'common_crane', 'marine_iguana', 'komodo_dragon', 'starfish', 'hermit_crab', 'manta_ray', 'ladybug', 'praying_mantis', 'garden_snail', 'orb_weaver', 'wolf_spider', 'peacock_spider', 'diving_bell_spider'];
// v9: the only ids that have a real photo in assets/photos/. The game looks only for these, so it makes no requests that end in "not found".
window.REAL_PHOTOS = ['q05', 'n09', 'n25'];

// winter cards (12/2026): pictures, names and AI images of the winter questions
Object.assign(window.CARD_OF, {w01: 'penguin', w02: 'arctic_fox', w03: 'polar_bear', w04: 'frog', w05: 'snowshoe_hare', w06: 'japanese_macaque', w07: 'reindeer', w08: 'reindeer', w09: 'musk_ox', w10: 'snow_leopard', w11: 'bee', w12: 'hedgehog', w13: 'rock_hyrax', w14: 'fire_salamander', w16: 'starling', w17: 'robin', w18: 'garden_snail', w20: 'snowy_owl', w21: 'beaver', w22: 'vole', w23: 'walrus', w24: 'snowflake', w25: 'dormouse'});
Object.assign(window.CARD_NAME, {"arctic_fox":"שועל השלג","polar_bear":"דוב הקוטב","snowshoe_hare":"ארנבת השלג","japanese_macaque":"מקוק יפני","reindeer":"אייל הצפון","musk_ox":"כבש המושק","snow_leopard":"נמר השלג","rock_hyrax":"שפן סלע","fire_salamander":"סלמנדרה מצויה","starling":"זרזיר","robin":"אדום החזה","snowy_owl":"אוח השלג","vole":"נברן","walrus":"ניבתן","snowflake":"פתית שלג","dormouse":"נמנמן"});
window.AI_PICS.push(...["arctic_fox","polar_bear","snowshoe_hare","japanese_macaque","reindeer","musk_ox","snow_leopard","rock_hyrax","fire_salamander","starling","robin","snowy_owl","vole","walrus","snowflake","dormouse"]);
Object.assign(window.CARD_OF, {w29: 'ladybug', w38: 'snake', w40: 'bat', w41: 'sea_otter', w42: 'humpback', w43: 'polar_bear'});
