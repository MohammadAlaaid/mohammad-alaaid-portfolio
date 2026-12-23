export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const copy = {
  en: {
    nav: { home: "Home", about: "About", work: "Work", contact: "Contact", dashboard: "Dashboard" },
    heroEyebrow: "PERSONAL PORTFOLIO",
    heroTitle: "Building thoughtful digital experiences.",
    heroText: "I'm Mohammad Alaaid — I enjoy turning ideas into clear, useful, and well-crafted digital products.",
    viewWork: "Explore my work", contactMe: "Get in touch",
    available: "Available for selected projects",
    aboutLabel: "A little about me",
    aboutTitle: "Curious by nature. Focused on the details.",
    aboutText: "I care about clean interfaces, accessible experiences, and software that solves real problems. This portfolio is a place to share what I'm learning and building.",
    skillsLabel: "What I work with", skillsTitle: "Tools & technologies",
    workLabel: "Selected work", workTitle: "A few things I've built",
    workText: "A small selection of projects. Replace these examples with your own work from the dashboard.",
    contactLabel: "Have a project in mind?", contactTitle: "Let's make something useful.",
    contactText: "Have an idea, a question, or an opportunity? Send a message and let's talk.",
    emailMe: "Email me", footer: "Designed and built with care.",
    admin: "Admin", signIn: "Sign in", signOut: "Sign out", dashboardTitle: "Content dashboard",
    dashboardText: "Manage the projects displayed on your portfolio.", addProject: "Add a project",
    projectTitle: "Project title", projectDescription: "Short description", projectUrl: "Project URL",
    save: "Save project", delete: "Delete", noProjects: "No projects yet. Add your first project below.",
    loginTitle: "Welcome back", loginText: "Sign in to manage your portfolio.",
    email: "Email address", password: "Password", login: "Sign in", loginError: "Could not sign in. Check your details and try again.",
    backHome: "Back to website", tech: "Technology",
  },
  ar: {
    nav: { home: "الرئيسية", about: "نبذة عني", work: "أعمالي", contact: "تواصل", dashboard: "لوحة التحكم" },
    heroEyebrow: "المعرض الشخصي",
    heroTitle: "أصنع تجارب رقمية مدروسة.",
    heroText: "أنا محمد العايد، أحب تحويل الأفكار إلى منتجات رقمية واضحة ومفيدة ومتقنة.",
    viewWork: "استكشف أعمالي", contactMe: "تواصل معي",
    available: "متاح لمشاريع مختارة",
    aboutLabel: "نبذة بسيطة", aboutTitle: "فضولي بطبيعتي، ودقيق في التفاصيل.",
    aboutText: "أهتم بالواجهات النظيفة، وتجارب الاستخدام السهلة، والبرمجيات التي تحل مشكلات حقيقية. هذا الموقع مساحة لمشاركة ما أتعلمه وأبنيه.",
    skillsLabel: "مجالات عملي", skillsTitle: "الأدوات والتقنيات",
    workLabel: "أعمال مختارة", workTitle: "بعض المشاريع التي أنجزتها",
    workText: "مجموعة أولية من المشاريع. استبدل الأمثلة بأعمالك الحقيقية من لوحة التحكم.",
    contactLabel: "لديك فكرة مشروع؟", contactTitle: "لنبنِ شيئاً مفيداً معاً.",
    contactText: "لديك فكرة أو سؤال أو فرصة تعاون؟ أرسل رسالة ولنبدأ الحديث.",
    emailMe: "راسلني", footer: "صُمم ونُفذ بعناية.",
    admin: "الإدارة", signIn: "دخول", signOut: "تسجيل الخروج", dashboardTitle: "لوحة إدارة المحتوى",
    dashboardText: "أدر المشاريع التي تظهر في موقعك الشخصي.", addProject: "إضافة مشروع",
    projectTitle: "عنوان المشروع", projectDescription: "وصف مختصر", projectUrl: "رابط المشروع",
    save: "حفظ المشروع", delete: "حذف", noProjects: "لا توجد مشاريع بعد. أضف أول مشروع بالأسفل.",
    loginTitle: "مرحباً بعودتك", loginText: "سجّل الدخول لإدارة موقعك.",
    email: "البريد الإلكتروني", password: "كلمة المرور", login: "تسجيل الدخول", loginError: "تعذر تسجيل الدخول. تحقق من البيانات وحاول مجدداً.",
    backHome: "العودة للموقع", tech: "التقنيات",
  },
} as const;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
