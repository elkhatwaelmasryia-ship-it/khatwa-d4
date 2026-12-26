/* ============================================================
   بيانات وهمية — نموذج الخطوة أكاديمي (اتجاه 4)
   ============================================================ */

const DB = {
  academy: { name: "الخطوة أكاديمي", tag: "منصة تعليمية" },

  cats: [
    { id: "all", ar: "الكل", en: "All" },
    { id: "health", ar: "صحة وتمريض", en: "Health" },
    { id: "sec", ar: "ثانوي", en: "Secondary" },
    { id: "code", ar: "برمجة", en: "Code" },
    { id: "lang", ar: "لغات", en: "Languages" },
    { id: "biz", ar: "إدارة", en: "Business" },
    { id: "self", ar: "تطوير ذاتي", en: "Self-growth" }
  ],

  teachers: [
    { id: "mona", name: "د. منى السيد", en: "Dr. Mona El-Sayed", job: "استشاري تمريض · جامعة القاهرة", cat: "health", rating: 4.9, students: 4120, courses: 6, tint: "#E8F0FE", ink: "#1F4E8C", verified: true,
      bio: "دكتورة تمريض بخبرة 14 سنة في التدريس العملي، بتركز على ربط التشريح بالحالات اللي بتقابل الطالب في المستشفى." },
    { id: "ahmed", name: "م. أحمد فتحي", en: "Ahmed Fathy", job: "مدرس فيزياء · 12 سنة خبرة", cat: "sec", rating: 4.9, students: 6840, courses: 4, tint: "#EEF0FF", ink: "#3A3D8F", verified: true,
      bio: "مدرس فيزياء للثانوية العامة، أسلوبه يعتمد على الفهم والرسم قبل القوانين." },
    { id: "sara", name: "د. سارة عبد الله", en: "Dr. Sara Abdallah", job: "دكتوراه كيمياء عضوية", cat: "sec", rating: 4.7, students: 3210, courses: 3, tint: "#EAF7F0", ink: "#1D6B4C", verified: true,
      bio: "دكتورة كيمياء، بتشرح الكيمياء العضوية بالتفاعلات والتمارين خطوة بخطوة." },
    { id: "yousef", name: "م. يوسف كامل", en: "Yousef Kamel", job: "مهندس برمجيات", cat: "code", rating: 4.9, students: 2540, courses: 5, tint: "#EDEFF6", ink: "#3A4157", verified: true,
      bio: "مهندس برمجيات، بيبني مع الطلبة مشاريع حقيقية من أول أسبوع." },
    { id: "nour", name: "Ms. Nour Hassan", en: "Nour Hassan", job: "مدرسة إنجليزي معتمدة", cat: "lang", rating: 4.6, students: 1180, courses: 2, tint: "#FDF1E8", ink: "#8A4B1C", verified: true,
      bio: "بتدرّس الإنجليزي الطبي والمحادثة، بتركيز على النطق والمصطلحات." },
    { id: "tarek", name: "د. طارق منصور", en: "Dr. Tarek Mansour", job: "أستاذ إدارة أعمال", cat: "biz", rating: 4.5, students: 980, courses: 3, tint: "#F1EDFB", ink: "#4B3A82", verified: true,
      bio: "أستاذ إدارة، بيشرح المحاسبة والإدارة بأمثلة من شركات حقيقية." },
    { id: "heba", name: "أ. هبة رشاد", en: "Heba Rashad", job: "مدربة مهارات دراسية", cat: "self", rating: 4.8, students: 5600, courses: 2, tint: "#EAF6F6", ink: "#1C6B6B", verified: true,
      bio: "مدربة مهارات دراسية، بمساعدة الطلبة يظبطوا وقتهم وطريقة مذاكرتهم." },
    { id: "omar", name: "م. عمر الشريف", en: "Omar El-Sherif", job: "مدرس رياضيات", cat: "sec", rating: 4.7, students: 2980, courses: 3, tint: "#E9F3FB", ink: "#1D5A82", verified: true,
      bio: "مدرس رياضيات تطبيقية، بيبني الأساس قبل التمارين." }
  ],

  courses: [
    {
      id: "anatomy", t: "التشريح ووظائف الأعضاء", en: "Anatomy & Physiology", cat: "health", teacher: "mona",
      price: 260, rating: 4.8, reviews: 312, hours: 13, tint: "#E8F0FE", ink: "#1F4E8C", icon: "pulse",
      about: "كورس كامل بيبني أساس التشريح من أول الخلية لحد الأجهزة، مع رسومات وشرح عملي لكل جهاز ووظيفته. مناسب لطلبة التمريض والعلوم الصحية من أول سنة.",
      chapters: [
        { t: "الجهاز الهيكلي", lessons: [["مقدمة في التشريح", "12:40", 1], ["العظام وأنواعها", "14:05"], ["المفاصل والغضاريف", "11:20"]] },
        { t: "الجهاز العضلي", lessons: [["أنواع العضلات", "13:10"], ["العضلات الرئيسية", "15:30"], ["آلية الانقباض", "10:45"]] },
        { t: "الجهاز التنفسي", lessons: [["مقدمة الجهاز التنفسي", "12:00"], ["الرئتان والحويصلات", "14:20"], ["تبادل الغازات", "13:15"]] },
        { t: "الجهاز الدوري", lessons: [["القلب", "16:10"], ["الأوعية الدموية", "12:35"], ["الدورة الصغرى والكبرى", "11:50"]] }
      ]
    },
    {
      id: "physics", t: "الفيزياء — الثالث الثانوي", en: "Physics · Grade 12", cat: "sec", teacher: "ahmed",
      price: 350, rating: 4.9, reviews: 428, hours: 16, tint: "#EEF0FF", ink: "#3A3D8F", icon: "atom",
      about: "منهج الفيزياء كامل للثالث الثانوي: الكهربية، التيار، المغناطيسية، والفيزياء الحديثة، مع حل مسائل الامتحانات سنة ورا سنة.",
      chapters: [
        { t: "الكهربية الساكنة", lessons: [["قانون كولوم", "15:20", 1], ["المجال الكهربي", "13:40"], ["المواسعات", "14:10"]] },
        { t: "التيار الكهربي", lessons: [["أوم والقدرة", "16:00"], ["التوالي والتوازي", "12:50"], ["مسائل محلولة", "18:20"]] },
        { t: "المجال المغناطيسي", lessons: [["المغناطيسية", "14:30"], ["قانون أمبير", "15:05"]] },
        { t: "الفيزياء الحديثة", lessons: [["الكوانتم", "13:25"], ["الليزر", "11:40"]] }
      ]
    },
    {
      id: "chem", t: "الكيمياء العضوية", en: "Organic Chemistry", cat: "sec", teacher: "sara",
      price: 320, rating: 4.7, reviews: 256, hours: 14, tint: "#EAF7F0", ink: "#1D6B4C", icon: "flask",
      about: "الكيمياء العضوية من الهيدروكربونات للبوليمرات، بشرح التفاعلات بالرسم والتطبيق على أسئلة الوزارة.",
      chapters: [
        { t: "الهيدروكربونات", lessons: [["الميثان", "12:10", 1], ["الألكينات", "13:35"], ["الألكاينات", "11:55"]] },
        { t: "الكحولات والإيثرات", lessons: [["الكحولات", "14:20"], ["الأكسدة", "12:45"]] },
        { t: "الأحماض والاسترات", lessons: [["الأحماض الكربوكسيلية", "15:10"], ["التصبن", "10:30"]] }
      ]
    },
    {
      id: "python", t: "أساسيات البرمجة بـ Python", en: "Python Basics", cat: "code", teacher: "yousef",
      price: 480, rating: 4.9, reviews: 194, hours: 18, tint: "#EDEFF6", ink: "#3A4157", icon: "code",
      about: "من أول سطر كود لحد مشروع صغير شغال: المتغيرات، الشروط، اللوبات، الدوال، والمشاريع العملية.",
      chapters: [
        { t: "البداية", lessons: [["تنصيب Python", "09:40", 1], ["أول برنامج", "11:20"], ["المتغيرات", "13:00"]] },
        { t: "التحكم", lessons: [["الشروط", "14:10"], ["اللوبات", "15:30"], ["تمارين", "12:15"]] },
        { t: "الدوال والملفات", lessons: [["الدوال", "13:45"], ["قراءة الملفات", "11:05"]] },
        { t: "مشروع", lessons: [["مشروع آلة حاسبة", "18:20"], ["مشروع قائمة مهام", "16:40"]] }
      ]
    },
    {
      id: "nursing-en", t: "English for Nursing", en: "English for Nursing", cat: "lang", teacher: "nour",
      price: 210, rating: 4.6, reviews: 88, hours: 9, tint: "#FDF1E8", ink: "#8A4B1C", icon: "globe",
      about: "المصطلحات الطبية بالإنجليزي، المحادثة مع المريض، وتقارير الحالة — كل ده بنطق واضح وأمثلة من المستشفى.",
      chapters: [
        { t: "Medical Terms", lessons: [["Prefixes & Suffixes", "10:20", 1], ["Body Systems", "12:10"]] },
        { t: "Patient Talk", lessons: [["Asking Questions", "11:35"], ["Explaining Procedures", "13:00"]] },
        { t: "Reports", lessons: [["Handover Notes", "12:40"]] }
      ]
    },
    {
      id: "business", t: "إدارة الأعمال والمحاسبة", en: "Business & Accounting", cat: "biz", teacher: "tarek",
      price: 300, rating: 4.5, reviews: 141, hours: 12, tint: "#F1EDFB", ink: "#4B3A82", icon: "briefcase",
      about: "أساسيات الإدارة والمحاسبة: القوائم المالية، التكاليف، واتخاذ القرار — بأمثلة من شركات مصرية.",
      chapters: [
        { t: "مبادئ الإدارة", lessons: [["التخطيط", "12:30", 1], ["التنظيم", "11:50"]] },
        { t: "المحاسبة", lessons: [["القيد المزدوج", "14:20"], ["الميزانية", "13:10"]] },
        { t: "التكاليف", lessons: [["التكلفة الثابتة والمتغيرة", "12:00"]] }
      ]
    },
    {
      id: "study", t: "مهارات الدراسة والتنظيم", en: "Study Skills", cat: "self", teacher: "heba",
      price: 0, rating: 4.8, reviews: 517, hours: 5, tint: "#EAF6F6", ink: "#1C6B6B", icon: "sparkles",
      about: "كورس مجاني قصير: تنظيم الوقت، المذاكرة الفعّالة، وتقليل التسويف — بخطوات عملية تقدر تبدأ بيها النهاردة.",
      chapters: [
        { t: "الوقت", lessons: [["خطة الأسبوع", "08:30", 1], ["تقنية 25 دقيقة", "09:15"]] },
        { t: "المذاكرة", lessons: [["المراجعة النشطة", "10:05"], ["الملاحظات", "08:50"]] }
      ]
    },
    {
      id: "math", t: "الرياضيات التطبيقية", en: "Applied Math", cat: "sec", teacher: "omar",
      price: 280, rating: 4.7, reviews: 203, hours: 15, tint: "#E9F3FB", ink: "#1D5A82", icon: "calc",
      about: "التفاضل والتكامل والمتجهات بأسلوب بيبني الأساس، مع بنك أسئلة وحلول مفصلة.",
      chapters: [
        { t: "التفاضل", lessons: [["النهايات", "13:20", 1], ["الاشتقاق", "14:40"], ["تطبيقات", "12:30"]] },
        { t: "التكامل", lessons: [["التكامل المحدود", "15:10"], ["المساحات", "13:05"]] },
        { t: "المتجهات", lessons: [["جمع المتجهات", "11:45"], ["الضرب القياسي", "12:20"]] }
      ]
    }
  ],

  packages: [
    { id: "p-sec", t: "باقة الثانوية العامة", en: "Secondary Package", courses: ["physics", "chem", "math"],
      price: 790, old: 950, tint: "#EEF0FF", ink: "#3A3D8F", icon: "atom",
      features: ["3 كورسات كاملة", "بنك أسئلة وحلول", "مراجعة نهائية", "شهادة إتمام"] },
    { id: "p-health", t: "باقة التمريض والعلوم الصحية", en: "Nursing Package", courses: ["anatomy", "nursing-en"],
      price: 420, old: 470, tint: "#E8F0FE", ink: "#1F4E8C", icon: "pulse",
      features: ["كورسان كاملان", "ملفات ومذكرات", "اختبارات قصيرة"] },
    { id: "p-skills", t: "باقة المهارات الرقمية", en: "Digital Skills Package", courses: ["python", "business", "study"],
      price: 520, old: 780, tint: "#EDEFF6", ink: "#3A4157", icon: "code",
      features: ["3 كورسات", "مشاريع عملية", "كورس المهارات مجانًا"] }
  ],

  products: [
    { id: "b1", t: "كتاب التشريح العملي", en: "Anatomy Workbook", price: 180, tint: "#E8F0FE", ink: "#1F4E8C", icon: "book", kind: "buy", note: "240 صفحة · طبعة 2026" },
    { id: "b2", t: "مذكرة الفيزياء الشاملة", en: "Physics Notes", price: 90, tint: "#EEF0FF", ink: "#3A3D8F", icon: "note", kind: "buy", note: "120 صفحة · ملونة" },
    { id: "b3", t: "شنطة الخطوة", en: "Khatwa Backpack", price: 320, tint: "#EDEFF6", ink: "#3A4157", icon: "bag", kind: "buy", note: "قماش مقاوم للماء" },
    { id: "b4", t: "تيشيرت الخطوة", en: "Khatwa Tee", price: 250, tint: "#EAF6F6", ink: "#1C6B6B", icon: "shirt", kind: "buy", note: "قطن 100% · مقاسات S–XL" },
    { id: "b5", t: "دفتر ملاحظات الخطوة", en: "Khatwa Notebook", price: 60, tint: "#FDF1E8", ink: "#8A4B1C", icon: "note", kind: "buy", note: "A5 · ورق مسطر" },
    { id: "b6", t: "جلسة مراجعة فردية", en: "1:1 Review Session", price: 150, tint: "#F1EDFB", ink: "#4B3A82", icon: "headset", kind: "book", note: "45 دقيقة · مع محاضر" }
  ],

  quiz: {
    course: "anatomy",
    title: "كويز الجهاز التنفسي",
    questions: [
      { q: "أي عضو هو المسؤول الأساسي عن تبادل الغازات؟", opts: ["الرئتان", "القصبة الهوائية", "الحجاب الحاجز", "البلعوم"], a: 0, why: "تبادل الغازات بيحصل في الحويصلات الهوائية داخل الرئتين." },
      { q: "عدد فصوص الرئة اليمنى:", opts: ["2", "3", "4", "1"], a: 1, why: "الرئة اليمنى 3 فصوص، واليسرى فصّان." },
      { q: "العضلة الأساسية في التنفس الهادئ:", opts: ["عضلات البطن", "الحجاب الحاجز", "العضلة الصدرية", "عضلات الرقبة"], a: 1, why: "الحجاب الحاجز هو العضلة الرئيسية في الشهيق الهادئ." },
      { q: "أين يحدث تبادل الغازات بالضبط؟", opts: ["الشعيبات", "الحويصلات الهوائية", "القصبة الهوائية", "الحنجرة"], a: 1, why: "الحويصلات هي مكان تبادل الأكسجين وثاني أكسيد الكربون." },
      { q: "وظيفة الكارينا (Carina):", opts: ["تسخين الهواء", "تقسيم القصبة الهوائية", "إنتاج المخاط", "تنظيم النَفَس"], a: 1, why: "الكارينا نقطة تقسيم القصبة الهوائية للشعبتين." }
    ]
  },

  notifications: [
    { id: "n1", t: "درس جديد في التشريح", s: "تم إضافة «تبادل الغازات» للفصل الثالث", time: "من ساعتين", ic: "play", unread: true },
    { id: "n2", t: "خصم على باقة الثانوية", s: "الباقة بقت 790 ج.م بدل 950 ج.م", time: "أمس", ic: "gift", unread: true },
    { id: "n3", t: "اشتراكك اتفعّل", s: "التشريح ووظائف الأعضاء — 24 درس", time: "3 أيام", ic: "check", unread: true },
    { id: "n4", t: "الكويز الثالث مستنيك", s: "كويز الجهاز التنفسي — 5 أسئلة", time: "4 أيام", ic: "quiz", unread: false },
    { id: "n5", t: "أهلاً بيك في الخطوة أكاديمي", s: "ابدأ بكورس مهارات الدراسة — مجاني", time: "أسبوع", ic: "sparkles", unread: false }
  ],

  txns: [
    { t: "اشتراك كورس التشريح", d: "خصم", v: -260, time: "3 أيام" },
    { t: "إيداع فودافون كاش", d: "إضافة", v: 200, time: "5 أيام" },
    { t: "شراء مذكرة الفيزياء", d: "خصم", v: -90, time: "أسبوع" },
    { t: "استرداد جلسة ملغاة", d: "إضافة", v: 150, time: "أسبوعين" }
  ],

  admin: {
    stats: [
      { l: "الطلاب", v: "1,248", s: "طالب" },
      { l: "الإيرادات", v: "84,600", s: "ج.م" },
      { l: "الكورسات", v: "12", s: "كورس" },
      { l: "نسبة الإتمام", v: "76", s: "%" }
    ],
    weeks: [42, 58, 51, 74, 66, 81, 93],
    labels: ["أ", "ب", "ج", "د", "هـ", "و", "ز"],
    enrolls: [
      { n: "سلمى محمد", c: "التشريح ووظائف الأعضاء", t: "قبل 4 دقايق", p: 260 },
      { n: "كريم عادل", c: "أساسيات البرمجة بـ Python", t: "قبل 22 دقيقة", p: 480 },
      { n: "مي حسن", c: "باقة الثانوية العامة", t: "قبل ساعة", p: 790 },
      { n: "يوسف طارق", c: "English for Nursing", t: "قبل ساعتين", p: 210 }
    ],
    courses: [
      { t: "التشريح ووظائف الأعضاء", s: 412, st: "منشور" },
      { t: "الفيزياء — الثالث الثانوي", s: 684, st: "منشور" },
      { t: "الكيمياء العضوية", s: 321, st: "مسودة" },
      { t: "أساسيات البرمجة بـ Python", s: 254, st: "منشور" }
    ]
  }
};

/* ---- helpers على البيانات ---- */
DB.courseById = (id) => DB.courses.find(c => c.id === id);
DB.teacherById = (id) => DB.teachers.find(t => t.id === id);
DB.productById = (id) => DB.products.find(p => p.id === id);
DB.packageById = (id) => DB.packages.find(p => p.id === id);
DB.lessonCount = (c) => c.chapters.reduce((n, ch) => n + ch.lessons.length, 0);
DB.catLabel = (id) => (DB.cats.find(c => c.id === id) || {}).ar || id;
