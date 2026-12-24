import type { LText, ProfileCard } from './types';

/** Core identity: brand, full name, role, tagline, imagery, intro. */
export const profile = {
  brandName: 'LIMON',
  fullName: 'Md Mamun Hossen Limon',
  role: {
    en: 'Front-End Developer, UI Designer, Singer, Musician, Artist & Producer',
    bn: 'ফ্রন্ট-এন্ড ডেভেলপার, UI ডিজাইনার, গায়ক, মিউজিশিয়ান, আর্টিস্ট ও প্রডিউসার',
  } as LText,
  tagline: {
    en: 'Building Ideas. Exploring Technology. Creating the Future.',
    bn: 'আইডিয়া গড়ি। প্রযুক্তি অন্বেষণ করি। ভবিষ্যৎ তৈরি করি।',
  } as LText,
  banglaLine: 'স্বপ্ন দেখি, বানিয়ে ফেলি।',
  location: { en: 'Jessore, Bangladesh', bn: 'যশোর, বাংলাদেশ' } as LText,
  email: 'md.mamunhossenlimon@gmail.com',
  avatarUrl:
    'https://res.cloudinary.com/e3sdmsgs/image/upload/c_fill,g_face,w_480,h_480,f_auto,q_auto/mv9nh8ccuq9cifxcnm2b.png',
  portraitUrl:
    'https://res.cloudinary.com/e3sdmsgs/image/upload/f_auto,q_auto/v1795376234/mv9nh8ccuq9cifxcnm2b.png',
  siteUrl: 'https://mamun-q.github.io/mamunhossen-profile/',
  intro: {
    en: "I'm Md Mamun Hossen Limon, a Bangladeshi front-end developer, UI designer, singer, musician, artist and producer, and the creator of MeetBook — a complete, mobile-first social platform made in Bangladesh with feed, friends, groups, pages, real-time chat, stories and independent AI companions. I design and build free, beautiful, genuinely usable web products end to end: AddaBook for everyday adda, পড়াশোনা (Porashona) with free chapter-wise model tests for SSC and HSC students, LIMON Labs, the Hisab calculator, Fuchka Mama and Limonhub. I work mobile-first for the phones people actually carry, in Bangla and English, and I believe powerful technology should be free and within everyone's reach.",
    bn: 'আমি মোঃ মামুন হোসেন লিমন — বাংলাদেশি ফ্রন্ট-এন্ড ডেভেলপার, UI ডিজাইনার, গায়ক, মিউজিশিয়ান, আর্টিস্ট ও প্রডিউসার, আর MeetBook-এর নির্মাতা। MeetBook বাংলাদেশে তৈরি একটি পূর্ণাঙ্গ, মোবাইল-প্রথম সোশ্যাল প্ল্যাটফর্ম — ফিড, বন্ধু, গ্রুপ, পেজ, রিয়েল-টাইম চ্যাট, স্টোরি আর স্বাধীন AI সঙ্গীসহ। আমি শুরু থেকে শেষ পর্যন্ত ফ্রি, সুন্দর আর সত্যিকারের ব্যবহারযোগ্য ওয়েব পণ্য ডিজাইন ও তৈরি করি: প্রতিদিনের আড্ডার জন্য আড্ডাBook, SSC ও HSC শিক্ষার্থীদের জন্য অধ্যায়ভিত্তিক ফ্রি মডেল টেস্টের পড়াশোনা, LIMON Labs, হিসাব ক্যালকুলেটর, ফুচকা মামা আর Limonhub। মানুষের হাতের ফোনের কথা ভেবে মোবাইল-প্রথম ডিজাইন করি, বাংলা ও ইংরেজি দুই ভাষাতেই, আর বিশ্বাস করি শক্তিশালী প্রযুক্তি সবার জন্য ফ্রি হওয়া উচিত।',
  } as LText,
};

/** Personal-profile cards shown in the About section. */
export const profileCards: ProfileCard[] = [
  {
    id: 'about',
    icon: 'user',
    title: { en: 'About Me', bn: 'আমার সম্পর্কে' },
    body: {
      en: "I'm Limon — Md Mamun Hossen Limon — a Bangladeshi front-end developer, UI designer, singer, musician, artist and producer, and the creator of MeetBook. His Hindi heartbreak song KHEL KHATAM, written, sung and produced by him, is on YouTube, SoundCloud, Bandcamp and Genius. I imagine, design and build complete digital products, from the first spark of an idea to the live product people use every day: social platforms, free education tools, calculators and games, all mobile-first and free for everyone.",
      bn: 'আমি লিমন — মোঃ মামুন হোসেন লিমন — বাংলাদেশি ফ্রন্ট-এন্ড ডেভেলপার, UI ডিজাইনার, গায়ক, মিউজিশিয়ান, আর্টিস্ট ও প্রডিউসার, আর MeetBook-এর নির্মাতা। আইডিয়ার প্রথম ঝলক থেকে মানুষের প্রতিদিন ব্যবহার করা লাইভ পণ্য পর্যন্ত পুরো যাত্রাটাই আমি নিজে কল্পনা করি, ডিজাইন করি, বানাই: সোশ্যাল প্ল্যাটফর্ম, ফ্রি শিক্ষার টুল, ক্যালকুলেটর আর গেম — সবই মোবাইল-প্রথম, সবার জন্য ফ্রি।',
    },
  },
  {
    id: 'background',
    icon: 'journey',
    title: { en: 'My Background', bn: 'আমার পটভূমি' },
    body: {
      en: 'My path is self-driven: I learned by building. Instead of waiting for permission or a big team, I started creating real products — and MeetBook, my social platform, is the biggest one so far.',
      bn: 'আমার পথটা নিজের তৈরি: বানাতে বানাতেই শিখেছি। অনুমতি বা বড় দলের অপেক্ষা না করে আমি আসল পণ্য বানানো শুরু করি — আর MeetBook, আমার সোশ্যাল প্ল্যাটফর্ম, এখন পর্যন্ত সবচেয়ে বড়টা।',
    },
  },
  {
    id: 'interests',
    icon: 'heart',
    title: { en: 'My Interests', bn: 'আমার আগ্রহ' },
    body: {
      en: 'Technology, artificial intelligence, product design and the craft of building things that feel alive. I love exploring how software can make everyday life simpler and more joyful.',
      bn: 'প্রযুক্তি, কৃত্রিম বুদ্ধিমত্তা, প্রোডাক্ট ডিজাইন আর জীবন্ত অনুভূতির জিনিস বানানোর কারিগরি। সফটওয়্যার কীভাবে প্রতিদিনের জীবনকে সহজ আর আনন্দময় করতে পারে — তা খুঁজে দেখতে আমার ভালো লাগে।',
    },
  },
  {
    id: 'goals',
    icon: 'target',
    title: { en: 'My Goals', bn: 'আমার লক্ষ্য' },
    body: {
      en: 'To grow MeetBook into a platform people across Bangladesh — and beyond — call home, and to keep releasing useful, free tools that solve real problems for real people.',
      bn: 'MeetBook-কে এমন এক প্ল্যাটফর্মে পরিণত করা যাকে বাংলাদেশের — এবং তার বাইরের — মানুষ নিজের ঠিকানা মনে করে। পাশাপাশি আসল সমস্যার সমাধান করে এমন দরকারি, ফ্রি টুল বানিয়ে যাওয়া।',
    },
  },
  {
    id: 'vision',
    icon: 'eye',
    title: { en: 'My Vision', bn: 'আমার দৃষ্টিভঙ্গি' },
    body: {
      en: "A digital world where powerful technology is free, beautiful and within everyone's reach — built not only by big companies, but by independent creators everywhere.",
      bn: 'এমন এক ডিজিটাল জগৎ যেখানে শক্তিশালী প্রযুক্তি হবে ফ্রি, সুন্দর আর সবার নাগালে — যা শুধু বড় কোম্পানি নয়, সর্বত্রের স্বাধীন নির্মাতারাও গড়ে তুলবে।',
    },
  },
  {
    id: 'journey',
    icon: 'spark',
    title: { en: 'My Personal Journey', bn: 'আমার যাত্রা' },
    body: {
      en: 'From curiosity to creation: every project I ship teaches me something new. MeetBook began as an idea; today it is a living platform with real-time chat, groups, pages, stories and AI companions.',
      bn: 'কৌতূহল থেকে সৃষ্টির পথে: প্রতিটি প্রজেক্ট আমাকে নতুন কিছু শেখায়। MeetBook শুরু হয়েছিল একটা আইডিয়া হিসেবে; আজ তা রিয়েল-টাইম চ্যাট, গ্রুপ, পেজ, স্টোরি আর AI সঙ্গীসহ এক জীবন্ত প্ল্যাটফর্ম।',
    },
  },
];
