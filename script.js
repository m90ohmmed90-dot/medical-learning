// ===== 1. البيانات =====
// كل مصطلح: الكلمة، ثم المعنى بالإنجليزية، ثم المعنى بالعربية
const terms = [
  ["Cardio-", "Relating to the heart", "متعلق بالقلب"],
  ["Neuro-", "Relating to nerves", "متعلق بالأعصاب"],
  ["Gastro-", "Relating to the stomach", "متعلق بالمعدة"],
  ["Hepato-", "Relating to the liver", "متعلق بالكبد"],
  ["Nephro-", "Relating to the kidney", "متعلق بالكلية"],
  ["Osteo-", "Relating to bone", "متعلق بالعظم"],
  ["-itis", "Inflammation", "التهاب"],
  ["-ectomy", "Surgical removal", "استئصال جراحي"],
  ["-logy", "Study of", "علم دراسة"],
  ["Hyper-", "Above normal", "أعلى من الطبيعي"],
  ["Hypo-", "Below normal", "أقل من الطبيعي"],
  ["Tachycardia", "Fast heart rate", "تسارع ضربات القلب"],
  ["Bradycardia", "Slow heart rate", "بطء ضربات القلب"],
  ["Flexion", "Bending a joint", "ثني المفصل"],
  ["Extension", "Straightening a joint", "مد المفصل"]
];

const systems = [
  { en: "Digestive System", ar: "الجهاز الهضمي",
    textEn: "Breaks down food and absorbs nutrients. Main organs: mouth, esophagus, stomach, small and large intestines.",
    textAr: "يهضم الطعام ويمتص الغذاء. أهم أعضائه: الفم والمريء والمعدة والأمعاء الدقيقة والغليظة." },
  { en: "Respiratory System", ar: "الجهاز التنفسي",
    textEn: "Takes in oxygen and removes carbon dioxide. Main organs: nose, trachea, bronchi and lungs.",
    textAr: "يأخذ الأكسجين ويطرد ثاني أكسيد الكربون. أهم أعضائه: الأنف والقصبة الهوائية والشعب والرئتان." },
  { en: "Nervous System", ar: "الجهاز العصبي",
    textEn: "Receives information and controls responses. Main parts: brain, spinal cord and nerves.",
    textAr: "يستقبل المعلومات ويتحكم في الاستجابات. أهم أجزائه: الدماغ والحبل الشوكي والأعصاب." },
  { en: "Cardiovascular System", ar: "الجهاز القلبي الوعائي",
    textEn: "Moves blood around the body. Main parts: heart and blood vessels.",
    textAr: "ينقل الدم في الجسم. أهم أجزائه: القلب والأوعية الدموية." },
  { en: "Urinary System", ar: "الجهاز البولي",
    textEn: "Filters blood and removes waste in urine. Main organs: kidneys, ureters, bladder and urethra.",
    textAr: "يصفّي الدم ويطرد الفضلات في البول. أهم أعضائه: الكليتان والحالبان والمثانة والإحليل." },
  { en: "Skeletal System", ar: "الجهاز الهيكلي",
    textEn: "Supports the body, protects organs and helps movement. Main parts: bones and joints.",
    textAr: "يدعم الجسم ويحمي الأعضاء ويساعد على الحركة. أهم أجزائه: العظام والمفاصل." }
];

// answer هو رقم الإجابة الصحيحة، والعد يبدأ من 0
const questions = [
  { en: "What does '-itis' mean?", ar: "ما معنى '\u2066-itis\u2069'؟", answer: 1,
    options: [["Removal", "استئصال"], ["Inflammation", "التهاب"], ["Study", "دراسة"]] },
  { en: "Where does most nutrient absorption happen?", ar: "أين يحدث معظم امتصاص الغذاء؟", answer: 2,
    options: [["Stomach", "المعدة"], ["Large intestine", "الأمعاء الغليظة"], ["Small intestine", "الأمعاء الدقيقة"]] },
  { en: "Where does gas exchange happen?", ar: "أين يحدث تبادل الغازات؟", answer: 0,
    options: [["Alveoli", "الحويصلات الهوائية"], ["Trachea", "القصبة الهوائية"], ["Larynx", "الحنجرة"]] },
  { en: "The central nervous system is the brain and the ...", ar: "الجهاز العصبي المركزي هو الدماغ و...", answer: 1,
    options: [["Nerves", "الأعصاب"], ["Spinal cord", "الحبل الشوكي"], ["Heart", "القلب"]] },
  { en: "What is bradycardia?", ar: "ما هو Bradycardia؟", answer: 2,
    options: [["Fast heart rate", "تسارع القلب"], ["High blood pressure", "ارتفاع ضغط الدم"], ["Slow heart rate", "بطء القلب"]] }
];

// ===== 2. حالة الموقع =====
let lang = "en";
let current = 0;      // رقم السؤال الحالي
let score = 0;        // النتيجة
let chosen = null;    // الإجابة التي اختارها الطالب

// دالة صغيرة تنشئ عنصراً وتضع فيه نصاً
function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}
// تختار النص حسب اللغة الحالية
function t(en, ar) { return lang === "en" ? en : ar; }

// ===== 3. المصطلحات =====
function showTerms() {
  const word = document.getElementById("search").value.trim().toLowerCase();
  const list = document.getElementById("termList");
  list.innerHTML = "";
  const found = terms.filter(item => item.join(" ").toLowerCase().includes(word));
  found.forEach(([term, en, ar]) => {
    const card = make("div", "", "card");
    // bdi يمنع انعكاس الشرطة في الواجهة العربية
    const title = make("h3");
    title.append(make("bdi", term));
    title.firstChild.dir = "ltr";
    card.append(title, make("p", t(en, ar)));
    list.append(card);
  });
  if (found.length === 0) list.append(make("p", t("No results.", "لا توجد نتائج.")));
}

// ===== 4. أجهزة الجسم =====
function showSystems() {
  const list = document.getElementById("systemList");
  // نتذكر الأقسام المفتوحة حتى لا تُغلق عند تغيير اللغة
  const open = [...list.querySelectorAll("details")].map(d => d.open);
  list.innerHTML = "";
  systems.forEach((s, i) => {
    const box = make("details");
    box.open = Boolean(open[i]);
    box.append(make("summary", t(s.en, s.ar)), make("p", t(s.textEn, s.textAr)));
    list.append(box);
  });
}

// ===== 5. الاختبار =====
function showQuiz() {
  const box = document.getElementById("quizBox");
  box.innerHTML = "";

  if (current >= questions.length) {
    box.append(make("h3", t("Your score: ", "نتيجتك: ") + score + " / " + questions.length));
    const again = make("button", t("Try again", "أعد المحاولة"), "next");
    again.onclick = () => { current = 0; score = 0; chosen = null; showQuiz(); };
    box.append(again);
    return;
  }

  const q = questions[current];
  box.append(make("p", t("Question ", "السؤال ") + (current + 1) + " / " + questions.length));
  box.append(make("h3", t(q.en, q.ar)));

  q.options.forEach(([en, ar], i) => {
    const btn = make("button", t(en, ar), "option");
    if (chosen !== null) {
      btn.disabled = true;               // لا يمكن تغيير الإجابة
      if (i === q.answer) btn.classList.add("correct");
      else if (i === chosen) btn.classList.add("wrong");
    }
    btn.onclick = () => {
      chosen = i;
      if (i === q.answer) score++;
      showQuiz();
    };
    box.append(btn);
  });

  if (chosen !== null) {
    const right = chosen === q.answer;
    box.append(make("p", right ? t("✓ Correct!", "✓ إجابة صحيحة!")
                              : t("✗ Not correct. See the green answer.", "✗ إجابة خاطئة. انظر الإجابة الخضراء.")));
    const next = make("button", t("Next", "التالي"), "next");
    next.onclick = () => { current++; chosen = null; showQuiz(); };
    box.append(next);
  }
}

// ===== 6. تغيير اللغة =====
function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en]").forEach(el => el.textContent = el.dataset[lang]);
  document.getElementById("langBtn").textContent = t("العربية", "English");
  document.getElementById("search").placeholder = t("Search...", "ابحث...");
  showTerms();
  showSystems();
  showQuiz();
}

document.getElementById("langBtn").onclick = () => {
  lang = lang === "en" ? "ar" : "en";
  applyLanguage();
};
document.getElementById("search").oninput = showTerms;

// ===== 7. التنقل بين الأقسام =====
document.querySelectorAll(".tab").forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll(".page").forEach(p => p.hidden = p.id !== tab.dataset.page);
    document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b === tab));
  };
});

applyLanguage();
