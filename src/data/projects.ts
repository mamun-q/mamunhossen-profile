import type { Project } from './types';

/**
 * Project showcase records. Buttons render only when a URL exists —
 * no dead links, ever.
 */
export const projects: Project[] = [
  {
    id: 'meetbook',
    name: 'MeetBook',
    tagline: {
      en: 'A complete social platform, made in Bangladesh.',
      bn: 'একটি পূর্ণাঙ্গ সোশ্যাল প্ল্যাটফর্ম — তৈরি বাংলাদেশে।',
    },
    description: {
      en: 'Feed, friends, groups & pages, real-time chat, stories and an ecosystem of independent AI companions — designed mobile-first and live on the web for everyone.',
      bn: 'ফিড, বন্ধু, গ্রুপ ও পেজ, রিয়েল-টাইম চ্যাট, স্টোরি আর স্বাধীন AI সঙ্গীদের এক পুরো ecosystem — মোবাইল-প্রথম ডিজাইনে, সবার জন্য লাইভ।',
    },
    tech: ['JavaScript', 'Supabase', 'Realtime', 'PWA', 'Cloudinary'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://meetbook.qd.je/',
    githubUrl: 'https://github.com/mamun-q/MeetBook',
    image:
      'https://res.cloudinary.com/e3sdmsgs/image/upload/v1795445110/meetbook/trfaijkp9rvwvlf22uiu.jpg',
    gradient: '#0b3d2e',
    monogram: 'M',
  },
  {
    id: 'addabook',
    name: 'AddaBook',
    tagline: {
      en: 'A friendly social home for everyday adda.',
      bn: 'প্রতিদিনের আড্ডার নিজের সামাজিক জায়গা।',
    },
    description: {
      en: 'Posts, stories, friends, groups, real-time chat, pages, events, a community marketplace and a token wallet — an original, mobile-first social platform in Bangla, live on the web.',
      bn: 'পোস্ট, স্টোরি, বন্ধু, গ্রুপ, রিয়েল-টাইম চ্যাট, পেজ, ইভেন্ট, কমিউনিটি বাজার আর টোকেন ওয়ালেট — বাংলায় মোবাইল-প্রথম, সম্পূর্ণ নিজস্ব ডিজাইনের সোশ্যাল প্ল্যাটফর্ম, লাইভ।',
    },
    tech: ['JavaScript', 'Supabase', 'Realtime', 'GitHub Pages'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://mamun-q.github.io/addabook/',
    githubUrl: 'https://github.com/mamun-q/addabook',
    gradient: '#8a5a12',
    monogram: 'আ',
  },
  {
    id: 'porashona',
    name: 'পড়াশোনা (Porashona)',
    tagline: {
      en: 'Free study notes & model tests for SSC, HSC, Admission and BCS.',
      bn: 'SSC, HSC, Admission ও BCS প্রস্তুতির ফ্রি নোট ও মডেল টেস্ট।',
    },
    description: {
      en: 'Chapter-wise notes, suggestions and live model tests with verified answers and explanations — free for students across Bangladesh.',
      bn: 'অধ্যায়ভিত্তিক নোট, সাজেশন আর যাচাই করা উত্তর ও ব্যাখ্যাসহ লাইভ মডেল টেস্ট — সারা দেশের শিক্ষার্থীদের জন্য সম্পূর্ণ ফ্রি।',
    },
    tech: ['Blogger', 'Education', 'Bangla'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://porashona-edu.blogspot.com/',
    gradient: '#14532d',
    monogram: 'প',
  },
  {
    id: 'limon-labs',
    name: 'LIMON Labs',
    tagline: {
      en: 'The lab where every LIMON project is shown and updated.',
      bn: 'যেখানে সব LIMON প্রজেক্ট দেখানো ও আপডেট করা হয়।',
    },
    description: {
      en: 'A WebGL showcase of all my websites and projects to date — MeetBook, AddaBook, পড়াশোনা, Hisab, Fuchka Mama and more — with live links, built to feel alive on a phone.',
      bn: 'আমার সব ওয়েবসাইট ও প্রজেক্টের WebGL প্রদর্শনী — MeetBook, আড্ডাBook, পড়াশোনা, হিসাব, ফুচকা মামাসহ সবকিছু, লাইভ লিঙ্কসহ, ফোনেই জীবন্ত অনুভূতির জন্য তৈরি।',
    },
    tech: ['WebGL', 'JavaScript', 'GitHub Pages'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://mamun-q.github.io/limon-labs/',
    gradient: '#1e3a5f',
    monogram: 'L',
  },
  {
    id: 'hisab',
    name: 'হিসাব (Hisab)',
    tagline: {
      en: 'A free Bangla calculator for everyday hisab.',
      bn: 'প্রতিদিনের হিসাবের জন্য ফ্রি বাংলা ক্যালকুলেটর।',
    },
    description: {
      en: 'Income–expense hisab, GPA and CGPA calculators, an age calculator and a rupee–taka converter — simple, fast and free, designed for cheap phones and slow internet.',
      bn: 'আয়-ব্যয়ের হিসাব, GPA ও CGPA ক্যালকুলেটর, বয়স হিসাব আর রুপি-টাকা রূপান্তর — সহজ, দ্রুত আর ফ্রি, কম দামের ফোন ও ধীর ইন্টারনেটের জন্য ডিজাইন করা।',
    },
    tech: ['JavaScript', 'PWA', 'GitHub Pages'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://mamun-q.github.io/hisab/',
    gradient: '#14532d',
    monogram: 'হি',
  },
  {
    id: 'fuchka-mama',
    name: 'ফুচকা মামা (Fuchka Mama)',
    tagline: {
      en: 'A fun Bangla street-food game.',
      bn: 'মজার বাংলা স্ট্রিট-ফুড গেম।',
    },
    description: {
      en: 'Serve fuchka to hungry customers in a lively Bangla street-food game — quick rounds, chat and voice touches, made to run smoothly on an ordinary phone.',
      bn: 'ক্ষুধার্ত খদ্দেরদের ফুচকা পরিবেশন করুন প্রাণবন্ত বাংলা স্ট্রিট-ফুড গেমে — ছোট ছোট রাউন্ড, চ্যাট আর ভয়েসের ছোঁয়া, সাধারণ ফোনেই মসৃণ চলার জন্য তৈরি।',
    },
    tech: ['JavaScript', 'Canvas', 'GitHub Pages'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://mamun-q.github.io/fuchka-mama/',
    gradient: '#7c2d12',
    monogram: 'ফু',
  },
  {
    id: 'limonhub',
    name: 'Limonhub',
    tagline: {
      en: 'Verified Bangla news, three stories morning and evening.',
      bn: 'যাচাই করা বাংলা খবর, সকালে ও সন্ধ্যায় তিনটি করে।',
    },
    description: {
      en: 'A small Bangla news site publishing six verified, source-linked stories a day across ten categories — written in my own words, never invented.',
      bn: 'ছোট্ট বাংলা সংবাদ সাইট — প্রতিদিন দশটি বিভাগে ছয়টি যাচাই করা, সূত্রসহ খবর, নিজের ভাষায় লেখা, কখনো বানানো নয়।',
    },
    tech: ['HTML', 'JavaScript', 'GitHub Pages'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://mamun-q.github.io/limonhub/',
    gradient: '#334155',
    monogram: 'N',
  },
  {
    id: 'limon-ai',
    name: 'Limon AI',
    tagline: {
      en: 'A personal voice AI assistant for Android.',
      bn: 'Android-এর জন্য ব্যক্তিগত ভয়েস AI অ্যাসিস্ট্যান্ট।',
    },
    description: {
      en: 'My personal AI assistant that lives on my Android phone: voice commands in Bangla and English, an agentic step planner, reminders and app actions — designed to be genuinely useful every day, even from the lock screen.',
      bn: 'আমার Android ফোনে থাকা ব্যক্তিগত AI অ্যাসিস্ট্যান্ট: বাংলা ও ইংরেজিতে ভয়েস কমান্ড, এজেন্টিক ধাপ-পরিকল্পনা, রিমাইন্ডার আর অ্যাপ অ্যাকশন — লক স্ক্রিন থেকেও প্রতিদিন সত্যিকারের কাজে লাগার জন্য ডিজাইন করা।',
    },
    tech: ['Android', 'Kotlin WebView', 'Gemini AI', 'Voice Interaction'],
    status: { en: 'In Development', bn: 'উন্নয়নাধীন' },
    gradient: '#7c2d12',
    monogram: 'AI',
  },
  {
    id: 'limon-hq',
    name: 'LIMON HQ',
    tagline: {
      en: 'My private AI office — hand over a task, watch it move.',
      bn: 'আমার ব্যক্তিগত AI অফিস — কাজ দিলেই এগিয়ে যায়।',
    },
    description: {
      en: 'An Android app where I hand tasks to an AI team — manager, planner, coder, tester — and watch the progress live. A private tool, built for my own workflow.',
      bn: 'একটি Android অ্যাপ, যেখানে আমি AI দলকে — ম্যানেজার, প্ল্যানার, কোডার, টেস্টার — কাজ দিই আর অগ্রগতি লাইভ দেখি। সম্পূর্ণ ব্যক্তিগত টুল।',
    },
    tech: ['Android', 'AI Agents', 'GitHub API'],
    status: { en: 'Private', bn: 'ব্যক্তিগত' },
    gradient: '#123524',
    monogram: 'HQ',
  },
];
