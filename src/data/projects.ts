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
    liveUrl: 'https://www.meetbook.qd.je/',
    githubUrl: 'https://github.com/mamun-q/MeetBook',
    image:
      'https://res.cloudinary.com/e3sdmsgs/image/upload/v1795445110/meetbook/trfaijkp9rvwvlf22uiu.jpg',
    gradient: 'linear-gradient(135deg,#1877f2 0%,#7b61ff 60%,#c86bff 100%)',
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
      en: '340+ chapter-wise model tests with verified answers and explanations, plus notes and suggestions — free for students across Bangladesh. A companion blog, পড়াশোনা এডুকেশন, covers Classes 6–10.',
      bn: '৩৪০+ অধ্যায়ভিত্তিক মডেল টেস্ট, যাচাই করা উত্তর ও ব্যাখ্যাসহ, সঙ্গে নোট ও সাজেশন — সারা দেশের শিক্ষার্থীদের জন্য সম্পূর্ণ ফ্রি। সঙ্গী ব্লগ পড়াশোনা এডুকেশন ষষ্ঠ থেকে দশম শ্রেণির জন্য।',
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
    liveUrl: 'https://limonlabs.is-a.dev/',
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
      en: 'A small Bangla news site publishing six verified, source-linked stories a day across ten categories — written in my own words, never invented. সম্পাদক ও প্রকাশক: Md Mamun Hossen Limon.',
      bn: 'ছোট্ট বাংলা সংবাদ সাইট — প্রতিদিন দশটি বিভাগে ছয়টি যাচাই করা, সূত্রসহ খবর, নিজের ভাষায় লেখা, কখনো বানানো নয়।',
    },
    tech: ['HTML', 'JavaScript', 'GitHub Pages'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://limonhub.wordpress.com/',
    gradient: '#334155',
    monogram: 'N',
  },
  {
    id: 'limon-ai',
    name: 'Jarvis',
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
    gradient: 'linear-gradient(135deg,#0ea5e9 0%,#6366f1 55%,#a855f7 100%)',
    monogram: 'AI',
  },
  {
    id: 'mohabbat-bhi-tujhi-se',
    name: 'Mohabbat Bhi Tujhi Se — MAMUN HOSSEN LIMON',
    tagline: {
      en: 'My new Hindi heartbreak song with an animated music video.',
      bn: 'আমার নতুন হিন্দি দুঃখের গান, animated music video সহ।',
    },
    description: {
      en: 'Released 26 December 2026. Written, sung and produced by me. Spotify: https://open.spotify.com/album/1GnQfybiIKkjefhffGn3yg Spotify artist: https://open.spotify.com/artist/6gu3o6oYNIS8u9PnoBZpaK YouTube: https://youtu.be/Cn4-ydRFLYA Genius: https://genius.com/Mamun-hossen-limon-mohabbat-bhi-tujhi-se-lyrics MusicBrainz: https://musicbrainz.org/release/0051e78a-d814-4695-af75-ff8dddd1af48 Also live on Anghami, Meta and SoundCloud; Deezer delivered, Apple Music and Amazon waiting.',
      bn: 'মুক্তি ২৬ ডিসেম্বর ২০২৬। লেখা, গাওয়া ও প্রডিউস নিজেরই। Spotify, YouTube, Anghami, Meta ও SoundCloud-এ live; Deezer delivered, Apple Music ও Amazon waiting।',
    },
    tech: ['Spotify Live','Anghami Live','Meta Live','SoundCloud Live','Deezer Delivered','Apple Waiting','Amazon Waiting'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://open.spotify.com/album/1GnQfybiIKkjefhffGn3yg',
    gradient: 'linear-gradient(135deg,#1e1b4b 0%,#6d28d9 55%,#db2777 100%)',
    monogram: '♪',
  },
  {
    id: 'khel-khatam',
    name: 'KHEL KHATAM — MAMUN HOSSEN LIMON',
    tagline: {
      en: 'My Hindi heartbreak song, written, sung and produced by me.',
      bn: 'আমার হিন্দি দুঃখের গান — লেখা, গাওয়া ও প্রডিউস নিজেরই।',
    },
    description: {
      en: 'Released 24 December 2026. As an independent music artist, singer, songwriter, producer and video editor, I handle the writing, vocals, production and video editing myself. The song is on YouTube, SoundCloud, Bandcamp, Genius, Audiomack, ReverbNation, Audius and hearthis.at, with an artist website and an IMDb page.',
      bn: 'মুক্তি ২৪ ডিসেম্বর ২০২৬। স্বাধীন মিউজিক আর্টিস্ট, গায়ক, গীতিকার, প্রডিউসার ও ভিডিও এডিটর হিসেবে লেখা, গাওয়া, প্রডাকশন আর ভিডিও এডিট — সবই নিজে করি। গানটি আছে YouTube, SoundCloud, Bandcamp, Genius, Audiomack, ReverbNation, Audius ও hearthis.at-এ, সঙ্গে artist website ও IMDb পেজ।',
    },
    tech: ['Music', 'Hindi Song', 'Video Editing'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://youtu.be/eaDf2rq-PvY',
    gradient: 'linear-gradient(135deg,#3b0a14 0%,#7f1d2d 55%,#b45309 100%)',
    monogram: '♪',
  },
  {
    id: 'dhaka-world',
    name: 'ঢাকা ওয়ার্ল্ড (Dhaka World)',
    tagline: {
      en: 'A browser game set in Dhaka.',
      bn: 'ঢাকাকে ঘিরে ব্রাউজার গেম।',
    },
    description: {
      en: 'An original browser game inspired by the streets of Dhaka — free to play on an ordinary phone.',
      bn: 'ঢাকার রাস্তা থেকে অনুপ্রাণিত মৌলিক ব্রাউজার গেম — সাধারণ ফোনেই ফ্রি খেলা যায়।',
    },
    tech: ['JavaScript', 'Canvas', 'GitHub Pages'],
    status: { en: 'Live', bn: 'লাইভ' },
    liveUrl: 'https://mamun-q.github.io/dhaka-world/',
    gradient: '#164e63',
    monogram: 'ঢা',
  },
  {
    id: 'limon-open-world',
    name: 'LIMON OPEN WORLD',
    tagline: {
      en: 'An open-world game in development.',
      bn: 'উন্নয়নাধীন ওপেন-ওয়ার্ল্ড গেম।',
    },
    description: {
      en: 'A personal open-world game project built with Godot — in development, made to run on an ordinary Android phone.',
      bn: 'Godot দিয়ে তৈরি ব্যক্তিগত ওপেন-ওয়ার্ল্ড গেম প্রজেক্ট — উন্নয়নাধীন, সাধারণ Android ফোনে চলার জন্য তৈরি।',
    },
    tech: ['Godot', 'GDScript', 'Android'],
    status: { en: 'In Development', bn: 'উন্নয়নাধীন' },
    gradient: '#14532d',
    monogram: 'OW',
  },
];
