export const topicsData = [
  {
    id: "home",
    title: "PostgreSQL Home",
    category: "Asoslar",
    explanation: `### PostgreSQL-ga Xush Kelibsiz!

PostgreSQL (ko'pincha **Postgres** deb ataladi) - bu dunyodagi eng ilg'or, ochiq kodli (open-source) **ob'ekt-relyatsion ma'lumotlar bazasini boshqarish tizimi** (ORDBMS).

U 30 yildan ortiq faol rivojlanish tarixiga ega bo'lib, ishonchliligi, funksional imkoniyatlari va yuqori unumdorligi tufayli butun dunyo bo'ylab dasturchilar va kompaniyalar tomonidan keng qo'llaniladi.

#### Ushbu O'quv Dasturining Maqsadi:
Siz bu erda PostgreSQL asoslarini bosqichma-bosqich o'rganasiz. Platformada har bir mavzuni o'qib bo'lgach:
1. **Yopiq test** orqali bilimingizni tekshirasiz.
2. **Ochiq savollarga** javob yozasiz.
3. **Jonli SQL muharririda** haqiqiy so'rovlarni yozib, ularni avtomatik tarzda tekshirasiz.

O'ng tomondagi **Jonli Ma'lumotlar Bazasi (Live Database)** oynasida yozgan so'rovlaringiz natijasida jadvallar qanday o'zgarayotganini real vaqtda ko'rib turasiz. Qani boshladik!`,
    quiz: {
      question: "PostgreSQL nima?",
      options: [
        "Faqat no-SQL ma'lumotlar bazasi",
        "Ob'ekt-relyatsion ma'lumotlar bazasini boshqarish tizimi (ORDBMS)",
        "Operatsion tizim",
        "Frontend freymvork"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "PostgreSQL ochiq kodlimi yoki pullik (tijorat)? (Javobni 'ochiq kodli' yoki 'pullik' deb yozing)",
      correctAnswer: "ochiq kodli"
    },
    practice: {
      instructions: "Ushbu kirish qismida SQL so'rov yozish shart emas. Shunchaki `SELECT 'Salom Postgres!' AS salom;` so'rovini yozib, natijani ko'ring va 'Tekshirish' tugmasini bosing.",
      expectedQuery: "SELECT 'Salom Postgres!' AS salom;",
      hint: "So'rov maydoniga `SELECT 'Salom Postgres!' AS salom;` deb yozing va pastdagi 'Tekshirish' tugmasini bosing.",
      successMessage: "Ajoyib! Siz birinchi so'rovingizni muvaffaqiyatli bajardingiz!"
    }
  },
  {
    id: "intro",
    title: "PostgreSQL Intro",
    category: "Asoslar",
    explanation: `### PostgreSQL nima va u nima uchun kerak?

PostgreSQL - relyatsion (jadval ko'rinishidagi) va relyatsion bo'lmagan (masalan, JSON) ma'lumotlar bilan ishlash imkonini beruvchi tizimdir. 

#### Asosiy Xususiyatlari:
* **Ishonchlilik (ACID muvofiqligi):** Tranzaksiyalarning to'liq va xavfsiz bajarilishini kafolatlaydi (Atomicity, Consistency, Isolation, Durability).
* **Ko'p qirralilik:** SQL standartlarini juda mukammal qo'llab-quvvatlaydi, shuningdek JSON, XML va massivlar bilan ishlashga imkon beradi.
* **Kengaytiriluvchanlik (Extensibility):** O'z funksiyalaringizni, ma'lumot turlaringizni va indekslaringizni yaratishingiz mumkin.
* **Masshtablanuvchanlik:** Juda ulkan hajmdagi ma'lumotlar (terabaytlab) bilan oson ishlay oladi.

PostgreSQL yirik kompaniyalar (Apple, Instagram, Reddit, Skype va boshqalar) tomonidan eng muhim ma'lumotlarni saqlash uchun ishlatiladi.`,
    quiz: {
      question: "Tranzaksiyalarning to'liq va xavfsiz bajarilishini kafolatlovchi xususiyatlar to'plami nima deyiladi?",
      options: [
        "REST API",
        "ACID",
        "HTML5",
        "JSON"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "PostgreSQL tranzaksiyalarning xavfsizligini ta'minlashda qaysi 4 harfli qisqartma standartga amal qiladi?",
      correctAnswer: "ACID"
    },
    practice: {
      instructions: "Keling, tizimning ishlashini tekshiramiz. `SELECT 100 + 200 AS natija;` so'rovini bajaring.",
      expectedQuery: "SELECT 100 + 200 AS natija;",
      hint: "Matn maydoniga `SELECT 100 + 200 AS natija;` deb yozing.",
      successMessage: "Hisob-kitob so'rovi to'g'ri bajarildi!"
    }
  },
  {
    id: "install",
    title: "PostgreSQL Install",
    category: "Asoslar",
    explanation: `### PostgreSQL-ni Kompyuterga O'rnatish

PostgreSQL-ni o'rnatish juda oson. Rasmiy veb-sayt (https://www.postgresql.org/download/) orqali operatsion tizimingizga mos paketni yuklab olishingiz mumkin.

#### O'rnatish Bosqichlari (Windows/macOS uchun):
1. **O'rnatuvchini yuklab oling:** EnterpriseDB (EDB) tomonidan taqdim etilgan o'rnatish faylini yuklab oling.
2. **Kutubxonalarni tanlang:** O'rnatish jarayonida quyidagilarni belgilang:
   * **PostgreSQL Server** (Ma'lumotlar bazasi yadrosi)
   * **pgAdmin 4** (Grafik interfeys)
   * **Stack Builder** (Qo'shimcha drayverlar uchun, shart emas)
   * **Command Line Tools** (psql konsoli)
3. **Parol o'rnating:** Superuser \`postgres\` uchun kuchli parol kiriting. Bu parolni unutmang!
4. **Port raqami:** Standart port **5432** hisoblanadi. Uni o'zgartirmasdan qoldirish tavsiya etiladi.
5. **Locale (Hududiy sozlamalar):** Standart holatda (Default locale) qoldiring.`,
    quiz: {
      question: "PostgreSQL serverining standart port raqami qaysi?",
      options: [
        "8080",
        "3306",
        "5432",
        "27017"
      ],
      correctAnswer: 2
    },
    openQuiz: {
      question: "PostgreSQL o'rnatilganda avtomatik ravishda yaratiladigan asosiy super-foydalanuvchi (superuser) nomi nima?",
      correctAnswer: "postgres"
    },
    practice: {
      instructions: "PostgreSQL port raqamini tekshirish uchun ushbu so'rovni bajaring: `SELECT 5432 AS port;`",
      expectedQuery: "SELECT 5432 AS port;",
      hint: "`SELECT 5432 AS port;` yozing.",
      successMessage: "Ajoyib! Endi port raqamini eslab qolasiz deb umid qilamiz!"
    }
  },
  {
    id: "getstarted",
    title: "PostgreSQL Get Started",
    category: "Asoslar",
    explanation: `### SQL Shell (psql) orqali ishni boshlash

PostgreSQL o'rnatilgach, u bilan aloqa o'rnatishning eng oddiy usuli - terminal yoki komanda satridan **psql** konsol dasturini ishga tushirishdir.

#### Terminal orqali ulanish buyrug'i:
\`\`\`bash
psql -U postgres
\`\`\`
Bu erda \`-U\` parametri foydalanuvchi nomini anglatadi (bizda \`postgres\`). Buyruq kiritilgach, sizdan o'rnatish vaqtida yaratgan parolingiz so'raladi.

#### Asosiy psql buyruqlari (Meta-komandalar):
* \`\\l\` - Tizimdagi barcha ma'lumotlar bazalari ro'yxatini ko'rish.
* \`\\c database_name\` - Ma'lum bir ma'lumotlar bazasiga ulanish.
* \`\\dt\` - Joriy bazadagi barcha jadvallar ro'yxatini ko'rish.
* \`\\d table_name\` - Jadvalning strukturasini (ustunlari va ma'lumot turlarini) ko'rish.
* \`\\q\` - psql konsolidan chiqish.`,
    quiz: {
      question: "psql konsolida barcha jadvallar ro'yxatini ko'rish uchun qaysi meta-komanda ishlatiladi?",
      options: [
        "\\l",
        "\\dt",
        "\\d",
        "\\q"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "psql terminalidan chiqish uchun qaysi meta-komanda yoziladi?",
      correctAnswer: "\\q"
    },
    practice: {
      instructions: "Keling, tizim versiyasini aniqlaymiz. Quyidagi so'rovni yozing: `SELECT version();`",
      expectedQuery: "SELECT version();",
      hint: "`SELECT version();` yozing. Bu joriy ishlayotgan PostgreSQL versiyasini qaytaradi.",
      successMessage: "Ajoyib! Tizim versiyasi haqidagi ma'lumot muvaffaqiyatli chiqarildi!"
    }
  },
  {
    id: "pgadmin",
    title: "PostgreSQL pgAdmin 4",
    category: "Asoslar",
    explanation: `### pgAdmin 4 grafik interfeysi

**pgAdmin 4** - bu PostgreSQL ma'lumotlar bazasini boshqarish uchun eng mashhur va oson grafik foydalanuvchi interfeysidir (GUI). U veb-brauzerda yoki alohida desktop dastur sifatida ishlaydi.

#### pgAdmin 4 da bajarilishi mumkin bo'lgan ishlar:
1. **Serverga ulanish:** Chap tarafdagi 'Servers' bo'limini kengaytirib, o'rnatilgan serverni tanlang va parolingizni kiriting.
2. **Baza yaratish:** 'Databases' ustiga sichqonchaning o'ng tugmasini bosib, \`Create -> Database...\` tanlang.
3. **Query Tool (So'rovlar oynasi):** Istalgan ma'lumotlar bazasini tanlab, yuqori paneldagi **Query Tool** (chaqmoq yoki qalam belgisi) tugmasini bossangiz, SQL so'rovlar yozish oynasi ochiladi.
4. **Natijalarni ko'rish:** Yozgan SQL so'rovingizni ishga tushirish uchun **F5** yoki 'Play' tugmasini bosasiz va natijalar 'Data Output' bo'limida aks etadi.`,
    quiz: {
      question: "pgAdmin 4 da SQL so'rovlar yozish uchun qaysi instrumental oyna ochiladi?",
      options: [
        "Console Tool",
        "Query Tool",
        "Dashboard",
        "Schema Builder"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "pgAdmin 4 da yozilgan SQL so'rovlarini ishga tushirish uchun klaviaturadagi qaysi funksional tugma (F-key) ishlatiladi?",
      correctAnswer: "F5"
    },
    practice: {
      instructions: "Query Tool oynasida oddiy hisoblash bajaramiz. `SELECT 50 * 50 AS hisob;` so'rovini bajaring.",
      expectedQuery: "SELECT 50 * 50 AS hisob;",
      hint: "`SELECT 50 * 50 AS hisob;` deb yozing.",
      successMessage: "Barakalla! pgAdmin bilan ishlashni boshlashga tayyorsiz!"
    }
  },
  {
    id: "create_table",
    title: "PostgreSQL CREATE TABLE",
    category: "Ma'lumotlar Bazasi",
    explanation: `### CREATE TABLE - Jadval yaratish

Relyatsion ma'lumotlar bazasida ma'lumotlar jadvallarda (tables) saqlanadi. Jadval yaratish uchun \`CREATE TABLE\` buyrug'i ishlatiladi.

#### Sintaksis:
\`\`\`sql
CREATE TABLE jadval_nomi (
    ustun1 ma'lumot_turi cheklovlar,
    ustun2 ma'lumot_turi cheklovlar,
    ...
);
\`\`\`

#### Keng tarqalgan ma'lumot turlari:
* \`INT\` yoki \`INTEGER\` - Butun sonlar.
* \`VARCHAR(max_length)\` - Cheklangan uzunlikdagi matn.
* \`TEXT\` - Cheklanmagan uzunlikdagi matn.
* \`DATE\` - Sana (YYYY-MM-DD).
* \`BOOLEAN\` - \`TRUE\` yoki \`FALSE\` qiymat.

#### Cheklovlar (Constraints):
* \`PRIMARY KEY\` - Ustunni jadval uchun unikal identifikator sifatida belgilaydi.
* \`NOT NULL\` - Ustunga bo'sh (\`NULL\`) qiymat kiritishni taqiqlaydi.
* \`UNIQUE\` - Ustundagi barcha qiymatlar bir-biridan farqli bo'lishini ta'minlaydi.

#### Misol:
\`\`\`sql
CREATE TABLE foydalanuvchilar (
    id INT PRIMARY KEY,
    ism VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE
);
\`\`\``,
    quiz: {
      question: "Jadvaldagi qatorning yagona (unikal) identifikatori bo'lgan cheklov qanday ataladi?",
      options: [
        "NOT NULL",
        "FOREIGN KEY",
        "PRIMARY KEY",
        "DEFAULT"
      ],
      correctAnswer: 2
    },
    openQuiz: {
      question: "Ustunga bo'sh (null) qiymat kiritilishini taqiqlovchi SQL cheklovi qaysi? (Ikki so'zdan iborat)",
      correctAnswer: "NOT NULL"
    },
    practice: {
      instructions: "Keling, `xodimlar` nomli jadval yaratamiz. Unda quyidagi ustunlar bo'lsin: `id` (INTEGER turida va PRIMARY KEY), `ism` (VARCHAR(50) turida va NOT NULL), hamda `lavozim` (VARCHAR(50) turida).",
      expectedQuery: "CREATE TABLE xodimlar (id INTEGER PRIMARY KEY, ism VARCHAR(50) NOT NULL, lavozim VARCHAR(50));",
      hint: "Yordam: `CREATE TABLE xodimlar (id INT PRIMARY KEY, ism VARCHAR(50) NOT NULL, lavozim VARCHAR(50));` yozing.",
      successMessage: "Ajoyib! `xodimlar` jadvali muvaffaqiyatli yaratildi va bazada paydo bo'ldi!"
    }
  },
  {
    id: "insert_into",
    title: "PostgreSQL INSERT INTO",
    category: "Ma'lumotlar Bazasi",
    explanation: `### INSERT INTO - Jadvalga ma'lumot qo'shish

Jadval yaratilgandan so'ng, unga yangi ma'lumotlar qatorini qo'shish uchun \`INSERT INTO\` buyrug'i ishlatiladi.

#### Sintaksis:
\`\`\`sql
INSERT INTO jadval_nomi (ustun1, ustun2, ustun3)
VALUES (qiymat1, qiymat2, qiymat3);
\`\`\`

*Agar jadvaldagi barcha ustunlarga tartib bo'yicha qiymat kiritayotgan bo'lsangiz, ustunlar nomini yozmasangiz ham bo'ladi:*
\`\`\`sql
INSERT INTO jadval_nomi
VALUES (qiymat1, qiymat2, qiymat3);
\`\`\`

#### Muhim qoidalar:
* Matnli (\`VARCHAR\`, \`TEXT\`) va sana (\`DATE\`) qiymatlari **bittalik tirnoq** (\`'\`) ichida yozilishi shart.
* Sonli (\`INT\`, \`DECIMAL\`) qiymatlar tirnoqsiz yoziladi.

#### Misol:
\`\`\`sql
INSERT INTO foydalanuvchilar (id, ism, email)
VALUES (1, 'Alijon', 'ali@mail.com');
\`\`\``,
    quiz: {
      question: "SQL-da matnli qiymatlarni kiritishda qaysi tirnoq belgisidan foydalanish shart?",
      options: [
        "Qo'shtirnoq (\")",
        "Bittalik tirnoq (')",
        "Teskari tirnoq (`)",
        "Tirnoq kerak emas"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Jadvalga yangi ma'lumot qo'shish uchun qaysi SQL operatorlar juftligi ishlatiladi? (Masalan: SELECT FROM emas, ...)",
      correctAnswer: "INSERT INTO"
    },
    practice: {
      instructions: "Avvalgi darsdagi `xodimlar` jadvaliga yangi xodim qo'shing. `id` = 1, `ism` = 'Valijon', `lavozim` = 'Dasturchi' bo'lsin.",
      expectedQuery: "INSERT INTO xodimlar (id, ism, lavozim) VALUES (1, 'Valijon', 'Dasturchi');",
      hint: "`INSERT INTO xodimlar (id, ism, lavozim) VALUES (1, 'Valijon', 'Dasturchi');` so'rovini kiriting.",
      successMessage: "Ajoyib! Valijon muvaffaqiyatli ravishda xodimlar jadvaliga qo'shildi!"
    }
  },
  {
    id: "fetch_data",
    title: "PostgreSQL Fetch Data",
    category: "Ma'lumotlar Bazasi",
    explanation: `### Fetch Data - SELECT yordamida ma'lumotlarni o'qish

Jadvaldagi ma'lumotlarni ekranga chiqarish (yuklab olish) uchun eng ko'p ishlatiladigan SQL buyrug'i - **SELECT** dir.

#### Sintaksis:
* Barcha ustunlarni olish uchun yulduzcha (\`*\`) belgisi ishlatiladi:
\`\`\`sql
SELECT * FROM jadval_nomi;
\`\`\`

* Faqat kerakli ustunlarni tanlab olish uchun:
\`\`\`sql
SELECT ustun1, ustun2 FROM jadval_nomi;
\`\`\`

#### Misol:
\`\`\`sql
-- Barcha ma'lumotlarni olish
SELECT * FROM foydalanuvchilar;

-- Faqat ism va emailni olish
SELECT ism, email FROM foydalanuvchilar;
\`\`\``,
    quiz: {
      question: "SQL-da jadvaldagi BARCHA ustunlarni tanlash uchun qaysi maxsus belgi ishlatiladi?",
      options: [
        "Suroq (?)",
        "Yulduzcha (*)",
        "Panjara (#)",
        "Foiz (%)"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Jadvaldan ma'lumotlarni o'qib olish va olish uchun qaysi SQL buyrug'i ishlatiladi?",
      correctAnswer: "SELECT"
    },
    practice: {
      instructions: "Biz yaratgan va ma'lumot qo'shgan `xodimlar` jadvalidagi barcha ma'lumotlarni ekranga chiqaring (SELECT yordamida).",
      expectedQuery: "SELECT * FROM xodimlar;",
      hint: "`SELECT * FROM xodimlar;` deb yozing.",
      successMessage: "Ajoyib! Endi jadvaldagi ma'lumotlarni vizual ko'rib turibsiz."
    }
  },
  {
    id: "add_column",
    title: "PostgreSQL ADD COLUMN",
    category: "Ma'lumotlar Bazasi",
    explanation: `### ADD COLUMN - Jadvalga yangi ustun qo'shish

Vaqt o'tishi bilan jadval strukturasini o'zgartirish va yangi ustunlar qo'shish talab etilishi mumkin. Buning uchun \`ALTER TABLE\` buyrug'i bilan birga \`ADD COLUMN\` qo'llanadi.

#### Sintaksis:
\`\`\`sql
ALTER TABLE jadval_nomi
ADD COLUMN yangi_ustun_nomi ma'lumot_turi cheklovlar;
\`\`\`

#### Misol:
Foydalanuvchilar jadvaliga tug'ilgan kun ustunini qo'shamiz:
\`\`\`sql
ALTER TABLE foydalanuvchilar
ADD COLUMN tugilgan_sana DATE;
\`\`\``,
    quiz: {
      question: "Mavjud jadval strukturasini o'zgartirish (ustun qo'shish, o'chirish va h.k.) uchun qaysi buyruq ishlatiladi?",
      options: [
        "UPDATE TABLE",
        "MODIFY TABLE",
        "ALTER TABLE",
        "REPLACE TABLE"
      ],
      correctAnswer: 2
    },
    openQuiz: {
      question: "Jadvalga yangi ustun qo'shish uchun ALTER TABLE buyrug'idan so'ng qaysi kalit so'zlar yoziladi? (Masalan: ... yangi_ustun INT)",
      correctAnswer: "ADD COLUMN"
    },
    practice: {
      instructions: "`xodimlar` jadvaliga `maosh` nomli butun sonli (INTEGER) yangi ustun qo'shing.",
      expectedQuery: "ALTER TABLE xodimlar ADD COLUMN maosh INTEGER;",
      hint: "`ALTER TABLE xodimlar ADD COLUMN maosh INTEGER;` so'rovini bajaring.",
      successMessage: "Jadvalga 'maosh' ustuni muvaffaqiyatli qo'shildi!"
    }
  },
  {
    id: "update",
    title: "PostgreSQL UPDATE",
    category: "Ma'lumotlar Bazasi",
    explanation: `### UPDATE - Ma'lumotlarni yangilash

Jadval ichidagi mavjud qatorlarning qiymatlarini o'zgartirish uchun \`UPDATE\` operatori ishlatiladi.

#### Sintaksis:
\`\`\`sql
UPDATE jadval_nomi
SET ustun1 = yangi_qiymat1, ustun2 = yangi_qiymat2
WHERE shart;
\`\`\`

> [!WARNING]
> \`UPDATE\` so'rovida \`WHERE\` shartini yozishni aslo unutmang! Agar \`WHERE\` sharti qo'yilmasa, jadvaldagi **barcha qatorlardagi** ma'lumotlar o'zgarib ketadi!

#### Misol:
id raqami 1 bo'lgan foydalanuvchining ismini o'zgartirish:
\`\`\`sql
UPDATE foydalanuvchilar
SET ism = 'Dilshod'
WHERE id = 1;
\`\`\``,
    quiz: {
      question: "UPDATE so'rovida WHERE sharti yozilmasa nima sodir bo'ladi?",
      options: [
        "Hech narsa o'zgarmaydi va xato beradi",
        "Faqat birinchi qator o'zgaradi",
        "Jadvaldagi barcha qatorlar ko'rsatilgan qiymatga o'zgarib ketadi",
        "Faqat oxirgi qator o'zgaradi"
      ],
      correctAnswer: 2
    },
    openQuiz: {
      question: "UPDATE buyrug'ida qaysi kalit so'z yordamida o'zgarishi kerak bo'lgan ustun va uning yangi qiymati belgilanadi? (Masalan: UPDATE xodimlar ... maosh = 5000)",
      correctAnswer: "SET"
    },
    practice: {
      instructions: "`xodimlar` jadvalidagi `id` = 1 bo'lgan xodimning (Valijon) maoshini `5000000` (5 million) qilib o'zgartiring.",
      expectedQuery: "UPDATE xodimlar SET maosh = 5000000 WHERE id = 1;",
      hint: "`UPDATE xodimlar SET maosh = 5000000 WHERE id = 1;` deb yozing.",
      successMessage: "Valijonning maoshi muvaffaqiyatli tarzda yangilandi!"
    }
  },
  {
    id: "alter_column",
    title: "PostgreSQL ALTER COLUMN",
    category: "Ma'lumotlar Bazasi",
    explanation: `### ALTER COLUMN - Ustun turini yoki cheklovlarini o'zgartirish

Jadvaldagi ustunning ma'lumot turini (data type) o'zgartirish uchun \`ALTER TABLE ... ALTER COLUMN ... TYPE ...\` buyrug'i qo'llaniladi.

#### Sintaksis:
\`\`\`sql
ALTER TABLE jadval_nomi
ALTER COLUMN ustun_nomi TYPE yangi_malumot_turi;
\`\`\`

#### Misol:
\`ism\` ustunining ma'lumot turini \`VARCHAR(100)\` ga o'zgartirish:
\`\`\`sql
ALTER TABLE foydalanuvchilar
ALTER COLUMN ism TYPE VARCHAR(100);
\`\`\``,
    quiz: {
      question: "Ustun ma'lumot turini o'zgartirish uchun ALTER COLUMN bilan birga qaysi kalit so'z ishlatiladi?",
      options: [
        "SET",
        "TYPE",
        "CHANGE",
        "MODIFY"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Ustun ma'lumot turini o'zgartirish uchun ishlatiladigan SQL kalit so'zi (Type so'zidan oldin keladi)? (Masalan: ALTER TABLE x ... COLUMN ism ... VARCHAR(100))",
      correctAnswer: "TYPE"
    },
    practice: {
      instructions: "`xodimlar` jadvalidagi `lavozim` ustunining ma'lumot turini `VARCHAR(100)` ga o'zgartiring.",
      expectedQuery: "ALTER TABLE xodimlar ALTER COLUMN lavozim TYPE VARCHAR(100);",
      hint: "`ALTER TABLE xodimlar ALTER COLUMN lavozim TYPE VARCHAR(100);` so'rovini bajaring.",
      successMessage: "Ustun turi muvaffaqiyatli o'zgartirildi!"
    }
  },
  {
    id: "drop_column",
    title: "PostgreSQL DROP COLUMN",
    category: "Ma'lumotlar Bazasi",
    explanation: `### DROP COLUMN - Ustunni o'chirish

Agar jadvaldagi biror ustun endi kerak bo'lmasa, uni jadvaldan butunlay olib tashlash mumkin. Buning uchun \`ALTER TABLE ... DROP COLUMN ...\` ishlatiladi.

#### Sintaksis:
\`\`\`sql
ALTER TABLE jadval_nomi
DROP COLUMN ustun_nomi;
\`\`\`

> [!CAUTION]
> Ustun o'chirilganda, undagi barcha mavjud ma'lumotlar ham qaytmas bo'lib yo'qoladi!

#### Misol:
Foydalanuvchilar jadvalidan \`tugilgan_sana\` ustunini o'chirish:
\`\`\`sql
ALTER TABLE foydalanuvchilar
DROP COLUMN tugilgan_sana;
\`\`\``,
    quiz: {
      question: "DROP COLUMN buyrug'i bajarilganda nima sodir bo'ladi?",
      options: [
        "Faqat ustunning nomi o'chadi, ma'lumotlari qoladi",
        "Ustun hamda undagi barcha ma'lumotlar butunlay o'chib ketadi",
        "Jadvaldagi barcha qatorlar o'chadi",
        "Hech narsa sodir bo'lmaydi"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Jadvaldan ustunni olib tashlash uchun ishlatiladigan SQL operatori qaysi? (Ikki so'zdan iborat)",
      correctAnswer: "DROP COLUMN"
    },
    practice: {
      instructions: "`xodimlar` jadvalidan `lavozim` ustunini o'chirib tashlang.",
      expectedQuery: "ALTER TABLE xodimlar DROP COLUMN lavozim;",
      hint: "`ALTER TABLE xodimlar DROP COLUMN lavozim;` deb yozing.",
      successMessage: "Ustun muvaffaqiyatli o'chirildi. Endi bazada faqat id, ism va maosh ustunlari qoldi!"
    }
  },
  {
    id: "delete",
    title: "PostgreSQL DELETE",
    category: "Ma'lumotlar Bazasi",
    explanation: `### DELETE - Ma'lumotlarni o'chirish

Jadvaldan ma'lum bir shartga javob beradigan qator yoki qatorlarni o'chirish uchun \`DELETE\` operatori ishlatiladi.

#### Sintaksis:
\`\`\`sql
DELETE FROM jadval_nomi
WHERE shart;
\`\`\`

> [!WARNING]
> Agar \`WHERE\` sharti yozilmasa, jadvaldagi **barcha qatorlar** o'chib ketadi (bo'sh jadval qoladi)!

#### Misol:
\`id\` raqami 1 bo'lgan xodimni o'chirish:
\`\`\`sql
DELETE FROM foydalanuvchilar
WHERE id = 1;
\`\`\``,
    quiz: {
      question: "Quyidagi so'rovlardan qaysi biri to'g'ri yozilgan?",
      options: [
        "DELETE * FROM jadval WHERE id = 1;",
        "DELETE FROM jadval WHERE id = 1;",
        "REMOVE FROM jadval WHERE id = 1;",
        "DROP FROM jadval WHERE id = 1;"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Jadval ichidagi qatorlarni o'chirish uchun ishlatiladigan SQL kalit so'zi nima?",
      correctAnswer: "DELETE"
    },
    practice: {
      instructions: "`xodimlar` jadvalidan `id` = 1 bo'lgan xodimni o'chirib tashlang.",
      expectedQuery: "DELETE FROM xodimlar WHERE id = 1;",
      hint: "`DELETE FROM xodimlar WHERE id = 1;` so'rovini kiriting.",
      successMessage: "Xodim muvaffaqiyatli o'chirildi! Jadvalingiz yana bo'sh holatga keldi."
    }
  },
  {
    id: "drop_table",
    title: "PostgreSQL DROP TABLE",
    category: "Ma'lumotlar Bazasi",
    explanation: `### DROP TABLE - Jadvalni butunlay o'chirish

Agar ma'lum bir jadval va uning ichidagi barcha ma'lumotlar butunlay keraksiz bo'lsa, jadvalning o'zini bazadan butunlay o'chirib tashlash mumkin. Buning uchun \`DROP TABLE\` buyrug'i ishlatiladi.

#### Sintaksis:
\`\`\`sql
DROP TABLE jadval_nomi;
\`\`\`

> [!CAUTION]
> Ushbu amalni bajarishda juda ehtiyot bo'ling. O'chirilgan jadvalni va uning ma'lumotlarini ortga qaytarib bo'lmaydi!

#### Misol:
\`\`\`sql
DROP TABLE foydalanuvchilar;
\`\`\``,
    quiz: {
      question: "DROP TABLE va DELETE FROM o'rtasidagi farq nimada?",
      options: [
        "Hech qanday farq yo'q",
        "DELETE ma'lumotlarni o'chiradi, DROP TABLE esa jadvalning strukturasini ham, o'zini ham bazadan butunlay yo'q qiladi",
        "DROP TABLE faqat ma'lumotlarni o'chiradi, struktura qoladi",
        "DELETE tezroq ishlaydi"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Jadvalni bazadan butunlay o'chirib tashlash buyrug'i nima deb ataladi? (Ikki so'zdan iborat)",
      correctAnswer: "DROP TABLE"
    },
    practice: {
      instructions: "Keling, biz yaratgan va hozir bo'sh bo'lgan `xodimlar` jadvalini butunlay o'chirib tashlaymiz.",
      expectedQuery: "DROP TABLE xodimlar;",
      hint: "`DROP TABLE xodimlar;` deb yozing.",
      successMessage: "Jadval muvaffaqiyatli o'chirildi! Endi ma'lumotlar bazasida jadvallar qolmadi."
    }
  },
  {
    id: "demo_db",
    title: "Create Demo Database",
    category: "Ma'lumotlar Bazasi",
    explanation: `### Demo Ma'lumotlar Bazasi bilan tanishish

Keyingi darslarda PostgreSQL sintaksisi va murakkab SQL so'rovlarini (SELECT, WHERE, ORDER BY va h.k.) o'rganish uchun bizga tayyor jadvallar va ma'lumotlar to'plami kerak bo'ladi.

Biz quyidagi ikkita jadvaldan iborat demo bazani yaratib olamiz:
1. **customers** (Mijozlar jadvali):
   * \`customer_id\` (INT) - unikal ID
   * \`name\` (VARCHAR) - ismi
   * \`country\` (VARCHAR) - yashash mamlakati
   * \`city\` (VARCHAR) - shahar
   * \`age\` (INT) - yoshi
2. **orders** (Buyurtmalar jadvali):
   * \`order_id\` (INT) - buyurtma IDsi
   * \`customer_id\` (INT) - buyurtma bergan mijoz IDsi
   * \`product\` (VARCHAR) - mahsulot nomi
   * \`amount\` (DECIMAL) - narxi
   * \`order_date\` (DATE) - sana

Keling, ushbu demo bazani yaratuvchi SQL so'rovini ishga tushiramiz! Bu orqali bazangiz o'quv ma'lumotlari bilan to'ladi.`,
    quiz: {
      question: "Biz yaratmoqchi bo'lgan demo bazada qaysi ikkita jadval bo'ladi?",
      options: [
        "users va products",
        "customers va orders",
        "employees va departments",
        "books va authors"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Buyurtmalar jadvali (orders) ichidagi mijozlar IDsi qaysi ustunda saqlanadi?",
      correctAnswer: "customer_id"
    },
    practice: {
      instructions: "Demo bazani yaratish va to'ldirish uchun quyidagi buyruqni bosing va bajaring. (U avtomatik tarzda `customers` va `orders` jadvallarini yaratadi).",
      expectedQuery: "CREATE TABLE customers (customer_id INT PRIMARY KEY, name VARCHAR(50), country VARCHAR(50), city VARCHAR(50), age INT); CREATE TABLE orders (order_id INT PRIMARY KEY, customer_id INT, product VARCHAR(50), amount DECIMAL, order_date DATE); INSERT INTO customers VALUES (1, 'Alijon', 'O`zbekiston', 'Toshkent', 25), (2, 'John', 'USA', 'New York', 32), (3, 'Ahmad', 'O`zbekiston', 'Samarqand', 19), (4, 'Emma', 'UK', 'London', 28), (5, 'Zuhra', 'O`zbekiston', 'Farg`ona', 40); INSERT INTO orders VALUES (101, 1, 'Telefon', 800, '2026-05-10'), (102, 2, 'Noutbuk', 1200, '2026-05-12'), (103, 1, 'Quloqchin', 50, '2026-05-14'), (104, 4, 'Telefon', 900, '2026-05-15'), (105, 3, 'Klaviatura', 70, '2026-05-16');",
      hint: "Tugmani bosib yoki so'rov oynasiga CREATE va INSERT buyruqlarini yozib yuboring.",
      successMessage: "Tabriklaymiz! Demo baza muvaffaqiyatli yaratildi va ma'lumotlar to'ldirildi. O'ng paneldagi 'Live Database' bo'limida yangi jadvallarni ko'rishingiz mumkin!"
    }
  },
  {
    id: "operators",
    title: "PostgreSQL Operators",
    category: "SQL Sintaksisi",
    explanation: `### PostgreSQL Operatorlari

SQL-da ma'lumotlarni solishtirish va mantiqiy tekshiruvlar o'tkazish uchun operatorlardan foydalaniladi. Ular asosan \`WHERE\` sharti ichida qo'llaniladi.

#### Taqqoslash Operatorlari:
* \`=\` - Teng. (Masalan: \`age = 25\`)
* \`<>\` yoki \`!=\` - Teng emas. (Masalan: \`country != 'USA'\`)
* \`>\` - Katta.
* \`<\` - Kichik.
* \`>=\` va \`<=\` - Katta yoki teng, Kichik yoki teng.

#### Mantiqiy Operatorlar:
* \`AND\` - Bir nechta shartlarning barchasi bajarilishi kerak.
* \`OR\` - Shartlardan kamida bittasi bajarilishi kerak.
* \`NOT\` - Shartni inkor qilish. (Masalan: \`NOT country = 'UK'\`)`,
    quiz: {
      question: "SQL-da 'teng emas' operatori qaysi belgilar bilan ifodalanadi (standart)?",
      options: [
        "==",
        "!=",
        "<>",
        "Both <> and !="
      ],
      correctAnswer: 3
    },
    openQuiz: {
      question: "Ikki shartning hammasi to'g'ri bo'lishini talab qiluvchi mantiqiy operator qaysi?",
      correctAnswer: "AND"
    },
    practice: {
      instructions: "`customers` jadvalidan yoshi 25 dan katta bo'lgan barcha mijozlarni tanlang.",
      expectedQuery: "SELECT * FROM customers WHERE age > 25;",
      hint: "`SELECT * FROM customers WHERE age > 25;` yozing.",
      successMessage: "To'g'ri! Yoshi 25 dan katta bo'lgan mijozlar ro'yxati olindi."
    }
  },
  {
    id: "select",
    title: "PostgreSQL SELECT",
    category: "SQL Sintaksisi",
    explanation: `### SELECT Operatorining sintaksisi

\`SELECT\` operatori faqat ma'lumotlarni chiqarish uchun emas, balki hisob-kitoblar bajarish va turli ifodalarni tekshirish uchun ham ishlatiladi.

#### Misollar:
* Oddiy matn yoki son qaytarish:
\`\`\`sql
SELECT 'Salom Dunyo';
\`\`\`
* Matematik amallar:
\`\`\`sql
SELECT 15 * 6 + 10;
\`\`\`
* Bir nechta ustunlarni tanlab olish:
\`\`\`sql
SELECT name, city FROM customers;
\`\`\``,
    quiz: {
      question: "SELECT operatorining asosiy vazifasi nima?",
      options: [
        "Bazadan ma'lumotlarni o'chirish",
        "Bazadan ma'lumotlarni so'rash va hisoblash ishlarini bajarish",
        "Jadvallar orasida bog'lanish yaratish",
        "Foydalanuvchilarni ro'yxatga olish"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "`customers` jadvalidan faqat `name` va `city` ustunlarini ko'rish uchun qaysi so'rov yoziladi? (SELECT name, city ...)",
      correctAnswer: "SELECT name, city FROM customers;"
    },
    practice: {
      instructions: "`customers` jadvalidan faqat `name` ustunini o'qib oling.",
      expectedQuery: "SELECT name FROM customers;",
      hint: "`SELECT name FROM customers;` deb yozing.",
      successMessage: "Ajoyib! Faqat ismlar ustunini muvaffaqiyatli yuklab oldingiz."
    }
  },
  {
    id: "select_distinct",
    title: "PostgreSQL SELECT DISTINCT",
    category: "SQL Sintaksisi",
    explanation: `### SELECT DISTINCT - Takrorlanuvchi ma'lumotlarni saralash

Agar jadvaldagi biror ustunda takrorlanuvchi ma'lumotlar ko'p bo'lsa (masalan, mamlakat nomlari), va sizga faqat unikal (takrorlanmas) qiymatlarning o'zi kerak bo'lsa, \`DISTINCT\` kalit so'zi ishlatiladi.

#### Sintaksis:
\`\`\`sql
SELECT DISTINCT ustun_nomi FROM jadval_nomi;
\`\`\`

#### Misol:
Mijozlar qaysi mamlakatlardan ekanligini (takrorlamasdan) ko'rish:
\`\`\`sql
SELECT DISTINCT country FROM customers;
\`\`\`
Natijada agar O'zbekiston 3 marta yozilgan bo'lsa ham, ekranga faqat 1 marta chiqadi.`,
    quiz: {
      question: "Jadvaldan takrorlanmaydigan (unikal) ma'lumotlarni olish uchun qaysi kalit so'z ishlatiladi?",
      options: [
        "UNIQUE",
        "DISTINCT",
        "DIFFERENT",
        "SINGLE"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "SQL-da takrorlanmas qiymatlarni ajratib oluvchi kalit so'zni yozing.",
      correctAnswer: "DISTINCT"
    },
    practice: {
      instructions: "`customers` jadvalidan barcha mijozlar yashaydigan shaharlar (`city`) ro'yxatini takrorlanmaydigan qilib chiqaring.",
      expectedQuery: "SELECT DISTINCT city FROM customers;",
      hint: "`SELECT DISTINCT city FROM customers;` deb yozing.",
      successMessage: "Mukammal! Shaharlar ro'yxati takrorlanmasdan olindi."
    }
  },
  {
    id: "where",
    title: "PostgreSQL WHERE",
    category: "SQL Sintaksisi",
    explanation: `### WHERE - Ma'lumotlarni filtrlash

Ma'lumotlar bazasidan faqat bizga kerakli bo'lgan shartga mos keladigan qatorlarni ajratib olish uchun \`WHERE\` operatori ishlatiladi.

#### Sintaksis:
\`\`\`sql
SELECT ustunlar FROM jadval_nomi WHERE shart;
\`\`\`

#### Misol:
Faqat O'zbekistonda yashaydigan mijozlarni olish:
\`\`\`sql
SELECT * FROM customers WHERE country = 'O''zbekiston';
\`\`\`

*Eslatma: Matn ichida tirnoq belgisi kelsa, uni ikkita bittalik tirnoq orqali yozish kerak ('O''zbekiston' kabi).*`,
    quiz: {
      question: "WHERE operatori SQL-da nima maqsadda ishlatiladi?",
      options: [
        "Ma'lumotlarni guruhlash uchun",
        "Ma'lumotlarni ma'lum bir shart bo'yicha filtrlash uchun",
        "Ustunlar nomini o'zgartirish uchun",
        "Jadval o'chirish uchun"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Sinflash yoki filtrlash shartini yozish uchun foydalaniladigan SQL kalit so'zi nima?",
      correctAnswer: "WHERE"
    },
    practice: {
      instructions: "`customers` jadvalidan yoshi roppa-rosa 19 ga teng bo'lgan mijozlarni tanlang.",
      expectedQuery: "SELECT * FROM customers WHERE age = 19;",
      hint: "`SELECT * FROM customers WHERE age = 19;` deb yozing.",
      successMessage: "To'g'ri bajarildi! Ahmadning yoshi 19 da ekan."
    }
  },
  {
    id: "order_by",
    title: "PostgreSQL ORDER BY",
    category: "SQL Sintaksisi",
    explanation: `### ORDER BY - Saralash

So'rov natijalarini ma'lum bir ustun qiymati bo'yicha o'sish yoki kamayish tartibida tartiblash uchun \`ORDER BY\` ishlatiladi.

#### Sintaksis:
\`\`\`sql
SELECT ustunlar FROM jadval_nomi ORDER BY ustun_nomi [ASC | DESC];
\`\`\`

* **\`ASC\`** (Ascending) - O'sish tartibida (A-Z, 1-9). Standart holatda (agar hech narsa yozilmasa) o'sish tartibida saralanadi.
* **\`DESC\`** (Descending) - Kamayish tartibida (Z-A, 9-1).

#### Misollar:
* Mijozlarni yoshi bo'yicha o'sish tartibida saralash:
\`\`\`sql
SELECT * FROM customers ORDER BY age;
\`\`\`
* Mijozlarni ismi bo'yicha kamayish tartibida saralash:
\`\`\`sql
SELECT * FROM customers ORDER BY name DESC;
\`\`\``,
    quiz: {
      question: "SQL-da ma'lumotlarni kamayish (Descending) tartibida saralash uchun qaysi kalit so'z ishlatiladi?",
      options: [
        "ASC",
        "DESC",
        "DOWN",
        "REVERSE"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Ma'lumotlarni saralash (o'sish yoki kamayish bo'yicha) qaysi ikki so'zdan iborat SQL operatori orqali amalga oshiriladi?",
      correctAnswer: "ORDER BY"
    },
    practice: {
      instructions: "`customers` jadvalidagi barcha mijozlarni yoshi bo'yicha kamayish (`DESC`) tartibida saralab chiqaring.",
      expectedQuery: "SELECT * FROM customers ORDER BY age DESC;",
      hint: "`SELECT * FROM customers ORDER BY age DESC;` deb yozing.",
      successMessage: "Ajoyib! Eng keksa mijozlardan boshlab saralash bajarildi."
    }
  },
  {
    id: "limit",
    title: "PostgreSQL LIMIT",
    category: "SQL Sintaksisi",
    explanation: `### LIMIT - Natijalar sonini cheklash

Ba'zan jadvalda minglab qatorlar bo'lishi mumkin, lekin bizga faqat dastlabki bir nechta qatorning o'zi yetarli bo'ladi. Bunday holda natijalar sonini cheklash uchun \`LIMIT\` ishlatiladi.

#### Sintaksis:
\`\`\`sql
SELECT ustunlar FROM jadval_nomi LIMIT qatorlar_soni;
\`\`\`

#### Misol:
Eng yosh 3 ta mijozni topish uchun, avval yosh bo'yicha saralaymiz (\`ORDER BY age\`), so'ngra \`LIMIT 3\` yordamida dastlabki 3 ta qatorni kesib olamiz:
\`\`\`sql
SELECT * FROM customers ORDER BY age LIMIT 3;
\`\`\``,
    quiz: {
      question: "LIMIT operatori nima ish qiladi?",
      options: [
        "Faqat ma'lum bir oraliqdagi ma'lumotlarni o'chiradi",
        "So'rov natijasida chiqadigan qatorlar sonini cheklaydi",
        "Ustundagi maksimal sonni topadi",
        "Jadvaldagi barcha ustunlar sonini cheklaydi"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "So'rovdan faqat birinchi 5 ta qatorni qaytarish uchun so'rov oxiriga qaysi kalit so'z va son yoziladi? (Masalan: ... 5)",
      correctAnswer: "LIMIT 5"
    },
    practice: {
      instructions: "`orders` jadvalidan narxi eng baland bo'lgan 2 ta buyurtmani chiqaring. (Yo'llanma: Avval `amount` bo'yicha kamayish tartibida saralang, keyin limit qo'ying).",
      expectedQuery: "SELECT * FROM orders ORDER BY amount DESC LIMIT 2;",
      hint: "`SELECT * FROM orders ORDER BY amount DESC LIMIT 2;` so'rovini yozing.",
      successMessage: "Juda to'g'ri! Eng qimmat 2 ta buyurtma aniqlandi."
    }
  },
  {
    id: "min_max",
    title: "PostgreSQL MIN and MAX",
    category: "SQL Sintaksisi",
    explanation: `### MIN() va MAX() funksiyalari

Ushbu funksiyalar jadvalning ma'lum bir ustunidagi eng kichik (minimal) va eng katta (maksimal) qiymatlarni topish uchun ishlatiladi.

#### Sintaksis:
\`\`\`sql
SELECT MIN(ustun_nomi) FROM jadval_nomi;
SELECT MAX(ustun_nomi) FROM jadval_nomi;
\`\`\`

#### Misollar:
* Eng yosh mijozning yoshini aniqlash:
\`\`\`sql
SELECT MIN(age) FROM customers;
\`\`\`
* Eng qimmat buyurtma summasini aniqlash:
\`\`\`sql
SELECT MAX(amount) FROM orders;
\`\`\``,
    quiz: {
      question: "Ustundagi eng yuqori sonli qiymatni topish uchun qaysi funksiyadan foydalaniladi?",
      options: [
        "MIN()",
        "MAX()",
        "HIGH()",
        "UPPER()"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Mijozlar ichida eng kichik yoshni topuvchi SQL funksiyasini yozing (faqat funksiya nomi, qavslarsiz).",
      correctAnswer: "MIN"
    },
    practice: {
      instructions: "`orders` jadvalidan eng arzon mahsulot narxini (minimal summani) aniqlang.",
      expectedQuery: "SELECT MIN(amount) FROM orders;",
      hint: "`SELECT MIN(amount) FROM orders;` deb yozing.",
      successMessage: "Ajoyib! Eng arzon buyurtma narxi 50 ekanligi aniqlandi!"
    }
  },
  {
    id: "count",
    title: "PostgreSQL COUNT",
    category: "SQL Sintaksisi",
    explanation: `### COUNT() - Qatorlar sonini hisoblash

\`COUNT()\` funksiyasi ko'rsatilgan shartga javob beradigan qatorlarning umumiy sonini qaytaradi.

#### Sintaksis:
\`\`\`sql
SELECT COUNT(ustun_nomi) FROM jadval_nomi WHERE shart;
\`\`\`
*Agar umumiy jadvaldagi barcha qatorlar sonini bilmoqchi bo'lsangiz \`COUNT(*)\` ishlatiladi:*
\`\`\`sql
SELECT COUNT(*) FROM jadval_nomi;
\`\`\`

#### Misol:
O'zbekistondan bo'lgan mijozlar sonini hisoblash:
\`\`\`sql
SELECT COUNT(*) FROM customers WHERE country = 'O''zbekiston';
\`\`\``,
    quiz: {
      question: "COUNT(*) funksiyasining vazifasi nima?",
      options: [
        "Barcha ustunlardagi qiymatlarni qo'shib chiqadi",
        "Jadvaldagi umumiy qatorlar sonini hisoblaydi",
        "O'rtacha qiymatni topadi",
        "Unikal qatorlarni o'chiradi"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Jadvaldagi qatorlar sonini sanash uchun qaysi SQL funksiyasi ishlatiladi? (Faqat nomi)",
      correctAnswer: "COUNT"
    },
    practice: {
      instructions: "`orders` jadvalidagi jami buyurtmalar sonini hisoblang.",
      expectedQuery: "SELECT COUNT(*) FROM orders;",
      hint: "`SELECT COUNT(*) FROM orders;` yozing.",
      successMessage: "To'g'ri! Jami buyurtmalar soni 5 ta."
    }
  },
  {
    id: "sum",
    title: "PostgreSQL SUM",
    category: "SQL Sintaksisi",
    explanation: `### SUM() - Ustun yig'indisini hisoblash

\`SUM()\` funksiyasi sonli ustundagi barcha qiymatlarning umumiy yig'indisini (summasini) hisoblab beradi.

#### Sintaksis:
\`\`\`sql
SELECT SUM(ustun_nomi) FROM jadval_nomi;
\`\`\`

#### Misol:
Barcha buyurtmalarning umumiy tushumi (summasi)ni hisoblash:
\`\`\`sql
SELECT SUM(amount) FROM orders;
\`\`\``,
    quiz: {
      question: "SUM() funksiyasi qanday turdagi ustunlar uchun ishlaydi?",
      options: [
        "Faqat matnli ustunlar uchun",
        "Faqat sonli ustunlar uchun",
        "Sana saqlovchi ustunlar uchun",
        "Barcha ma'lumot turlari uchun"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Barcha sotilgan buyurtmalar summasini hisoblashda ishlatiladigan SQL funksiyasining nomi nima?",
      correctAnswer: "SUM"
    },
    practice: {
      instructions: "`orders` jadvalidagi barcha buyurtmalar summasini (narxlari yig'indisini) hisoblang.",
      expectedQuery: "SELECT SUM(amount) FROM orders;",
      hint: "`SELECT SUM(amount) FROM orders;` deb yozing.",
      successMessage: "Juda yaxshi! Jami tushum aniqlandi."
    }
  },
  {
    id: "avg",
    title: "PostgreSQL AVG",
    category: "SQL Sintaksisi",
    explanation: `### AVG() - O'rtacha qiymatni hisoblash

\`AVG()\` (Average) funksiyasi ko'rsatilgan sonli ustundagi qiymatlarning o'rtacha arifmetik qiymatini hisoblab beradi.

#### Sintaksis:
\`\`\`sql
SELECT AVG(ustun_nomi) FROM jadval_nomi;
\`\`\`

#### Misol:
Mijozlarning o'rtacha yoshini hisoblash:
\`\`\`sql
SELECT AVG(age) FROM customers;
\`\`\``,
    quiz: {
      question: "AVG() funksiyasi nimani hisoblab beradi?",
      options: [
        "Eng katta qiymatni",
        "O'rtacha arifmetik qiymatni",
        "Umumiy yig'indini",
        "Qatorlar sonini"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Mijozlarning o'rtacha yoshini topish uchun qaysi SQL funksiyasi yoziladi? (Faqat nomi)",
      correctAnswer: "AVG"
    },
    practice: {
      instructions: "`customers` jadvalidagi barcha mijozlarning o'rtacha yoshini hisoblang.",
      expectedQuery: "SELECT AVG(age) FROM customers;",
      hint: "`SELECT AVG(age) FROM customers;` deb yozing.",
      successMessage: "Barakalla! O'rtacha yosh muvaffaqiyatli hisoblandi."
    }
  },
  {
    id: "like",
    title: "PostgreSQL LIKE",
    category: "SQL Sintaksisi",
    explanation: `### LIKE - Shablon bo'yicha qidirish

\`LIKE\` operatori ustundagi matnlar ichidan ma'lum bir andoza (pattern) bo'yicha qidirish uchun \`WHERE\` sharti bilan ishlatiladi.

Unda ikkita maxsus yordamchi belgi (wildcards) bor:
1. **\`%\` (foiz)** - nol yoki undan ko'p belgilar o'rniga o'tadi.
2. **\`_\` (pastki chiziq)** - aniq bitta belgi o'rniga o'tadi.

#### Misollar:
* Ismi 'A' harfi bilan boshlanadigan mijozlarni qidirish:
\`\`\`sql
SELECT * FROM customers WHERE name LIKE 'A%';
\`\`\`
* Ismi 'a' harfi bilan tugaydigan mijozlarni qidirish:
\`\`\`sql
SELECT * FROM customers WHERE name LIKE '%a';
\`\`\`
* Ismi 'h' harfi bilan boshlanib, 5 ta harfdan iborat bo'lgan mijozlarni topish (4 ta pastki chiziq):
\`\`\`sql
SELECT * FROM customers WHERE name LIKE 'A____';
\`\`\``,
    quiz: {
      question: "Ismi 'on' bo'g'ini bilan tugaydigan mijozlarni topish uchun qaysi shablon to'g'ri yozilgan?",
      options: [
        "LIKE 'on%'",
        "LIKE '%on'",
        "LIKE '%on%'",
        "LIKE '_on'"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Matnda nol yoki undan ko'p istalgan belgilarni ifodalash uchun LIKE operatorida qaysi simvoldan foydalaniladi?",
      correctAnswer: "%"
    },
    practice: {
      instructions: "`customers` jadvalidan ismi 'A' harfi bilan boshlanadigan barcha mijozlarni tanlang.",
      expectedQuery: "SELECT * FROM customers WHERE name LIKE 'A%';",
      hint: "`SELECT * FROM customers WHERE name LIKE 'A%';` so'rovini bajaring.",
      successMessage: "Ajoyib! Alijon va Ahmadning ismlari 'A' harfi bilan boshlanar ekan."
    }
  },
  {
    id: "in",
    title: "PostgreSQL IN",
    category: "SQL Sintaksisi",
    explanation: `### IN - Ro'yxatdagi qiymatlarga tekshirish

\`IN\` operatori bir nechta \`OR\` shartlarini qisqaroq yozish imkonini beradi. U qiymat berilgan ro'yxat ichida bor yoki yo'qligini tekshiradi.

#### Sintaksis:
\`\`\`sql
SELECT ustunlar FROM jadval_nomi WHERE ustun_nomi IN (qiymat1, qiymat2, ...);
\`\`\`

#### Misol:
Faqat Toshkent yoki Samarqand shahridagi mijozlarni tanlab olish:
\`\`\`sql
SELECT * FROM customers WHERE city IN ('Toshkent', 'Samarqand');
\`\`\`
*Bu quyidagi uzun so'rovga tengdir:*
\`\`\`sql
SELECT * FROM customers WHERE city = 'Toshkent' OR city = 'Samarqand';
\`\`\``,
    quiz: {
      question: "IN operatorining asosiy afzalligi nimada?",
      options: [
        "Hisoblash ishlarini tezlashtiradi",
        "Bir nechta OR shartlarini yozishni soddalashtiradi va qisqartiradi",
        "Faqat sonli ustunlar bilan ishlaydi",
        "Ma'lumotlarni avtomatik saralaydi"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Bir nechta qiymatga tenglikni tekshirish uchun qaysi qisqa SQL operatori ishlatiladi? (Masalan: WHERE city ... ('Toshkent', 'Samarqand'))",
      correctAnswer: "IN"
    },
    practice: {
      instructions: "`customers` jadvalidan yoshi `19`, `25` va `40` bo'lgan barcha mijozlarni tanlab oling (IN yordamida).",
      expectedQuery: "SELECT * FROM customers WHERE age IN (19, 25, 40);",
      hint: "`SELECT * FROM customers WHERE age IN (19, 25, 40);` yozing.",
      successMessage: "Juda to'g'ri! Tanlangan yoshdagi mijozlar ro'yxati olindi."
    }
  },
  {
    id: "between",
    title: "PostgreSQL BETWEEN",
    category: "SQL Sintaksisi",
    explanation: `### BETWEEN - Oraliq qiymatlarni filtrlash

\`BETWEEN\` operatori qiymatning ma'lum bir berilgan oraliqda (diapazonda) yotishini tekshiradi. Diapazonning **boshlang'ich** va **yakuniy** qiymatlari ham natijaga kiradi (inclusive).

#### Sintaksis:
\`\`\`sql
SELECT ustunlar FROM jadval_nomi WHERE ustun_nomi BETWEEN qiymat1 AND qiymat2;
\`\`\`

#### Misollar:
* Yoshi 20 va 35 oralig'ida bo'lgan mijozlarni topish:
\`\`\`sql
SELECT * FROM customers WHERE age BETWEEN 20 AND 35;
\`\`\`
* Buyurtma sanasi '2026-05-10' va '2026-05-15' oralig'ida bo'lgan buyurtmalarni olish:
\`\`\`sql
SELECT * FROM orders WHERE order_date BETWEEN '2026-05-10' AND '2026-05-15';
\`\`\``,
    quiz: {
      question: "BETWEEN 20 AND 30 shartida 20 va 30 sonlarining o'zi natijaga kiradimi?",
      options: [
        "Yo'q, faqat 21 dan 29 gacha kiradi",
        "Ha, ikkala chegara qiymati ham kiradi",
        "Faqat 20 kiradi, 30 kirmaydi",
        "Faqat 30 kiradi, 20 kirmaydi"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "Qiymatlarni ma'lum bir diapazon bo'yicha filtrlash uchun qaysi SQL operatori ishlatiladi?",
      correctAnswer: "BETWEEN"
    },
    practice: {
      instructions: "`orders` jadvalidan narxi (`amount`) `50` va `900` oralig'ida (chegaralari bilan) bo'lgan buyurtmalarni chiqaring.",
      expectedQuery: "SELECT * FROM orders WHERE amount BETWEEN 50 AND 900;",
      hint: "`SELECT * FROM orders WHERE amount BETWEEN 50 AND 900;` deb yozing.",
      successMessage: "Ajoyib! Ko'rsatilgan oraliqdagi buyurtmalar muvaffaqiyatli filtrlandi."
    }
  },
  {
    id: "as",
    title: "PostgreSQL AS (Alias - Taxallus)",
    category: "SQL Sintaksisi",
    explanation: `### AS - Ustun va jadvallarga taxalluslar berish

\`AS\` kalit so'zi (Alias) SQL so'rovi natijasida hosil bo'ladigan ustun yoki jadval nomini vaqtincha boshqa nomga o'zgartirish uchun ishlatiladi. Bu ma'lumotlar bazasidagi nomni jismonan o'zgartirmaydi, faqat natijada yangi nom ko'rsatadi.

#### Sintaksis:
\`\`\`sql
SELECT ustun_nomi AS taxallus_nomi FROM jadval_nomi;
\`\`\`

#### Misollar:
* Ustun nomini chiroyli qilish:
\`\`\`sql
SELECT name AS mijoz_ismi, country AS yashash_mamlakati FROM customers;
\`\`\`
* Aggregat funksiya natijasiga nom berish:
\`\`\`sql
SELECT COUNT(*) AS jami_mijozlar FROM customers;
\`\`\`
Agar \`AS jami_mijozlar\` deb yozmasak, ustun nomi shunchaki \`count\` bo'lib qoladi.`,
    quiz: {
      question: "AS kalit so'zining asosiy vazifasi nima?",
      options: [
        "Jadvalni o'chirib yuboradi",
        "Ustun yoki jadvalga vaqtinchalik qulay taxallus (alias) beradi",
        "Ma'lumot turini o'zgartiradi",
        "WHERE shartini tezlashtiradi"
      ],
      correctAnswer: 1
    },
    openQuiz: {
      question: "SQL so'rovida ustunga taxallus (alias) berish uchun qaysi 2 harfli kalit so'z ishlatiladi?",
      correctAnswer: "AS"
    },
    practice: {
      instructions: "`customers` jadvalidagi mijozlar sonini sanang va natija ustunining nomini `mijozlar_soni` deb nomlang.",
      expectedQuery: "SELECT COUNT(*) AS mijozlar_soni FROM customers;",
      hint: "`SELECT COUNT(*) AS mijozlar_soni FROM customers;` deb yozing.",
      successMessage: "Juda to'g'ri! Natija ustuni 'mijozlar_soni' deb nomlandi va professional ko'rinishga ega bo'ldi."
    }
  }
];
