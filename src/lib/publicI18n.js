import { useCallback, useEffect, useState } from 'react';
import i18n from '../i18n';

const KEY = 'dave-academy-language';

const dict = {
  en: {
    nav_home: 'Home', nav_features: 'Features', nav_explore: 'Explore Platform', nav_about: 'About Us', nav_contact: 'Contact', nav_login: 'Log In',
    hero_badge: 'Premium English education platform',
    hero_title: 'Learn English with confidence.',
    hero_sub: 'Dave English Academy combines classroom learning with a modern digital platform — so students can study, practice, and grow every day.',
    hero_cta: 'Explore Platform', hero_cta2: 'Log In',
    hero_note: 'For enrolled students, teachers, and administrators.',
    trust_1: 'Structured learning', trust_2: 'Real progress tracking', trust_3: 'Built for students',
    features_title: 'Everything a modern academy needs',
    features_sub: 'Real tools used inside the Dave English Academy platform to support learning, practice, and motivation.',
    f_lessons: 'Interactive Lessons', f_lessons_d: 'Organized lesson materials that keep learning clear and structured.',
    f_homework: 'Homework Management', f_homework_d: 'Assignments, submissions, and feedback in one place.',
    f_vocab: 'Vocabulary Learning', f_vocab_d: 'Practice and remember new words with focused vocabulary tools.',
    f_dict: 'Digital Dictionary', f_dict_d: 'Quick word lookups to support reading and learning.',
    f_games: 'Educational Games', f_games_d: 'Learn through play with engaging educational activities.',
    f_tests: 'Online Assessments', f_tests_d: 'Tests that help measure understanding and progress.',
    f_progress: 'Learning Progress', f_progress_d: 'Clear visibility into growth over time.',
    f_achievements: 'Achievements', f_achievements_d: 'Milestones that recognize effort and success.',
    f_ranking: 'Rankings & Motivation', f_ranking_d: 'Healthy motivation through friendly ranking.',
    f_pets: 'Virtual Pet Collection', f_pets_d: 'A fun reward system that keeps students engaged.',
    exp_title: 'A learning experience that feels connected',
    exp_sub: 'Dave English Academy brings lessons, practice, and progress together — so students always know what to do next and can see how far they’ve come.',
    exp_point1: 'One place for lessons, homework, and practice',
    exp_point2: 'Clear progress that builds confidence',
    exp_point3: 'Motivation through achievements and rewards',
    ben_students_title: 'Built for students',
    ben_students_sub: 'Tools that make learning clear, engaging, and rewarding.',
    ben_s1: 'Know what to study next', ben_s2: 'Practice vocabulary and skills', ben_s3: 'Track your own progress', ben_s4: 'Stay motivated with rewards',
    ben_parents_title: 'Value parents can trust',
    ben_parents_sub: 'A structured, modern approach to English learning.',
    ben_p1: 'A clear learning structure', ben_p2: 'Modern digital learning tools', ben_p3: 'Motivation built into the experience', ben_p4: 'A professional academy environment',
    about_title: 'About Dave English Academy',
    about_body: 'Dave English Academy is an English learning academy focused on helping students build real confidence in English. We combine structured classroom education with a modern digital platform that supports practice, progress, and motivation.',
    about_note: 'Our goal is simple: make learning English clear, engaging, and effective.',
    how_title: 'A clear path for every student',
    how_sub: 'Dave English Academy combines guided teaching with digital tools that make practice and progress easy to follow.',
    how_1_t: 'Learn in class', how_1_d: 'Students build strong foundations with structured English lessons.',
    how_2_t: 'Practice on the platform', how_2_d: 'Homework, vocabulary, games, and tests keep learning active between lessons.',
    how_3_t: 'Track progress & stay motivated', how_3_d: 'Progress, achievements, rankings, and rewards help students stay engaged.',
    contact_title: 'Get in touch',
    contact_sub: 'Interested in joining Dave English Academy? Reach out to learn more about enrollment and classes.',
    contact_cta: 'Contact the academy',
    contact_note: 'For enrollment details and class schedules, please contact the academy directly.',
    footer_tag: 'Premium English education, powered by a modern learning platform.',
    footer_pages: 'Pages', footer_account: 'Account', footer_rights: '© 2026 Dave English Academy. All rights reserved.',
    footer_demo: 'Public preview. Enrolled users can log in to access the full platform.',
    explore_badge: 'Demo Mode — Explore the Dave English Academy learning experience.',
    explore_title: 'Explore the platform',
    explore_sub: 'This interactive preview shows how the student experience feels. All data is fictional and for demonstration only.',
    explore_nav: 'Demo sections',
    demo_dashboard: 'Student Dashboard', demo_lessons: 'My Lessons', demo_homework: 'My Homework', demo_vocab: 'My Vocabulary',
    demo_dict: 'Dictionary', demo_games: 'Educational Games', demo_tests: 'Online Tests', demo_progress: 'My Progress',
    demo_achievements: 'My Achievements', demo_ranking: 'My Ranking', demo_pets: 'Pet Collection',
    demo_locked: 'This action is available to enrolled students inside the full platform.',
    demo_fictional: 'Fictional preview data',
    login_title: 'Welcome back',
    login_sub: 'Sign in to access your Dave English Academy account.',
    login_back: 'Back to website',
  },
  uz: {
    nav_home: 'Bosh sahifa', nav_features: 'Imkoniyatlar', nav_explore: 'Platformani ko‘rish', nav_about: 'Biz haqimizda', nav_contact: 'Aloqa', nav_login: 'Kirish',
    hero_badge: 'Premium ingliz tili ta’lim platformasi',
    hero_title: 'Ingliz tilini ishonch bilan o‘rganing.',
    hero_sub: 'Dave English Academy sinfdagi ta’limni zamonaviy raqamli platforma bilan birlashtiradi — shunda o‘quvchilar har kuni o‘rganadi, mashq qiladi va rivojlanadi.',
    hero_cta: 'Platformani ko‘rish', hero_cta2: 'Kirish',
    hero_note: 'Ro‘yxatdan o‘tgan o‘quvchilar, o‘qituvchilar va administratorlar uchun.',
    trust_1: 'Tizimli o‘qish', trust_2: 'Haqiqiy rivojlanish nazorati', trust_3: 'O‘quvchilar uchun yaratilgan',
    features_title: 'Zamonaviy akademiya uchun kerak bo‘lgan hamma narsa',
    features_sub: 'Dave English Academy platformasida o‘qish, mashq va motivatsiyani qo‘llab-quvvatlovchi real vositalar.',
    f_lessons: 'Interaktiv darslar', f_lessons_d: 'O‘qishni aniq va tizimli qiladigan dars materiallari.',
    f_homework: 'Uy vazifalari', f_homework_d: 'Topshiriqlar, javoblar va fikr-mulohazalar bir joyda.',
    f_vocab: 'Lug‘at o‘rganish', f_vocab_d: 'Yangi so‘zlarni yodlash uchun qulay mashqlar.',
    f_dict: 'Raqamli lug‘at', f_dict_d: 'O‘qish va o‘rganishda tez so‘z qidirish.',
    f_games: 'Ta’limiy o‘yinlar', f_games_d: 'Qiziqarli mashg‘ulotlar orqali o‘ynab o‘rganing.',
    f_tests: 'Onlayn baholash', f_tests_d: 'Bilim va rivojlanishni o‘lchashga yordam beradigan testlar.',
    f_progress: 'O‘quv rivoji', f_progress_d: 'Vaqt davomida o‘sishni aniq ko‘rish.',
    f_achievements: 'Yutuqlar', f_achievements_d: 'Mehnat va muvaffaqiyatni e’tirof etuvchi bosqichlar.',
    f_ranking: 'Reyting va motivatsiya', f_ranking_d: 'Do‘stona reyting orqali sog‘lom motivatsiya.',
    f_pets: 'Virtual uy hayvonlari', f_pets_d: 'O‘quvchilarni qiziqtirib turadigan qiziqarli mukofot tizimi.',
    exp_title: 'Bir butun bo‘lib his qilinadigan o‘quv tajribasi',
    exp_sub: 'Dave English Academy darslar, mashqlar va rivojlanishni birlashtiradi — o‘quvchi keyin nima qilishni biladi va qanchalik o‘sganini ko‘radi.',
    exp_point1: 'Darslar, uy vazifalari va mashqlar bir joyda',
    exp_point2: 'Ishonchni oshiradigan aniq rivojlanish',
    exp_point3: 'Yutuqlar va mukofotlar orqali motivatsiya',
    ben_students_title: 'O‘quvchilar uchun yaratilgan',
    ben_students_sub: 'O‘qishni aniq, qiziqarli va foydali qiladigan vositalar.',
    ben_s1: 'Keyin nima o‘rganishni bilish', ben_s2: 'So‘z va ko‘nikmalarni mashq qilish', ben_s3: 'Shaxsiy rivojlanishni kuzatish', ben_s4: 'Mukofotlar bilan motivatsiya',
    ben_parents_title: 'Ota-onalar ishonadigan qiymat',
    ben_parents_sub: 'Ingliz tilini o‘rganishga tizimli va zamonaviy yondashuv.',
    ben_p1: 'Aniq o‘quv tuzilmasi', ben_p2: 'Zamonaviy raqamli vositalar', ben_p3: 'Tajriba ichiga singdirilgan motivatsiya', ben_p4: 'Professional akademiya muhiti',
    about_title: 'Dave English Academy haqida',
    about_body: 'Dave English Academy — o‘quvchilarga ingliz tilida haqiqiy ishonch hosil qilishga yordam beradigan ingliz tili akademiyasi. Biz tizimli sinf ta’limini mashq, rivojlanish va motivatsiyani qo‘llab-quvvatlovchi zamonaviy raqamli platforma bilan birlashtiramiz.',
    about_note: 'Maqsadimiz oddiy: ingliz tilini o‘rganishni aniq, qiziqarli va samarali qilish.',
    how_title: 'Har bir o‘quvchi uchun aniq yo‘l',
    how_sub: 'Dave English Academy darslarni amaliyot va rivojlanishni oson kuzatib boradigan raqamli vositalar bilan birlashtiradi.',
    how_1_t: 'Sinfda o‘rganing', how_1_d: 'O‘quvchilar tizimli ingliz tili darslari orqali mustahkam poydevor quradi.',
    how_2_t: 'Platformada mashq qiling', how_2_d: 'Uy vazifalari, lug‘at, o‘yinlar va testlar darslar orasida ham o‘rganishni faol ushlab turadi.',
    how_3_t: 'Rivojlanishni kuzating va motivatsiya oling', how_3_d: 'Rivojlanish, yutuqlar, reyting va mukofotlar o‘quvchilarni qiziqtirib turadi.',
    contact_title: 'Bog‘laning',
    contact_sub: 'Dave English Academy’ga qo‘shilmoqchimisiz? Qabul va darslar haqida bilish uchun murojaat qiling.',
    contact_cta: 'Akademiya bilan bog‘lanish',
    contact_note: 'Qabul va dars jadvali bo‘yicha to‘g‘ridan-to‘g‘ri akademiyaga murojaat qiling.',
    footer_tag: 'Zamonaviy o‘quv platformasi bilan premium ingliz tili ta’limi.',
    footer_pages: 'Sahifalar', footer_account: 'Hisob', footer_rights: '© 2026 Dave English Academy. Barcha huquqlar himoyalangan.',
    footer_demo: 'Ommaviy ko‘rinish. Ro‘yxatdan o‘tgan foydalanuvchilar to‘liq platformaga kirishlari mumkin.',
    explore_badge: 'Demo rejim — Dave English Academy o‘quv tajribasini sinab ko‘ring.',
    explore_title: 'Platformani sinab ko‘ring',
    explore_sub: 'Bu interaktiv ko‘rinish o‘quvchi tajribasi qanday his qilinishini ko‘rsatadi. Barcha ma’lumotlar xayoliy va faqat namoyish uchun.',
    explore_nav: 'Demo bo‘limlar',
    demo_dashboard: 'Boshqaruv paneli', demo_lessons: 'Darslarim', demo_homework: 'Uy vazifalarim', demo_vocab: 'Lug‘atim',
    demo_dict: 'Lug‘at', demo_games: 'Ta’limiy o‘yinlar', demo_tests: 'Onlayn testlar', demo_progress: 'Rivojlanishim',
    demo_achievements: 'Yutuqlarim', demo_ranking: 'Reytingim', demo_pets: 'Uy hayvonlari',
    demo_locked: 'Bu amal to‘liq platformada ro‘yxatdan o‘tgan o‘quvchilar uchun mavjud.',
    demo_fictional: 'Xayoliy namoyish ma’lumotlari',
    login_title: 'Xush kelibsiz',
    login_sub: 'Dave English Academy hisobingizga kirish uchun tizimga kiring.',
    login_back: 'Saytga qaytish',
  },
};

export function usePublicLang() {
  // keep in sync with i18n's stored language (Uzbek default for first-time visitors)
  const getLang = () => {
    const v = localStorage.getItem(KEY);
    if (v === 'en' || v === 'uz') return v;
    return 'uz';
  };
  const [lang, setLang] = useState(getLang);

  useEffect(() => {
    const on = () => setLang(getLang());
    window.addEventListener('storage', on);
    return () => window.removeEventListener('storage', on);
  }, []);

  const set = useCallback((next) => {
    localStorage.setItem(KEY, next);
    // also update i18n so the app side stays consistent
    i18n.changeLanguage(next);
    setLang(next);
  }, []);

  const toggle = useCallback(() => set(getLang() === 'en' ? 'uz' : 'en'), [set]);
  const t = useCallback((key) => dict[lang]?.[key] ?? dict.en[key] ?? key, [lang]);

  return { lang, setLang: set, toggleLang: toggle, t };
}
