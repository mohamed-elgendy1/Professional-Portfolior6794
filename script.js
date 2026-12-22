const translations = {
  canals: {
    en: { eyebrow: "COMMUNITY CHALLENGE · STEM TITANS", title: "Canal Waste Challenge", description: "A team investigation into waste accumulation along canals and drains. The work began with field observations and documentation of visible waste, blocked sections and environmental concerns. The project connects scientific inquiry and mathematical thinking to a local community challenge.", details: "Team: STEM TITANS · Mathematics contribution: observation organization, quantitative thinking and evidence-based problem framing. This portfolio entry describes the investigation focus; it does not claim a completed technical solution." },
    ar: { eyebrow: "تحدٍّ مجتمعي · STEM TITANS", title: "تحدي المخلفات في الترع", description: "بحث جماعي حول تراكم المخلفات على جوانب الترع والمصارف. بدأ العمل بالملاحظة الميدانية وتوثيق المخلفات الظاهرة والمناطق التي تعوقها والمشكلات البيئية المرتبطة بها. يربط المشروع الاستقصاء العلمي والتفكير الرياضي بتحدٍّ مجتمعي محلي.", details: "الفريق: STEM TITANS · مساهمة الرياضيات: تنظيم الملاحظات، والتفكير الكمي، وصياغة المشكلة اعتمادًا على الأدلة. يصف هذا الجزء محور البحث ولا يدّعي اكتمال حل تقني." }
  },
  visit: {
    en: { eyebrow: "FIELD OBSERVATION · STEM EDUCATION", title: "Inside a STEM School", description: "A field visit focused on the school's learning environment and facilities: science laboratories, a fabrication lab, learning resources, student projects and examples of experiential learning. The visit offered a closer look at how practical resources can support inquiry and interdisciplinary work.", details: "Scope note: this was a site and facilities visit with limited observation of learning activities, not a full classroom-observation study." },
    ar: { eyebrow: "ملاحظة ميدانية · تعليم STEM", title: "داخل مدرسة STEM", description: "زيارة ميدانية ركزت على بيئة التعلم والتجهيزات داخل المدرسة، ومنها معامل العلوم ومعمل التصنيع ومصادر التعلم ومشروعات الطلاب وبعض نماذج التعلم القائم على الخبرة. أتاحت الزيارة التعرف عن قرب إلى دور الإمكانات العملية في دعم الاستقصاء والعمل متعدد التخصصات.", details: "توضيح النطاق: كانت الزيارة جولة للتعرف إلى الموقع والتجهيزات مع ملاحظات محدودة لبعض أنشطة التعلم، وليست دراسة كاملة لملاحظة التدريس داخل الفصول." }
  },
  mathspace: {
    en: { eyebrow: "LEARNING EXPERIENCE · CONCEPT", title: "MathSpace Concept", description: "An evolving concept for an interactive mathematics space. The direction brings together concise explanations, visual exploration and a place to present student work, with the goal of making mathematical ideas easier to investigate and communicate.", details: "Status: concept / ongoing development. The portfolio presents the educational direction, not a claim that a complete platform has been launched." },
    ar: { eyebrow: "خبرة تعلم · تصور مبدئي", title: "تصور MathSpace", description: "تصور متطور لمساحة تفاعلية لتعلم الرياضيات، تجمع بين الشروحات المختصرة والاستكشاف البصري ومساحة لعرض أعمال الطلاب؛ بهدف جعل الأفكار الرياضية أسهل في البحث والتواصل.", details: "الحالة: تصور قيد التطوير. يعرض هذا الجزء الاتجاه التعليمي للفكرة، ولا يدّعي إطلاق منصة مكتملة." }
  }
};
const body = document.body;
const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");
let language = "en";
langToggle.addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";
  body.lang = language;
  body.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach(el => {
    el.innerHTML = el.dataset[language];
  });
  langToggle.textContent = language === "en" ? "عربي" : "English";
  document.documentElement.title = language === "en" ? "Professional Portfolio" : "معرض الأعمال";
});
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  themeToggle.querySelector(".theme-icon").textContent = body.classList.contains("dark") ? "☾" : "☼";
});
document.getElementById("year").textContent = new Date().getFullYear();
const dialog = document.getElementById("projectDialog");
document.querySelectorAll(".project-card").forEach(card => {
  const open = () => {
    const item = translations[card.dataset.project][language];
    document.getElementById("dialogEyebrow").textContent = item.eyebrow;
    document.getElementById("dialogTitle").textContent = item.title;
    document.getElementById("dialogDescription").textContent = item.description;
    document.getElementById("dialogDetails").textContent = item.details;
    dialog.showModal();
  };
  card.addEventListener("click", open);
  card.querySelector(".arrow-button").addEventListener("click", e => { e.stopPropagation(); open(); });
});
document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
