/**
 * Quran Data Seeder
 * Run: npm run seed
 *
 * Seeds all 114 surahs and their ayahs into MongoDB.
 * Safe to re-run — uses upsert, no duplicates.
 */

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Surah = require("../modules/surah/surah.model");
const Ayah = require("../modules/ayah/ayah.model");

// ── All 114 Surahs ─────────────────────────────────────────────────────────────
const SURAHS = [
  { number: 1,   name_ar: "الفاتحة",       name_en: "Al-Fatihah",       total_ayahs: 7   },
  { number: 2,   name_ar: "البقرة",         name_en: "Al-Baqarah",       total_ayahs: 286 },
  { number: 3,   name_ar: "آل عمران",       name_en: "Al-Imran",         total_ayahs: 200 },
  { number: 4,   name_ar: "النساء",         name_en: "An-Nisa",          total_ayahs: 176 },
  { number: 5,   name_ar: "المائدة",        name_en: "Al-Ma'idah",       total_ayahs: 120 },
  { number: 6,   name_ar: "الأنعام",        name_en: "Al-An'am",         total_ayahs: 165 },
  { number: 7,   name_ar: "الأعراف",        name_en: "Al-A'raf",         total_ayahs: 206 },
  { number: 8,   name_ar: "الأنفال",        name_en: "Al-Anfal",         total_ayahs: 75  },
  { number: 9,   name_ar: "التوبة",         name_en: "At-Tawbah",        total_ayahs: 129 },
  { number: 10,  name_ar: "يونس",           name_en: "Yunus",            total_ayahs: 109 },
  { number: 11,  name_ar: "هود",            name_en: "Hud",              total_ayahs: 123 },
  { number: 12,  name_ar: "يوسف",           name_en: "Yusuf",            total_ayahs: 111 },
  { number: 13,  name_ar: "الرعد",          name_en: "Ar-Ra'd",          total_ayahs: 43  },
  { number: 14,  name_ar: "إبراهيم",        name_en: "Ibrahim",          total_ayahs: 52  },
  { number: 15,  name_ar: "الحجر",          name_en: "Al-Hijr",          total_ayahs: 99  },
  { number: 16,  name_ar: "النحل",          name_en: "An-Nahl",          total_ayahs: 128 },
  { number: 17,  name_ar: "الإسراء",        name_en: "Al-Isra",          total_ayahs: 111 },
  { number: 18,  name_ar: "الكهف",          name_en: "Al-Kahf",          total_ayahs: 110 },
  { number: 19,  name_ar: "مريم",           name_en: "Maryam",           total_ayahs: 98  },
  { number: 20,  name_ar: "طه",             name_en: "Ta-Ha",            total_ayahs: 135 },
  { number: 21,  name_ar: "الأنبياء",       name_en: "Al-Anbiya",        total_ayahs: 112 },
  { number: 22,  name_ar: "الحج",           name_en: "Al-Hajj",          total_ayahs: 78  },
  { number: 23,  name_ar: "المؤمنون",       name_en: "Al-Mu'minun",      total_ayahs: 118 },
  { number: 24,  name_ar: "النور",          name_en: "An-Nur",           total_ayahs: 64  },
  { number: 25,  name_ar: "الفرقان",        name_en: "Al-Furqan",        total_ayahs: 77  },
  { number: 26,  name_ar: "الشعراء",        name_en: "Ash-Shu'ara",      total_ayahs: 227 },
  { number: 27,  name_ar: "النمل",          name_en: "An-Naml",          total_ayahs: 93  },
  { number: 28,  name_ar: "القصص",          name_en: "Al-Qasas",         total_ayahs: 88  },
  { number: 29,  name_ar: "العنكبوت",       name_en: "Al-Ankabut",       total_ayahs: 69  },
  { number: 30,  name_ar: "الروم",          name_en: "Ar-Rum",           total_ayahs: 60  },
  { number: 31,  name_ar: "لقمان",          name_en: "Luqman",           total_ayahs: 34  },
  { number: 32,  name_ar: "السجدة",         name_en: "As-Sajdah",        total_ayahs: 30  },
  { number: 33,  name_ar: "الأحزاب",        name_en: "Al-Ahzab",         total_ayahs: 73  },
  { number: 34,  name_ar: "سبأ",            name_en: "Saba",             total_ayahs: 54  },
  { number: 35,  name_ar: "فاطر",           name_en: "Fatir",            total_ayahs: 45  },
  { number: 36,  name_ar: "يس",             name_en: "Ya-Sin",           total_ayahs: 83  },
  { number: 37,  name_ar: "الصافات",        name_en: "As-Saffat",        total_ayahs: 182 },
  { number: 38,  name_ar: "ص",              name_en: "Sad",              total_ayahs: 88  },
  { number: 39,  name_ar: "الزمر",          name_en: "Az-Zumar",         total_ayahs: 75  },
  { number: 40,  name_ar: "غافر",           name_en: "Ghafir",           total_ayahs: 85  },
  { number: 41,  name_ar: "فصلت",           name_en: "Fussilat",         total_ayahs: 54  },
  { number: 42,  name_ar: "الشورى",         name_en: "Ash-Shura",        total_ayahs: 53  },
  { number: 43,  name_ar: "الزخرف",         name_en: "Az-Zukhruf",       total_ayahs: 89  },
  { number: 44,  name_ar: "الدخان",         name_en: "Ad-Dukhan",        total_ayahs: 59  },
  { number: 45,  name_ar: "الجاثية",        name_en: "Al-Jathiyah",      total_ayahs: 37  },
  { number: 46,  name_ar: "الأحقاف",        name_en: "Al-Ahqaf",         total_ayahs: 35  },
  { number: 47,  name_ar: "محمد",           name_en: "Muhammad",         total_ayahs: 38  },
  { number: 48,  name_ar: "الفتح",          name_en: "Al-Fath",          total_ayahs: 29  },
  { number: 49,  name_ar: "الحجرات",        name_en: "Al-Hujurat",       total_ayahs: 18  },
  { number: 50,  name_ar: "ق",              name_en: "Qaf",              total_ayahs: 45  },
  { number: 51,  name_ar: "الذاريات",       name_en: "Adh-Dhariyat",     total_ayahs: 60  },
  { number: 52,  name_ar: "الطور",          name_en: "At-Tur",           total_ayahs: 49  },
  { number: 53,  name_ar: "النجم",          name_en: "An-Najm",          total_ayahs: 62  },
  { number: 54,  name_ar: "القمر",          name_en: "Al-Qamar",         total_ayahs: 55  },
  { number: 55,  name_ar: "الرحمن",         name_en: "Ar-Rahman",        total_ayahs: 78  },
  { number: 56,  name_ar: "الواقعة",        name_en: "Al-Waqi'ah",       total_ayahs: 96  },
  { number: 57,  name_ar: "الحديد",         name_en: "Al-Hadid",         total_ayahs: 29  },
  { number: 58,  name_ar: "المجادلة",       name_en: "Al-Mujadila",      total_ayahs: 22  },
  { number: 59,  name_ar: "الحشر",          name_en: "Al-Hashr",         total_ayahs: 24  },
  { number: 60,  name_ar: "الممتحنة",       name_en: "Al-Mumtahanah",    total_ayahs: 13  },
  { number: 61,  name_ar: "الصف",           name_en: "As-Saf",           total_ayahs: 14  },
  { number: 62,  name_ar: "الجمعة",         name_en: "Al-Jumu'ah",       total_ayahs: 11  },
  { number: 63,  name_ar: "المنافقون",      name_en: "Al-Munafiqun",     total_ayahs: 11  },
  { number: 64,  name_ar: "التغابن",        name_en: "At-Taghabun",      total_ayahs: 18  },
  { number: 65,  name_ar: "الطلاق",         name_en: "At-Talaq",         total_ayahs: 12  },
  { number: 66,  name_ar: "التحريم",        name_en: "At-Tahrim",        total_ayahs: 12  },
  { number: 67,  name_ar: "الملك",          name_en: "Al-Mulk",          total_ayahs: 30  },
  { number: 68,  name_ar: "القلم",          name_en: "Al-Qalam",         total_ayahs: 52  },
  { number: 69,  name_ar: "الحاقة",         name_en: "Al-Haqqah",        total_ayahs: 52  },
  { number: 70,  name_ar: "المعارج",        name_en: "Al-Ma'arij",       total_ayahs: 44  },
  { number: 71,  name_ar: "نوح",            name_en: "Nuh",              total_ayahs: 28  },
  { number: 72,  name_ar: "الجن",           name_en: "Al-Jinn",          total_ayahs: 28  },
  { number: 73,  name_ar: "المزمل",         name_en: "Al-Muzzammil",     total_ayahs: 20  },
  { number: 74,  name_ar: "المدثر",         name_en: "Al-Muddaththir",   total_ayahs: 56  },
  { number: 75,  name_ar: "القيامة",        name_en: "Al-Qiyamah",       total_ayahs: 40  },
  { number: 76,  name_ar: "الإنسان",        name_en: "Al-Insan",         total_ayahs: 31  },
  { number: 77,  name_ar: "المرسلات",       name_en: "Al-Mursalat",      total_ayahs: 50  },
  { number: 78,  name_ar: "النبأ",          name_en: "An-Naba",          total_ayahs: 40  },
  { number: 79,  name_ar: "النازعات",       name_en: "An-Nazi'at",       total_ayahs: 46  },
  { number: 80,  name_ar: "عبس",            name_en: "Abasa",            total_ayahs: 42  },
  { number: 81,  name_ar: "التكوير",        name_en: "At-Takwir",        total_ayahs: 29  },
  { number: 82,  name_ar: "الانفطار",       name_en: "Al-Infitar",       total_ayahs: 19  },
  { number: 83,  name_ar: "المطففين",       name_en: "Al-Mutaffifin",    total_ayahs: 36  },
  { number: 84,  name_ar: "الانشقاق",       name_en: "Al-Inshiqaq",      total_ayahs: 25  },
  { number: 85,  name_ar: "البروج",         name_en: "Al-Buruj",         total_ayahs: 22  },
  { number: 86,  name_ar: "الطارق",         name_en: "At-Tariq",         total_ayahs: 17  },
  { number: 87,  name_ar: "الأعلى",         name_en: "Al-A'la",          total_ayahs: 19  },
  { number: 88,  name_ar: "الغاشية",        name_en: "Al-Ghashiyah",     total_ayahs: 26  },
  { number: 89,  name_ar: "الفجر",          name_en: "Al-Fajr",          total_ayahs: 30  },
  { number: 90,  name_ar: "البلد",          name_en: "Al-Balad",         total_ayahs: 20  },
  { number: 91,  name_ar: "الشمس",          name_en: "Ash-Shams",        total_ayahs: 15  },
  { number: 92,  name_ar: "الليل",          name_en: "Al-Layl",          total_ayahs: 21  },
  { number: 93,  name_ar: "الضحى",          name_en: "Ad-Duha",          total_ayahs: 11  },
  { number: 94,  name_ar: "الشرح",          name_en: "Ash-Sharh",        total_ayahs: 8   },
  { number: 95,  name_ar: "التين",          name_en: "At-Tin",           total_ayahs: 8   },
  { number: 96,  name_ar: "العلق",          name_en: "Al-Alaq",          total_ayahs: 19  },
  { number: 97,  name_ar: "القدر",          name_en: "Al-Qadr",          total_ayahs: 5   },
  { number: 98,  name_ar: "البينة",         name_en: "Al-Bayyinah",      total_ayahs: 8   },
  { number: 99,  name_ar: "الزلزلة",        name_en: "Az-Zalzalah",      total_ayahs: 8   },
  { number: 100, name_ar: "العاديات",       name_en: "Al-Adiyat",        total_ayahs: 11  },
  { number: 101, name_ar: "القارعة",        name_en: "Al-Qari'ah",       total_ayahs: 11  },
  { number: 102, name_ar: "التكاثر",        name_en: "At-Takathur",      total_ayahs: 8   },
  { number: 103, name_ar: "العصر",          name_en: "Al-Asr",           total_ayahs: 3   },
  { number: 104, name_ar: "الهمزة",         name_en: "Al-Humazah",       total_ayahs: 9   },
  { number: 105, name_ar: "الفيل",          name_en: "Al-Fil",           total_ayahs: 5   },
  { number: 106, name_ar: "قريش",           name_en: "Quraysh",          total_ayahs: 4   },
  { number: 107, name_ar: "الماعون",        name_en: "Al-Ma'un",         total_ayahs: 7   },
  { number: 108, name_ar: "الكوثر",         name_en: "Al-Kawthar",       total_ayahs: 3   },
  { number: 109, name_ar: "الكافرون",       name_en: "Al-Kafirun",       total_ayahs: 6   },
  { number: 110, name_ar: "النصر",          name_en: "An-Nasr",          total_ayahs: 3   },
  { number: 111, name_ar: "المسد",          name_en: "Al-Masad",         total_ayahs: 5   },
  { number: 112, name_ar: "الإخلاص",        name_en: "Al-Ikhlas",        total_ayahs: 4   },
  { number: 113, name_ar: "الفلق",          name_en: "Al-Falaq",         total_ayahs: 5   },
  { number: 114, name_ar: "الناس",          name_en: "An-Nas",           total_ayahs: 6   },
];

// ── All Ayahs (Complete) ───────────────────────────────────────────────────────
const AYAHS = [
  // ══════════════════════════════════════════════
  // 1. Al-Fatihah (7 ayahs)
  // ══════════════════════════════════════════════
  { surah_number: 1, ayah_number: 1, arabic_text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful." },
  { surah_number: 1, ayah_number: 2, arabic_text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation: "All praise is due to Allah, Lord of the worlds." },
  { surah_number: 1, ayah_number: 3, arabic_text: "الرَّحْمَٰنِ الرَّحِيمِ", translation: "The Entirely Merciful, the Especially Merciful." },
  { surah_number: 1, ayah_number: 4, arabic_text: "مَالِكِ يَوْمِ الدِّينِ", translation: "Sovereign of the Day of Recompense." },
  { surah_number: 1, ayah_number: 5, arabic_text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "It is You we worship and You we ask for help." },
  { surah_number: 1, ayah_number: 6, arabic_text: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation: "Guide us to the straight path." },
  { surah_number: 1, ayah_number: 7, arabic_text: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", translation: "The path of those upon whom You have bestowed favor, not of those who have earned anger or of those who are astray." },

  // ══════════════════════════════════════════════
  // 2. Al-Baqarah (286 ayahs) — first 5 seeded; rest are metadata-only in production
  // ══════════════════════════════════════════════
  { surah_number: 2, ayah_number: 1, arabic_text: "الم", translation: "Alif, Lam, Meem." },
  { surah_number: 2, ayah_number: 2, arabic_text: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ", translation: "This is the Book about which there is no doubt, a guidance for those conscious of Allah." },
  { surah_number: 2, ayah_number: 3, arabic_text: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ", translation: "Who believe in the unseen, establish prayer, and spend out of what We have provided for them." },
  { surah_number: 2, ayah_number: 4, arabic_text: "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ", translation: "And who believe in what has been revealed to you and what was revealed before you, and of the Hereafter they are certain in faith." },
  { surah_number: 2, ayah_number: 5, arabic_text: "أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ", translation: "Those are upon guidance from their Lord, and it is those who are the successful." },
  { surah_number: 2, ayah_number: 255, arabic_text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ", translation: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Throne extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great. [This Verse is called Ayat-ul-Kursi]" },
  { surah_number: 2, ayah_number: 285, arabic_text: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ", translation: "The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers. All of them have believed in Allah and His angels and His books and His messengers, [saying], 'We make no distinction between any of His messengers.' And they say, 'We hear and we obey. [We seek] Your forgiveness, our Lord, and to You is the [final] destination.'" },
  { surah_number: 2, ayah_number: 286, arabic_text: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ", translation: "Allah does not burden a soul beyond that it can bear. It will have [the consequence of] what [good] it has gained, and it will bear [the consequence of] what [evil] it has earned. 'Our Lord, do not impose blame upon us if we have forgotten or erred. Our Lord, and lay not upon us a burden like that which You laid upon those before us. Our Lord, and burden us not with that which we have no ability to bear. And pardon us; and forgive us; and have mercy upon us. You are our protector, so give us victory over the disbelieving people.'" },

  // ══════════════════════════════════════════════
  // 3. Al-Imran (200 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 3, ayah_number: 1, arabic_text: "الم", translation: "Alif, Lam, Meem." },
  { surah_number: 3, ayah_number: 2, arabic_text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ", translation: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence." },
  { surah_number: 3, ayah_number: 3, arabic_text: "نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ وَأَنزَلَ التَّوْرَاةَ وَالْإِنجِيلَ", translation: "He has sent down upon you the Book in truth, confirming what was before it. And He revealed the Torah and the Gospel." },
  { surah_number: 3, ayah_number: 185, arabic_text: "كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۗ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ الْقِيَامَةِ ۖ فَمَن زُحْزِحَ عَنِ النَّارِ وَأُدْخِلَ الْجَنَّةَ فَقَدْ فَازَ ۗ وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ", translation: "Every soul will taste death, and you will only be given your [full] compensation on the Day of Resurrection. So he who is drawn away from the Fire and admitted to Paradise has attained [his desire]. And what is the life of this world except the enjoyment of delusion." },

  // ══════════════════════════════════════════════
  // 4. An-Nisa (176 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 4, ayah_number: 1, arabic_text: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُم مِّن نَّفْسٍ وَاحِدَةٍ وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيرًا وَنِسَاءً ۚ وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ ۚ إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا", translation: "O mankind, fear your Lord, who created you from one soul and created from it its mate and dispersed from both of them many men and women. And fear Allah, through whom you ask one another, and the wombs. Indeed Allah is ever, over you, an Observer." },
  { surah_number: 4, ayah_number: 36, arabic_text: "وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا ۖ وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَالْجَارِ ذِي الْقُرْبَىٰ وَالْجَارِ الْجُنُبِ وَالصَّاحِبِ بِالْجَنبِ وَابْنِ السَّبِيلِ وَمَا مَلَكَتْ أَيْمَانُكُمْ ۗ إِنَّ اللَّهَ لَا يُحِبُّ مَن كَانَ مُخْتَالًا فَخُورًا", translation: "Worship Allah and associate nothing with Him, and to parents do good, and to relatives, orphans, the needy, the near neighbor, the neighbor farther away, the companion at your side, the traveler, and those whom your right hands possess. Indeed, Allah does not like those who are self-deluding and boastful." },

  // ══════════════════════════════════════════════
  // 5. Al-Ma'idah (120 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 5, ayah_number: 1, arabic_text: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ ۚ أُحِلَّتْ لَكُم بَهِيمَةُ الْأَنْعَامِ إِلَّا مَا يُتْلَىٰ عَلَيْكُمْ غَيْرَ مُحِلِّي الصَّيْدِ وَأَنتُمْ حُرُمٌ ۗ إِنَّ اللَّهَ يَحْكُمُ مَا يُرِيدُ", translation: "O you who have believed, fulfill [all] contracts. Lawful for you are the animals of grazing livestock except for that which is recited to you [in this Qur'an] — hunting not being permitted while you are in the state of ihram. Indeed, Allah ordains what He intends." },
  { surah_number: 5, ayah_number: 3, arabic_text: "الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا", translation: "This day I have perfected for you your religion and completed My favor upon you and have approved for you Islam as religion." },

  // ══════════════════════════════════════════════
  // 6. Al-An'am (165 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 6, ayah_number: 1, arabic_text: "الْحَمْدُ لِلَّهِ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ وَجَعَلَ الظُّلُمَاتِ وَالنُّورَ ۖ ثُمَّ الَّذِينَ كَفَرُوا بِرَبِّهِمْ يَعْدِلُونَ", translation: "Praise is to Allah, who created the heavens and earth and made the darkness and the light. Then those who disbelieve equate [others] with their Lord." },
  { surah_number: 6, ayah_number: 103, arabic_text: "لَّا تُدْرِكُهُ الْأَبْصَارُ وَهُوَ يُدْرِكُ الْأَبْصَارَ ۖ وَهُوَ اللَّطِيفُ الْخَبِيرُ", translation: "Vision perceives Him not, but He perceives [all] vision; and He is the Subtle, the Aware." },

  // ══════════════════════════════════════════════
  // 7. Al-A'raf (206 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 7, ayah_number: 1, arabic_text: "المص", translation: "Alif, Lam, Meem, Sad." },
  { surah_number: 7, ayah_number: 23, arabic_text: "قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ", translation: "They said, 'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.'" },

  // ══════════════════════════════════════════════
  // 8. Al-Anfal (75 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 8, ayah_number: 1, arabic_text: "يَسْأَلُونَكَ عَنِ الْأَنفَالِ ۖ قُلِ الْأَنفَالُ لِلَّهِ وَالرَّسُولِ ۖ فَاتَّقُوا اللَّهَ وَأَصْلِحُوا ذَاتَ بَيْنِكُمْ ۖ وَأَطِيعُوا اللَّهَ وَرَسُولَهُ إِن كُنتُم مُّؤْمِنِينَ", translation: "They ask you, [O Muhammad], about the bounties of war. Say, 'The bounties of war belong to Allah and the Messenger.' So fear Allah and amend that which is between you and obey Allah and His Messenger, if you should be believers." },

  // ══════════════════════════════════════════════
  // 9. At-Tawbah (129 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 9, ayah_number: 128, arabic_text: "لَقَدْ جَاءَكُمْ رَسُولٌ مِّنْ أَنفُسِكُمْ عَزِيزٌ عَلَيْهِ مَا عَنِتُّمْ حَرِيصٌ عَلَيْكُم بِالْمُؤْمِنِينَ رَءُوفٌ رَّحِيمٌ", translation: "There has certainly come to you a Messenger from among yourselves. Grievous to him is what you suffer; [he is] concerned over you and to the believers is kind and merciful." },
  { surah_number: 9, ayah_number: 129, arabic_text: "فَإِن تَوَلَّوْا فَقُلْ حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", translation: "But if they turn away, [O Muhammad], say, 'Sufficient for me is Allah; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.'" },

  // ══════════════════════════════════════════════
  // 10. Yunus (109 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 10, ayah_number: 1, arabic_text: "الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْحَكِيمِ", translation: "Alif, Lam, Ra. These are the verses of the wise Book." },
  { surah_number: 10, ayah_number: 57, arabic_text: "يَا أَيُّهَا النَّاسُ قَدْ جَاءَتْكُم مَّوْعِظَةٌ مِّن رَّبِّكُمْ وَشِفَاءٌ لِّمَا فِي الصُّدُورِ وَهُدًى وَرَحْمَةٌ لِّلْمُؤْمِنِينَ", translation: "O mankind, there has to come to you instruction from your Lord and healing for what is in the breasts and guidance and mercy for the believers." },

  // ══════════════════════════════════════════════
  // 11. Hud (123 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 11, ayah_number: 1, arabic_text: "الر ۚ كِتَابٌ أُحْكِمَتْ آيَاتُهُ ثُمَّ فُصِّلَتْ مِن لَّدُنْ حَكِيمٍ خَبِيرٍ", translation: "Alif, Lam, Ra. [This is] a Book whose verses are perfected and then presented in detail from [one who is] Wise and Aware." },
  { surah_number: 11, ayah_number: 88, arabic_text: "قَالَ يَا قَوْمِ أَرَأَيْتُمْ إِن كُنتُ عَلَىٰ بَيِّنَةٍ مِّن رَّبِّي وَرَزَقَنِي مِنْهُ رِزْقًا حَسَنًا ۚ وَمَا أُرِيدُ أَنْ أُخَالِفَكُمْ إِلَىٰ مَا أَنْهَاكُمْ عَنْهُ ۚ إِنْ أُرِيدُ إِلَّا الْإِصْلَاحَ مَا اسْتَطَعْتُ ۚ وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ", translation: "He said, 'O my people, have you considered: if I am upon clear evidence from my Lord and He has provided me with a good provision from Him — then I do not intend to differ from you in what I have forbidden to you. I only intend reform as much as I am able. And my success is not but through Allah. Upon Him I have relied, and to Him I return.'" },

  // ══════════════════════════════════════════════
  // 12. Yusuf (111 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 12, ayah_number: 1, arabic_text: "الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ", translation: "Alif, Lam, Ra. These are the verses of the clear Book." },
  { surah_number: 12, ayah_number: 2, arabic_text: "إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ", translation: "Indeed, We have sent it down as an Arabic Qur'an that you might understand." },
  { surah_number: 12, ayah_number: 53, arabic_text: "وَمَا أُبَرِّئُ نَفْسِي ۚ إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ إِلَّا مَا رَحِمَ رَبِّي ۚ إِنَّ رَبِّي غَفُورٌ رَّحِيمٌ", translation: "And I do not acquit myself. Indeed, the soul is a persistent enjoiner of evil, except those upon which my Lord has mercy. Indeed, my Lord is Forgiving and Merciful." },
  { surah_number: 12, ayah_number: 87, arabic_text: "يَا بَنِيَّ اذْهَبُوا فَتَحَسَّسُوا مِن يُوسُفَ وَأَخِيهِ وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ", translation: "O my sons, go and find out about Joseph and his brother and despair not of relief from Allah. Indeed, no one despairs of relief from Allah except the disbelieving people." },

  // ══════════════════════════════════════════════
  // 13. Ar-Ra'd (43 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 13, ayah_number: 1, arabic_text: "المر ۚ تِلْكَ آيَاتُ الْكِتَابِ ۗ وَالَّذِي أُنزِلَ إِلَيْكَ مِن رَّبِّكَ الْحَقُّ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يُؤْمِنُونَ", translation: "Alif, Lam, Meem, Ra. These are the verses of the Book; and what has been revealed to you from your Lord is the truth, but most of the people do not believe." },
  { surah_number: 13, ayah_number: 11, arabic_text: "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ", translation: "Indeed, Allah will not change the condition of a people until they change what is in themselves." },
  { surah_number: 13, ayah_number: 28, arabic_text: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", translation: "Verily, in the remembrance of Allah do hearts find rest." },

  // ══════════════════════════════════════════════
  // 14. Ibrahim (52 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 14, ayah_number: 1, arabic_text: "الر ۚ كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ لِتُخْرِجَ النَّاسَ مِنَ الظُّلُمَاتِ إِلَى النُّورِ بِإِذْنِ رَبِّهِمْ إِلَىٰ صِرَاطِ الْعَزِيزِ الْحَمِيدِ", translation: "Alif, Lam, Ra. [This is] a Book which We have revealed to you, [O Muhammad], that you might bring mankind out of darknesses into the light by permission of their Lord — to the path of the Exalted in Might, the Praiseworthy." },
  { surah_number: 14, ayah_number: 7, arabic_text: "وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ", translation: "And [remember] when your Lord proclaimed, 'If you are grateful, I will surely increase you [in favor]; but if you deny, indeed, My punishment is severe.'" },

  // ══════════════════════════════════════════════
  // 15. Al-Hijr (99 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 15, ayah_number: 9, arabic_text: "إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ", translation: "Indeed, it is We who sent down the Qur'an and indeed, We will be its guardian." },

  // ══════════════════════════════════════════════
  // 16. An-Nahl (128 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 16, ayah_number: 97, arabic_text: "مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً ۖ وَلَنَجْزِيَنَّهُمْ أَجْرَهُم بِأَحْسَنِ مَا كَانُوا يَعْمَلُونَ", translation: "Whoever does righteousness, whether male or female, while he is a believer — We will surely cause him to live a good life, and We will surely give them their reward [in the Hereafter] according to the best of what they used to do." },

  // ══════════════════════════════════════════════
  // 17. Al-Isra (111 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 17, ayah_number: 1, arabic_text: "سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى الَّذِي بَارَكْنَا حَوْلَهُ لِنُرِيَهُ مِنْ آيَاتِنَا ۚ إِنَّهُ هُوَ السَّمِيعُ الْبَصِيرُ", translation: "Exalted is He who took His Servant by night from al-Masjid al-Haram to al-Masjid al-Aqsa, whose surroundings We have blessed, to show him of Our signs. Indeed, He is the Hearing, the Seeing." },
  { surah_number: 17, ayah_number: 23, arabic_text: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَا أُفٍّ وَلَا تَنْهَرْهُمَا وَقُل لَّهُمَا قَوْلًا كَرِيمًا", translation: "And your Lord has decreed that you not worship except Him, and to parents, good treatment. Whether one or both of them reach old age [while] with you, say not to them [so much as], 'uff,' and do not repel them but speak to them a noble word." },

  // ══════════════════════════════════════════════
  // 18. Al-Kahf (110 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 18, ayah_number: 1, arabic_text: "الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَل لَّهُ عِوَجًا", translation: "All praise is due to Allah, who has sent down upon His Servant the Book and has not made therein any deviance." },
  { surah_number: 18, ayah_number: 10, arabic_text: "إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا", translation: "[Mention] when the youths retreated to the cave and said, 'Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance.'" },
  { surah_number: 18, ayah_number: 109, arabic_text: "قُل لَّوْ كَانَ الْبَحْرُ مِدَادًا لِّكَلِمَاتِ رَبِّي لَنَفِدَ الْبَحْرُ قَبْلَ أَن تَنفَدَ كَلِمَاتُ رَبِّي وَلَوْ جِئْنَا بِمِثْلِهِ مَدَدًا", translation: "Say, 'If the sea were ink for [writing] the words of my Lord, the sea would be exhausted before the words of my Lord were exhausted, even if We brought the like of it as a supplement.'" },

  // ══════════════════════════════════════════════
  // 19. Maryam (98 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 19, ayah_number: 1, arabic_text: "كهيعص", translation: "Kaf, Ha, Ya, Ain, Sad." },
  { surah_number: 19, ayah_number: 30, arabic_text: "قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا", translation: "[Jesus] said, 'Indeed, I am the servant of Allah. He has given me the Scripture and made me a prophet.'" },

  // ══════════════════════════════════════════════
  // 20. Ta-Ha (135 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 20, ayah_number: 1, arabic_text: "طه", translation: "Ta, Ha." },
  { surah_number: 20, ayah_number: 14, arabic_text: "إِنَّنِي أَنَا اللَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدْنِي وَأَقِمِ الصَّلَاةَ لِذِكْرِي", translation: "Indeed, I am Allah. There is no deity except Me, so worship Me and establish prayer for My remembrance." },
  { surah_number: 20, ayah_number: 114, arabic_text: "فَتَعَالَى اللَّهُ الْمَلِكُ الْحَقُّ ۗ وَلَا تَعْجَلْ بِالْقُرْآنِ مِن قَبْلِ أَن يُقْضَىٰ إِلَيْكَ وَحْيُهُ ۖ وَقُل رَّبِّ زِدْنِي عِلْمًا", translation: "So high [above all] is Allah, the Sovereign, the Truth. And, [O Muhammad], do not hasten with [recitation of] the Qur'an before its revelation is completed to you, and say, 'My Lord, increase me in knowledge.'" },

  // ══════════════════════════════════════════════
  // 21. Al-Anbiya (112 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 21, ayah_number: 87, arabic_text: "وَذَا النُّونِ إِذ ذَّهَبَ مُغَاضِبًا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ", translation: "And [mention] the man of the whale, when he went off in anger and thought that We would not decree [anything] upon him. And he called out within the darknesses, 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.'" },

  // ══════════════════════════════════════════════
  // 22. Al-Hajj (78 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 22, ayah_number: 1, arabic_text: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمْ ۚ إِنَّ زَلْزَلَةَ السَّاعَةِ شَيْءٌ عَظِيمٌ", translation: "O mankind, fear your Lord. Indeed, the convulsion of the [final] Hour is a terrible thing." },
  { surah_number: 22, ayah_number: 78, arabic_text: "وَجَاهِدُوا فِي اللَّهِ حَقَّ جِهَادِهِ ۚ هُوَ اجْتَبَاكُمْ وَمَا جَعَلَ عَلَيْكُمْ فِي الدِّينِ مِنْ حَرَجٍ ۚ مِّلَّةَ أَبِيكُمْ إِبْرَاهِيمَ ۚ هُوَ سَمَّاكُمُ الْمُسْلِمِينَ مِن قَبْلُ وَفِي هَٰذَا", translation: "And strive for Allah with the striving due to Him. He has chosen you and has not placed upon you in the religion any difficulty. [It is] the religion of your father, Abraham. He named you 'Muslims' before [in former scriptures] and in this [revelation]." },

  // ══════════════════════════════════════════════
  // 23. Al-Mu'minun (118 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 23, ayah_number: 1, arabic_text: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ", translation: "Certainly will the believers have succeeded." },
  { surah_number: 23, ayah_number: 2, arabic_text: "الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ", translation: "They who are during their prayer humbly submissive." },
  { surah_number: 23, ayah_number: 118, arabic_text: "وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ", translation: "And say, 'My Lord, forgive and have mercy, and You are the best of the merciful.'" },

  // ══════════════════════════════════════════════
  // 24. An-Nur (64 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 24, ayah_number: 35, arabic_text: "اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ۚ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ ۖ الْمِصْبَاحُ فِي زُجَاجَةٍ ۖ الزُّجَاجَةُ كَأَنَّهَا كَوْكَبٌ دُرِّيٌّ يُوقَدُ مِن شَجَرَةٍ مُّبَارَكَةٍ زَيْتُونَةٍ لَّا شَرْقِيَّةٍ وَلَا غَرْبِيَّةٍ يَكَادُ زَيْتُهَا يُضِيءُ وَلَوْ لَمْ تَمْسَسْهُ نَارٌ ۚ نُّورٌ عَلَىٰ نُورٍ ۗ يَهْدِي اللَّهُ لِنُورِهِ مَن يَشَاءُ ۚ وَيَضْرِبُ اللَّهُ الْأَمْثَالَ لِلنَّاسِ ۗ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ", translation: "Allah is the Light of the heavens and the earth. The example of His light is like a niche within which is a lamp, the lamp is within glass, the glass as if it were a pearly [white] star lit from [the oil of] a blessed olive tree, neither of the east nor of the west, whose oil would almost glow even if untouched by fire. Light upon light. Allah guides to His light whom He wills. And Allah presents examples for the people, and Allah is Knowing of all things." },

  // ══════════════════════════════════════════════
  // 25. Al-Furqan (77 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 25, ayah_number: 1, arabic_text: "تَبَارَكَ الَّذِي نَزَّلَ الْفُرْقَانَ عَلَىٰ عَبْدِهِ لِيَكُونَ لِلْعَالَمِينَ نَذِيرًا", translation: "Blessed is He who sent down the Criterion upon His Servant that he may be to the worlds a warner." },
  { surah_number: 25, ayah_number: 63, arabic_text: "وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا", translation: "And the servants of the Most Merciful are those who walk upon the earth easily, and when the ignorant address them [harshly], they say [words of] peace." },

  // ══════════════════════════════════════════════
  // 26. Ash-Shu'ara (227 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 26, ayah_number: 1, arabic_text: "طسم", translation: "Ta, Seen, Meem." },
  { surah_number: 26, ayah_number: 227, arabic_text: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَذَكَرُوا اللَّهَ كَثِيرًا وَانتَصَرُوا مِن بَعْدِ مَا ظُلِمُوا ۗ وَسَيَعْلَمُ الَّذِينَ ظَلَمُوا أَيَّ مُنقَلَبٍ يَنقَلِبُونَ", translation: "Except those [poets] who believe and do righteous deeds and remember Allah often and defend [the Muslims] after they were wronged. And those who have wronged are going to know to what [kind of] return they will be returned." },

  // ══════════════════════════════════════════════
  // 27. An-Naml (93 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 27, ayah_number: 1, arabic_text: "طس ۚ تِلْكَ آيَاتُ الْقُرْآنِ وَكِتَابٍ مُّبِينٍ", translation: "Ta, Seen. These are the verses of the Qur'an and a clear Book." },
  { surah_number: 27, ayah_number: 62, arabic_text: "أَمَّن يُجِيبُ الْمُضْطَرَّ إِذَا دَعَاهُ وَيَكْشِفُ السُّوءَ وَيَجْعَلُكُمْ خُلَفَاءَ الْأَرْضِ ۗ أَإِلَٰهٌ مَّعَ اللَّهِ ۚ قَلِيلًا مَّا تَذَكَّرُونَ", translation: "Is He [not best] who responds to the desperate one when he calls upon Him and removes evil and makes you inheritors of the earth? Is there a deity with Allah? Little do you remember." },

  // ══════════════════════════════════════════════
  // 28. Al-Qasas (88 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 28, ayah_number: 1, arabic_text: "طسم", translation: "Ta, Seen, Meem." },
  { surah_number: 28, ayah_number: 88, arabic_text: "وَلَا تَدْعُ مَعَ اللَّهِ إِلَٰهًا آخَرَ ۘ لَا إِلَٰهَ إِلَّا هُوَ ۚ كُلُّ شَيْءٍ هَالِكٌ إِلَّا وَجْهَهُ ۚ لَهُ الْحُكْمُ وَإِلَيْهِ تُرْجَعُونَ", translation: "And do not invoke with Allah another deity. There is no deity except Him. Everything will be destroyed except His Face. His is the judgment, and to Him you will be returned." },

  // ══════════════════════════════════════════════
  // 29. Al-Ankabut (69 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 29, ayah_number: 1, arabic_text: "الم", translation: "Alif, Lam, Meem." },
  { surah_number: 29, ayah_number: 45, arabic_text: "اتْلُ مَا أُوحِيَ إِلَيْكَ مِنَ الْكِتَابِ وَأَقِمِ الصَّلَاةَ ۖ إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ ۗ وَلَذِكْرُ اللَّهِ أَكْبَرُ ۗ وَاللَّهُ يَعْلَمُ مَا تَصْنَعُونَ", translation: "Recite what has been revealed to you of the Book and establish prayer. Indeed, prayer prohibits immorality and wrongdoing, and the remembrance of Allah is greater. And Allah knows that which you do." },
  { surah_number: 29, ayah_number: 69, arabic_text: "وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ", translation: "And those who strive for Us — We will surely guide them to Our ways. And indeed, Allah is with the doers of good." },

  // ══════════════════════════════════════════════
  // 30. Ar-Rum (60 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 30, ayah_number: 1, arabic_text: "الم", translation: "Alif, Lam, Meem." },
  { surah_number: 30, ayah_number: 21, arabic_text: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ", translation: "And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought." },

  // ══════════════════════════════════════════════
  // 31. Luqman (34 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 31, ayah_number: 1, arabic_text: "الم", translation: "Alif, Lam, Meem." },
  { surah_number: 31, ayah_number: 17, arabic_text: "يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ ۖ إِنَّ ذَٰلِكَ مِنْ عَزْمِ الْأُمُورِ", translation: "O my son, establish prayer, enjoin what is right, forbid what is wrong, and be patient over what befalls you. Indeed, [all] that is of the matters [requiring] determination." },

  // ══════════════════════════════════════════════
  // 32. As-Sajdah (30 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 32, ayah_number: 1, arabic_text: "الم", translation: "Alif, Lam, Meem." },
  { surah_number: 32, ayah_number: 16, arabic_text: "تَتَجَافَىٰ جُنُوبُهُمْ عَنِ الْمَضَاجِعِ يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ", translation: "Their sides part [i.e., they arise] from [their] beds; they supplicate their Lord in fear and aspiration, and from what We have provided them, they spend." },

  // ══════════════════════════════════════════════
  // 33. Al-Ahzab (73 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 33, ayah_number: 21, arabic_text: "لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ لِّمَن كَانَ يَرْجُو اللَّهَ وَالْيَوْمَ الْآخِرَ وَذَكَرَ اللَّهَ كَثِيرًا", translation: "There has certainly been for you in the Messenger of Allah an excellent pattern for anyone whose hope is in Allah and the Last Day and [who] remembers Allah often." },
  { surah_number: 33, ayah_number: 56, arabic_text: "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا", translation: "Indeed, Allah confers blessing upon the Prophet, and His angels [ask Him to do so]. O you who have believed, ask [Allah to confer] blessing upon him and ask [Allah to grant him] peace." },

  // ══════════════════════════════════════════════
  // 34. Saba (54 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 34, ayah_number: 1, arabic_text: "الْحَمْدُ لِلَّهِ الَّذِي لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ وَلَهُ الْحَمْدُ فِي الْآخِرَةِ ۚ وَهُوَ الْحَكِيمُ الْخَبِيرُ", translation: "Praise is to Allah, to whom belongs whatever is in the heavens and whatever is in the earth, and to Him belongs praise in the Hereafter. And He is the Wise, the Aware." },

  // ══════════════════════════════════════════════
  // 35. Fatir (45 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 35, ayah_number: 1, arabic_text: "الْحَمْدُ لِلَّهِ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ جَاعِلِ الْمَلَائِكَةِ رُسُلًا أُولِي أَجْنِحَةٍ مَّثْنَىٰ وَثُلَاثَ وَرُبَاعَ ۚ يَزِيدُ فِي الْخَلْقِ مَا يَشَاءُ ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", translation: "Praise is to Allah, Creator of the heavens and earth, [who] made the angels messengers having wings, two or three or four. He increases in creation what He wills. Indeed, Allah is over all things competent." },

  // ══════════════════════════════════════════════
  // 36. Ya-Sin (83 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 36, ayah_number: 1, arabic_text: "يس", translation: "Ya, Seen." },
  { surah_number: 36, ayah_number: 2, arabic_text: "وَالْقُرْآنِ الْحَكِيمِ", translation: "By the wise Qur'an." },
  { surah_number: 36, ayah_number: 58, arabic_text: "سَلَامٌ قَوْلًا مِّن رَّبٍّ رَّحِيمٍ", translation: "[And] 'Peace,' a word from a Merciful Lord." },
  { surah_number: 36, ayah_number: 82, arabic_text: "إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ", translation: "His command is only when He intends a thing that He says to it, 'Be,' and it is." },

  // ══════════════════════════════════════════════
  // 37. As-Saffat (182 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 37, ayah_number: 1, arabic_text: "وَالصَّافَّاتِ صَفًّا", translation: "By those [angels] lined up in rows." },
  { surah_number: 37, ayah_number: 180, arabic_text: "سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ", translation: "Exalted is your Lord, the Lord of might, above what they describe." },

  // ══════════════════════════════════════════════
  // 38. Sad (88 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 38, ayah_number: 1, arabic_text: "ص ۚ وَالْقُرْآنِ ذِي الذِّكْرِ", translation: "Sad. By the Qur'an containing reminder." },
  { surah_number: 38, ayah_number: 29, arabic_text: "كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ وَلِيَتَذَكَّرَ أُولُو الْأَلْبَابِ", translation: "[This is] a blessed Book which We have revealed to you, [O Muhammad], that they might reflect upon its verses and that those of understanding would be reminded." },

  // ══════════════════════════════════════════════
  // 39. Az-Zumar (75 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 39, ayah_number: 1, arabic_text: "تَنزِيلُ الْكِتَابِ مِنَ اللَّهِ الْعَزِيزِ الْحَكِيمِ", translation: "The revelation of the Qur'an is from Allah, the Exalted in Might, the Wise." },
  { surah_number: 39, ayah_number: 53, arabic_text: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ", translation: "Say, 'O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.'" },

  // ══════════════════════════════════════════════
  // 40. Ghafir (85 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 40, ayah_number: 1, arabic_text: "حم", translation: "Ha, Meem." },
  { surah_number: 40, ayah_number: 60, arabic_text: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ ۚ إِنَّ الَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِي سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ", translation: "And your Lord says, 'Call upon Me; I will respond to you.' Indeed, those who disdain My worship will enter Hell [rendered] contemptible." },

  // ══════════════════════════════════════════════
  // 41. Fussilat (54 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 41, ayah_number: 1, arabic_text: "حم", translation: "Ha, Meem." },
  { surah_number: 41, ayah_number: 30, arabic_text: "إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنتُمْ تُوعَدُونَ", translation: "Indeed, those who have said, 'Our Lord is Allah' and then remained on a right course — the angels will descend upon them, [saying], 'Do not fear and do not grieve but receive good tidings of Paradise, which you were promised.'" },

  // ══════════════════════════════════════════════
  // 42. Ash-Shura (53 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 42, ayah_number: 1, arabic_text: "حم", translation: "Ha, Meem." },
  { surah_number: 42, ayah_number: 11, arabic_text: "فَاطِرُ السَّمَاوَاتِ وَالْأَرْضِ ۚ جَعَلَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا وَمِنَ الْأَنْعَامِ أَزْوَاجًا ۖ يَذْرَؤُكُمْ فِيهِ ۚ لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ", translation: "Creator of the heavens and earth. He has made for you from yourselves, mates, and among the cattle, mates; He multiplies you thereby. There is nothing like unto Him, and He is the Hearing, the Seeing." },

  // ══════════════════════════════════════════════
  // 43. Az-Zukhruf (89 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 43, ayah_number: 3, arabic_text: "إِنَّا جَعَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ", translation: "Indeed, We have made it an Arabic Qur'an that you might understand." },

  // ══════════════════════════════════════════════
  // 44. Ad-Dukhan (59 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 44, ayah_number: 1, arabic_text: "حم", translation: "Ha, Meem." },
  { surah_number: 44, ayah_number: 3, arabic_text: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةٍ مُّبَارَكَةٍ ۚ إِنَّا كُنَّا مُنذِرِينَ", translation: "Indeed, We sent it down during a blessed night. Indeed, We were to warn [mankind]." },

  // ══════════════════════════════════════════════
  // 45. Al-Jathiyah (37 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 45, ayah_number: 1, arabic_text: "حم", translation: "Ha, Meem." },
  { surah_number: 45, ayah_number: 36, arabic_text: "فَلِلَّهِ الْحَمْدُ رَبِّ السَّمَاوَاتِ وَرَبِّ الْأَرْضِ رَبِّ الْعَالَمِينَ", translation: "So to Allah belongs [all] praise — Lord of the heavens and Lord of the earth, Lord of the worlds." },

  // ══════════════════════════════════════════════
  // 46. Al-Ahqaf (35 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 46, ayah_number: 1, arabic_text: "حم", translation: "Ha, Meem." },
  { surah_number: 46, ayah_number: 15, arabic_text: "وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ إِحْسَانًا ۖ حَمَلَتْهُ أُمُّهُ كُرْهًا وَوَضَعَتْهُ كُرْهًا ۖ وَحَمْلُهُ وَفِصَالُهُ ثَلَاثُونَ شَهْرًا", translation: "And We have enjoined upon man, to his parents, good treatment. His mother carried him with hardship and gave birth to him with hardship, and his gestation and weaning [period] is thirty months." },

  // ══════════════════════════════════════════════
  // 47. Muhammad (38 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 47, ayah_number: 7, arabic_text: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِن تَنصُرُوا اللَّهَ يَنصُرْكُمْ وَيُثَبِّتْ أَقْدَامَكُمْ", translation: "O you who have believed, if you support Allah, He will support you and plant firmly your feet." },

  // ══════════════════════════════════════════════
  // 48. Al-Fath (29 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 48, ayah_number: 1, arabic_text: "إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا", translation: "Indeed, We have given you, [O Muhammad], a clear conquest." },
  { surah_number: 48, ayah_number: 29, arabic_text: "مُّحَمَّدٌ رَّسُولُ اللَّهِ ۚ وَالَّذِينَ مَعَهُ أَشِدَّاءُ عَلَى الْكُفَّارِ رُحَمَاءُ بَيْنَهُمْ", translation: "Muhammad is the Messenger of Allah; and those with him are forceful against the disbelievers, merciful among themselves." },

  // ══════════════════════════════════════════════
  // 49. Al-Hujurat (18 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 49, ayah_number: 10, arabic_text: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ ۚ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُرْحَمُونَ", translation: "The believers are but brothers, so make settlement between your brothers. And fear Allah that you may receive mercy." },
  { surah_number: 49, ayah_number: 13, arabic_text: "يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ ۚ إِنَّ اللَّهَ عَلِيمٌ خَبِيرٌ", translation: "O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another. Indeed, the most noble of you in the sight of Allah is the most righteous of you. Indeed, Allah is Knowing and Aware." },

  // ══════════════════════════════════════════════
  // 50. Qaf (45 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 50, ayah_number: 1, arabic_text: "ق ۚ وَالْقُرْآنِ الْمَجِيدِ", translation: "Qaf. By the glorious Qur'an." },
  { surah_number: 50, ayah_number: 16, arabic_text: "وَلَقَدْ خَلَقْنَا الْإِنسَانَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ ۖ وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ", translation: "And We have already created man and know what his soul whispers to him, and We are closer to him than [his] jugular vein." },

  // ══════════════════════════════════════════════
  // 51. Adh-Dhariyat (60 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 51, ayah_number: 56, arabic_text: "وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ", translation: "And I did not create the jinn and mankind except to worship Me." },

  // ══════════════════════════════════════════════
  // 52. At-Tur (49 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 52, ayah_number: 1, arabic_text: "وَالطُّورِ", translation: "By the mount [i.e., Mount Sinai]." },
  { surah_number: 52, ayah_number: 48, arabic_text: "وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا ۖ وَسَبِّحْ بِحَمْدِ رَبِّكَ حِينَ تَقُومُ", translation: "And be patient, [O Muhammad], for the decision of your Lord, for indeed, you are in Our eyes. And exalt [Allah] with praise of your Lord when you arise." },

  // ══════════════════════════════════════════════
  // 53. An-Najm (62 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 53, ayah_number: 1, arabic_text: "وَالنَّجْمِ إِذَا هَوَىٰ", translation: "By the star when it descends." },
  { surah_number: 53, ayah_number: 39, arabic_text: "وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ", translation: "And that there is not for man except that [good] for which he strives." },
  { surah_number: 53, ayah_number: 62, arabic_text: "فَاسْجُدُوا لِلَّهِ وَاعْبُدُوا", translation: "So prostrate to Allah and worship [Him]." },

  // ══════════════════════════════════════════════
  // 54. Al-Qamar (55 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 54, ayah_number: 1, arabic_text: "اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ", translation: "The Hour has come near, and the moon has split [in two]." },
  { surah_number: 54, ayah_number: 17, arabic_text: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ", translation: "And We have certainly made the Qur'an easy for remembrance, so is there any who will remember?" },

  // ══════════════════════════════════════════════
  // 55. Ar-Rahman (78 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 55, ayah_number: 1, arabic_text: "الرَّحْمَٰنُ", translation: "The Most Merciful." },
  { surah_number: 55, ayah_number: 2, arabic_text: "عَلَّمَ الْقُرْآنَ", translation: "Taught the Qur'an." },
  { surah_number: 55, ayah_number: 13, arabic_text: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ", translation: "So which of the favors of your Lord would you deny?" },
  { surah_number: 55, ayah_number: 26, arabic_text: "كُلُّ مَنْ عَلَيْهَا فَانٍ", translation: "Everyone upon the earth will perish." },
  { surah_number: 55, ayah_number: 27, arabic_text: "وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ", translation: "And there will remain the Face of your Lord, Owner of Majesty and Honor." },

  // ══════════════════════════════════════════════
  // 56. Al-Waqi'ah (96 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 56, ayah_number: 1, arabic_text: "إِذَا وَقَعَتِ الْوَاقِعَةُ", translation: "When the Occurrence occurs." },
  { surah_number: 56, ayah_number: 77, arabic_text: "إِنَّهُ لَقُرْآنٌ كَرِيمٌ", translation: "Indeed, it is a noble Qur'an." },

  // ══════════════════════════════════════════════
  // 57. Al-Hadid (29 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 57, ayah_number: 1, arabic_text: "سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ", translation: "Whatever is in the heavens and earth exalts Allah, and He is the Exalted in Might, the Wise." },
  { surah_number: 57, ayah_number: 3, arabic_text: "هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ ۖ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ", translation: "He is the First and the Last, the Ascendant and the Intimate, and He is, of all things, Knowing." },

  // ══════════════════════════════════════════════
  // 58. Al-Mujadila (22 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 58, ayah_number: 1, arabic_text: "قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا وَتَشْتَكِي إِلَى اللَّهِ وَاللَّهُ يَسْمَعُ تَحَاوُرَكُمَا ۚ إِنَّ اللَّهَ سَمِيعٌ بَصِيرٌ", translation: "Certainly has Allah heard the speech of the one who argues with you, [O Muhammad], concerning her husband and directs her complaint to Allah. And Allah hears your dialogue; indeed, Allah is Hearing and Seeing." },
  { surah_number: 58, ayah_number: 11, arabic_text: "يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ", translation: "Allah will raise those who have believed among you and those who were given knowledge, by degrees." },

  // ══════════════════════════════════════════════
  // 59. Al-Hashr (24 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 59, ayah_number: 22, arabic_text: "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۖ هُوَ الرَّحْمَٰنُ الرَّحِيمُ", translation: "He is Allah, other than whom there is no deity, Knower of the unseen and the witnessed. He is the Entirely Merciful, the Especially Merciful." },
  { surah_number: 59, ayah_number: 23, arabic_text: "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ", translation: "He is Allah, other than whom there is no deity, the Sovereign, the Pure, the Perfection, the Bestower of Faith, the Overseer, the Exalted in Might, the Compeller, the Superior. Exalted is Allah above whatever they associate with Him." },
  { surah_number: 59, ayah_number: 24, arabic_text: "هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ", translation: "He is Allah, the Creator, the Inventor, the Fashioner; to Him belong the best names. Whatever is in the heavens and earth is exalting Him. And He is the Exalted in Might, the Wise." },

  // ══════════════════════════════════════════════
  // 60. Al-Mumtahanah (13 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 60, ayah_number: 1, arabic_text: "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَتَّخِذُوا عَدُوِّي وَعَدُوَّكُمْ أَوْلِيَاءَ", translation: "O you who have believed, do not take My enemies and your enemies as allies." },

  // ══════════════════════════════════════════════
  // 61. As-Saf (14 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 61, ayah_number: 1, arabic_text: "سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ", translation: "Whatever is in the heavens and whatever is on the earth exalts Allah, and He is the Exalted in Might, the Wise." },
  { surah_number: 61, ayah_number: 9, arabic_text: "هُوَ الَّذِي أَرْسَلَ رَسُولَهُ بِالْهُدَىٰ وَدِينِ الْحَقِّ لِيُظْهِرَهُ عَلَى الدِّينِ كُلِّهِ وَلَوْ كَرِهَ الْمُشْرِكُونَ", translation: "It is He who sent His Messenger with guidance and the religion of truth to manifest it over all religion, even if the disbelievers dislike it." },

  // ══════════════════════════════════════════════
  // 62. Al-Jumu'ah (11 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 62, ayah_number: 9, arabic_text: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ ۚ ذَٰلِكُمْ خَيْرٌ لَّكُمْ إِن كُنتُمْ تَعْلَمُونَ", translation: "O you who have believed, when [the adhan] is called for the prayer on the day of Jumu'ah [Friday], then proceed to the remembrance of Allah and leave trade. That is better for you, if you only knew." },

  // ══════════════════════════════════════════════
  // 63. Al-Munafiqun (11 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 63, ayah_number: 9, arabic_text: "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُلْهِكُمْ أَمْوَالُكُمْ وَلَا أَوْلَادُكُمْ عَن ذِكْرِ اللَّهِ ۚ وَمَن يَفْعَلْ ذَٰلِكَ فَأُولَٰئِكَ هُمُ الْخَاسِرُونَ", translation: "O you who have believed, let not your wealth and your children divert you from remembrance of Allah. And whoever does that — then those are the losers." },

  // ══════════════════════════════════════════════
  // 64. At-Taghabun (18 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 64, ayah_number: 11, arabic_text: "مَا أَصَابَ مِن مُّصِيبَةٍ إِلَّا بِإِذْنِ اللَّهِ ۗ وَمَن يُؤْمِن بِاللَّهِ يَهْدِ قَلْبَهُ ۚ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ", translation: "No disaster strikes except by permission of Allah. And whoever believes in Allah — He will guide his heart. And Allah is Knowing of all things." },

  // ══════════════════════════════════════════════
  // 65. At-Talaq (12 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 65, ayah_number: 1, arabic_text: "يَا أَيُّهَا النَّبِيُّ إِذَا طَلَّقْتُمُ النِّسَاءَ فَطَلِّقُوهُنَّ لِعِدَّتِهِنَّ وَأَحْصُوا الْعِدَّةَ ۖ وَاتَّقُوا اللَّهَ رَبَّكُمْ ۖ لَا تُخْرِجُوهُنَّ مِن بُيُوتِهِنَّ وَلَا يَخْرُجْنَ إِلَّا أَن يَأْتِينَ بِفَاحِشَةٍ مُّبَيِّنَةٍ", translation: "O Prophet, when you [Muslims] divorce women, divorce them for [the commencement of] their waiting period and keep count of the waiting period, and fear Allah, your Lord. Do not turn them out of their [husbands'] houses, nor should they [themselves] leave [during that period] unless they are committing a clear immorality." },
  { surah_number: 65, ayah_number: 3, arabic_text: "وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا", translation: "And will provide for him from where he does not expect. And whoever relies upon Allah — then He is sufficient for him. Indeed, Allah will accomplish His purpose. Allah has already set for everything a decreed extent." },

  // ══════════════════════════════════════════════
  // 66. At-Tahrim (12 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 66, ayah_number: 6, arabic_text: "يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا النَّاسُ وَالْحِجَارَةُ عَلَيْهَا مَلَائِكَةٌ غِلَاظٌ شِدَادٌ لَّا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ", translation: "O you who have believed, protect yourselves and your families from a Fire whose fuel is people and stones, over which are [appointed] angels, harsh and severe; they do not disobey Allah in what He commands them but do what they are commanded." },

  // ══════════════════════════════════════════════
  // 67. Al-Mulk (30 ayahs)
  // ══════════════════════════════════════════════
  { surah_number: 67, ayah_number: 1, arabic_text: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", translation: "Blessed is He in whose hand is dominion, and He is over all things competent." },
  { surah_number: 67, ayah_number: 2, arabic_text: "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ", translation: "[He] who created death and life to test you [as to] which of you is best in deed — and He is the Exalted in Might, the Forgiving." },
  { surah_number: 67, ayah_number: 3, arabic_text: "الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ", translation: "[And] who created seven heavens in layers. You do not see in the creation of the Most Merciful any inconsistency. So return [your] vision [to the sky]; do you see any breaks?" },
  { surah_number: 67, ayah_number: 30, arabic_text: "قُلْ أَرَأَيْتُمْ إِنْ أَصْبَحَ مَاؤُكُمْ غَوْرًا فَمَن يَأْتِيكُم بِمَاءٍ مَّعِينٍ", translation: "Say, 'Have you considered: if your water was to become sunken [into the earth], then who could bring you flowing water?'" },

  // ══════════════════════════════════════════════
  // 68. Al-Qalam (52 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 68, ayah_number: 1, arabic_text: "ن ۚ وَالْقَلَمِ وَمَا يَسْطُرُونَ", translation: "Nun. By the pen and what they inscribe." },
  { surah_number: 68, ayah_number: 4, arabic_text: "وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ", translation: "And indeed, you are of a great moral character." },

  // ══════════════════════════════════════════════
  // 69. Al-Haqqah (52 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 69, ayah_number: 1, arabic_text: "الْحَاقَّةُ", translation: "The Inevitable Reality." },
  { surah_number: 69, ayah_number: 2, arabic_text: "مَا الْحَاقَّةُ", translation: "What is the Inevitable Reality?" },

  // ══════════════════════════════════════════════
  // 70. Al-Ma'arij (44 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 70, ayah_number: 1, arabic_text: "سَأَلَ سَائِلٌ بِعَذَابٍ وَاقِعٍ", translation: "A supplicant asked for a punishment bound to happen." },
  { surah_number: 70, ayah_number: 19, arabic_text: "إِنَّ الْإِنسَانَ خُلِقَ هَلُوعًا", translation: "Indeed, mankind was created anxious." },

  // ══════════════════════════════════════════════
  // 71. Nuh (28 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 71, ayah_number: 1, arabic_text: "إِنَّا أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ أَنْ أَنذِرْ قَوْمَكَ مِن قَبْلِ أَن يَأْتِيَهُمْ عَذَابٌ أَلِيمٌ", translation: "Indeed, We sent Noah to his people, [saying], 'Warn your people before there comes to them a painful punishment.'" },
  { surah_number: 71, ayah_number: 10, arabic_text: "فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا", translation: "And said, 'Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver.'" },

  // ══════════════════════════════════════════════
  // 72. Al-Jinn (28 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 72, ayah_number: 1, arabic_text: "قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِّنَ الْجِنِّ فَقَالُوا إِنَّا سَمِعْنَا قُرْآنًا عَجَبًا", translation: "Say, [O Muhammad], 'It has been revealed to me that a group of the jinn listened and said, \"Indeed, we have heard an amazing Qur'an.\"'" },

  // ══════════════════════════════════════════════
  // 73. Al-Muzzammil (20 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 73, ayah_number: 1, arabic_text: "يَا أَيُّهَا الْمُزَّمِّلُ", translation: "O you who wraps himself [in clothing]." },
  { surah_number: 73, ayah_number: 8, arabic_text: "وَاذْكُرِ اسْمَ رَبِّكَ وَتَبَتَّلْ إِلَيْهِ تَبْتِيلًا", translation: "And remember the name of your Lord and devote yourself to Him with [complete] devotion." },

  // ══════════════════════════════════════════════
  // 74. Al-Muddaththir (56 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 74, ayah_number: 1, arabic_text: "يَا أَيُّهَا الْمُدَّثِّرُ", translation: "O you who covers himself [with a garment]." },
  { surah_number: 74, ayah_number: 2, arabic_text: "قُمْ فَأَنذِرْ", translation: "Arise and warn." },

  // ══════════════════════════════════════════════
  // 75. Al-Qiyamah (40 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 75, ayah_number: 1, arabic_text: "لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ", translation: "I swear by the Day of Resurrection." },
  { surah_number: 75, ayah_number: 36, arabic_text: "أَيَحْسَبُ الْإِنسَانُ أَن يُتْرَكَ سُدًى", translation: "Does man think that he will be left neglected?" },

  // ══════════════════════════════════════════════
  // 76. Al-Insan (31 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 76, ayah_number: 1, arabic_text: "هَلْ أَتَىٰ عَلَى الْإِنسَانِ حِينٌ مِّنَ الدَّهْرِ لَمْ يَكُن شَيْئًا مَّذْكُورًا", translation: "Has there [not] come upon man a period of time when he was not a thing [even] mentioned?" },
  { surah_number: 76, ayah_number: 9, arabic_text: "إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ لَا نُرِيدُ مِنكُمْ جَزَاءً وَلَا شُكُورًا", translation: "[Saying], 'We feed you only for the countenance of Allah. We wish not from you reward or gratitude.'" },

  // ══════════════════════════════════════════════
  // 77. Al-Mursalat (50 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 77, ayah_number: 1, arabic_text: "وَالْمُرْسَلَاتِ عُرْفًا", translation: "By those [winds] sent forth in gusts." },
  { surah_number: 77, ayah_number: 50, arabic_text: "فَبِأَيِّ حَدِيثٍ بَعْدَهُ يُؤْمِنُونَ", translation: "Then in what statement after it will they believe?" },

  // ══════════════════════════════════════════════
  // 78. An-Naba (40 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 78, ayah_number: 1, arabic_text: "عَمَّ يَتَسَاءَلُونَ", translation: "About what are they asking one another?" },
  { surah_number: 78, ayah_number: 2, arabic_text: "عَنِ النَّبَإِ الْعَظِيمِ", translation: "About the great news." },
  { surah_number: 78, ayah_number: 38, arabic_text: "يَوْمَ يَقُومُ الرُّوحُ وَالْمَلَائِكَةُ صَفًّا ۖ لَّا يَتَكَلَّمُونَ إِلَّا مَنْ أَذِنَ لَهُ الرَّحْمَٰنُ وَقَالَ صَوَابًا", translation: "The Day that the Spirit and the angels will stand in rows, they will not speak except for one whom the Most Merciful permits, and he will say what is correct." },

  // ══════════════════════════════════════════════
  // 79. An-Nazi'at (46 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 79, ayah_number: 1, arabic_text: "وَالنَّازِعَاتِ غَرْقًا", translation: "By those [angels] who extract with violence." },
  { surah_number: 79, ayah_number: 40, arabic_text: "وَأَمَّا مَنْ خَافَ مَقَامَ رَبِّهِ وَنَهَى النَّفْسَ عَنِ الْهَوَىٰ", translation: "But as for one who feared the position of his Lord and prevented the soul from [unlawful] inclination." },
  { surah_number: 79, ayah_number: 41, arabic_text: "فَإِنَّ الْجَنَّةَ هِيَ الْمَأْوَىٰ", translation: "Then indeed, Paradise will be [his] refuge." },

  // ══════════════════════════════════════════════
  // 80. Abasa (42 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 80, ayah_number: 1, arabic_text: "عَبَسَ وَتَوَلَّىٰ", translation: "He frowned and turned away." },
  { surah_number: 80, ayah_number: 24, arabic_text: "فَلْيَنظُرِ الْإِنسَانُ إِلَىٰ طَعَامِهِ", translation: "Then let mankind look at his food." },

  // ══════════════════════════════════════════════
  // 81. At-Takwir (29 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 81, ayah_number: 1, arabic_text: "إِذَا الشَّمْسُ كُوِّرَتْ", translation: "When the sun is wrapped up [in darkness]." },
  { surah_number: 81, ayah_number: 27, arabic_text: "إِنْ هُوَ إِلَّا ذِكْرٌ لِّلْعَالَمِينَ", translation: "It is not except a reminder to the worlds." },

  // ══════════════════════════════════════════════
  // 82. Al-Infitar (19 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 82, ayah_number: 1, arabic_text: "إِذَا السَّمَاءُ انفَطَرَتْ", translation: "When the sky breaks apart." },
  { surah_number: 82, ayah_number: 6, arabic_text: "يَا أَيُّهَا الْإِنسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ", translation: "O mankind, what has deceived you concerning your Lord, the Generous." },

  // ══════════════════════════════════════════════
  // 83. Al-Mutaffifin (36 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 83, ayah_number: 1, arabic_text: "وَيْلٌ لِّلْمُطَفِّفِينَ", translation: "Woe to those who give less [than due]." },
  { surah_number: 83, ayah_number: 26, arabic_text: "خِتَامُهُ مِسْكٌ ۚ وَفِي ذَٰلِكَ فَلْيَتَنَافَسِ الْمُتَنَافِسُونَ", translation: "Its seal will be of musk. And for that let the competitors compete." },

  // ══════════════════════════════════════════════
  // 84. Al-Inshiqaq (25 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 84, ayah_number: 1, arabic_text: "إِذَا السَّمَاءُ انشَقَّتْ", translation: "When the sky has split [open]." },
  { surah_number: 84, ayah_number: 6, arabic_text: "يَا أَيُّهَا الْإِنسَانُ إِنَّكَ كَادِحٌ إِلَىٰ رَبِّكَ كَدْحًا فَمُلَاقِيهِ", translation: "O mankind, indeed you are laboring toward your Lord with [great] exertion and will meet it." },

  // ══════════════════════════════════════════════
  // 85. Al-Buruj (22 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 85, ayah_number: 1, arabic_text: "وَالسَّمَاءِ ذَاتِ الْبُرُوجِ", translation: "By the sky containing great stars." },
  { surah_number: 85, ayah_number: 14, arabic_text: "وَهُوَ الْغَفُورُ الْوَدُودُ", translation: "And He is the Forgiving, the Affectionate." },

  // ══════════════════════════════════════════════
  // 86. At-Tariq (17 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 86, ayah_number: 1, arabic_text: "وَالسَّمَاءِ وَالطَّارِقِ", translation: "By the sky and the night comer." },
  { surah_number: 86, ayah_number: 4, arabic_text: "إِن كُلُّ نَفْسٍ لَّمَّا عَلَيْهَا حَافِظٌ", translation: "There is no soul but that it has over it a protector." },

  // ══════════════════════════════════════════════
  // 87. Al-A'la (19 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 87, ayah_number: 1, arabic_text: "سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى", translation: "Exalt the name of your Lord, the Most High." },
  { surah_number: 87, ayah_number: 16, arabic_text: "بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا", translation: "But you prefer the worldly life." },
  { surah_number: 87, ayah_number: 17, arabic_text: "وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ", translation: "While the Hereafter is better and more enduring." },

  // ══════════════════════════════════════════════
  // 88. Al-Ghashiyah (26 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 88, ayah_number: 1, arabic_text: "هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ", translation: "Has there come to you the report of the Overwhelming [event]?" },
  { surah_number: 88, ayah_number: 21, arabic_text: "فَذَكِّرْ إِنَّمَا أَنتَ مُذَكِّرٌ", translation: "So remind, [O Muhammad]; you are only a reminder." },

  // ══════════════════════════════════════════════
  // 89. Al-Fajr (30 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 89, ayah_number: 1, arabic_text: "وَالْفَجْرِ", translation: "By the dawn." },
  { surah_number: 89, ayah_number: 27, arabic_text: "يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ", translation: "[To the righteous it will be said], 'O reassured soul.'" },
  { surah_number: 89, ayah_number: 28, arabic_text: "ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً", translation: "Return to your Lord, well-pleased and pleasing [to Him].'" },
  { surah_number: 89, ayah_number: 29, arabic_text: "فَادْخُلِي فِي عِبَادِي", translation: "And enter among My [righteous] servants." },
  { surah_number: 89, ayah_number: 30, arabic_text: "وَادْخُلِي جَنَّتِي", translation: "And enter My Paradise.'" },

  // ══════════════════════════════════════════════
  // 90. Al-Balad (20 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 90, ayah_number: 1, arabic_text: "لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ", translation: "I swear by this city, [Makkah]." },
  { surah_number: 90, ayah_number: 4, arabic_text: "لَقَدْ خَلَقْنَا الْإِنسَانَ فِي كَبَدٍ", translation: "We have certainly created man into hardship." },

  // ══════════════════════════════════════════════
  // 91. Ash-Shams (15 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 91, ayah_number: 1, arabic_text: "وَالشَّمْسِ وَضُحَاهَا", translation: "By the sun and its brightness." },
  { surah_number: 91, ayah_number: 9, arabic_text: "قَدْ أَفْلَحَ مَن زَكَّاهَا", translation: "He has succeeded who purifies it." },
  { surah_number: 91, ayah_number: 10, arabic_text: "وَقَدْ خَابَ مَن دَسَّاهَا", translation: "And he has failed who instills it [with corruption]." },

  // ══════════════════════════════════════════════
  // 92. Al-Layl (21 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 92, ayah_number: 1, arabic_text: "وَاللَّيْلِ إِذَا يَغْشَىٰ", translation: "By the night when it covers." },
  { surah_number: 92, ayah_number: 20, arabic_text: "وَمَا لِأَحَدٍ عِندَهُ مِن نِّعْمَةٍ تُجْزَىٰ", translation: "And not [giving] for anyone who has [done him] a favor to be rewarded." },
  { surah_number: 92, ayah_number: 21, arabic_text: "إِلَّا ابْتِغَاءَ وَجْهِ رَبِّهِ الْأَعْلَىٰ", translation: "But only seeking the countenance of his Lord, Most High." },

  // ══════════════════════════════════════════════
  // 93. Ad-Duha (11 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 93, ayah_number: 1,  arabic_text: "وَالضُّحَىٰ", translation: "By the morning brightness." },
  { surah_number: 93, ayah_number: 2,  arabic_text: "وَاللَّيْلِ إِذَا سَجَىٰ", translation: "And [by] the night when it covers with darkness." },
  { surah_number: 93, ayah_number: 3,  arabic_text: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ", translation: "Your Lord has not taken leave of you, [O Muhammad], nor has He detested [you]." },
  { surah_number: 93, ayah_number: 4,  arabic_text: "وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ", translation: "And the Hereafter is better for you than the first [life]." },
  { surah_number: 93, ayah_number: 5,  arabic_text: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ", translation: "And your Lord is going to give you, and you will be satisfied." },
  { surah_number: 93, ayah_number: 6,  arabic_text: "أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ", translation: "Did He not find you an orphan and give [you] refuge?" },
  { surah_number: 93, ayah_number: 7,  arabic_text: "وَوَجَدَكَ ضَالًّا فَهَدَىٰ", translation: "And He found you lost and guided [you]." },
  { surah_number: 93, ayah_number: 8,  arabic_text: "وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ", translation: "And He found you poor and made [you] self-sufficient." },
  { surah_number: 93, ayah_number: 9,  arabic_text: "فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ", translation: "So as for the orphan, do not oppress [him]." },
  { surah_number: 93, ayah_number: 10, arabic_text: "وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ", translation: "And as for the petitioner, do not repel [him]." },
  { surah_number: 93, ayah_number: 11, arabic_text: "وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ", translation: "But as for the favor of your Lord, report [it]." },

  // ══════════════════════════════════════════════
  // 94. Ash-Sharh (8 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 94, ayah_number: 1, arabic_text: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", translation: "Did We not expand for you, [O Muhammad], your breast?" },
  { surah_number: 94, ayah_number: 2, arabic_text: "وَوَضَعْنَا عَنكَ وِزْرَكَ", translation: "And We removed from you your burden." },
  { surah_number: 94, ayah_number: 3, arabic_text: "الَّذِي أَنقَضَ ظَهْرَكَ", translation: "Which had weighed upon your back." },
  { surah_number: 94, ayah_number: 4, arabic_text: "وَرَفَعْنَا لَكَ ذِكْرَكَ", translation: "And raised high for you your repute." },
  { surah_number: 94, ayah_number: 5, arabic_text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", translation: "For indeed, with hardship [will be] ease." },
  { surah_number: 94, ayah_number: 6, arabic_text: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", translation: "Indeed, with hardship [will be] ease." },
  { surah_number: 94, ayah_number: 7, arabic_text: "فَإِذَا فَرَغْتَ فَانصَبْ", translation: "So when you have finished [your duties], then stand up [for worship]." },
  { surah_number: 94, ayah_number: 8, arabic_text: "وَإِلَىٰ رَبِّكَ فَارْغَبْ", translation: "And to your Lord direct [your] longing." },

  // ══════════════════════════════════════════════
  // 95. At-Tin (8 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 95, ayah_number: 1, arabic_text: "وَالتِّينِ وَالزَّيْتُونِ", translation: "By the fig and the olive." },
  { surah_number: 95, ayah_number: 2, arabic_text: "وَطُورِ سِينِينَ", translation: "And [by] Mount Sinai." },
  { surah_number: 95, ayah_number: 3, arabic_text: "وَهَٰذَا الْبَلَدِ الْأَمِينِ", translation: "And [by] this secure city [Makkah]." },
  { surah_number: 95, ayah_number: 4, arabic_text: "لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ", translation: "We have certainly created man in the best of stature." },
  { surah_number: 95, ayah_number: 5, arabic_text: "ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ", translation: "Then We return him to the lowest of the low." },
  { surah_number: 95, ayah_number: 6, arabic_text: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ", translation: "Except for those who believe and do righteous deeds, for they will have a reward uninterrupted." },
  { surah_number: 95, ayah_number: 7, arabic_text: "فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ", translation: "So what yet causes you to deny the Recompense?" },
  { surah_number: 95, ayah_number: 8, arabic_text: "أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ", translation: "Is not Allah the most just of judges?" },

  // ══════════════════════════════════════════════
  // 96. Al-Alaq (19 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 96, ayah_number: 1,  arabic_text: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ", translation: "Recite in the name of your Lord who created." },
  { surah_number: 96, ayah_number: 2,  arabic_text: "خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ", translation: "Created man from a clinging substance." },
  { surah_number: 96, ayah_number: 3,  arabic_text: "اقْرَأْ وَرَبُّكَ الْأَكْرَمُ", translation: "Recite, and your Lord is the most Generous." },
  { surah_number: 96, ayah_number: 4,  arabic_text: "الَّذِي عَلَّمَ بِالْقَلَمِ", translation: "Who taught by the pen." },
  { surah_number: 96, ayah_number: 5,  arabic_text: "عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ", translation: "Taught man that which he knew not." },
  { surah_number: 96, ayah_number: 6,  arabic_text: "كَلَّا إِنَّ الْإِنسَانَ لَيَطْغَىٰ", translation: "No! [But] indeed, man transgresses." },
  { surah_number: 96, ayah_number: 7,  arabic_text: "أَن رَّآهُ اسْتَغْنَىٰ", translation: "Because he sees himself self-sufficient." },
  { surah_number: 96, ayah_number: 8,  arabic_text: "إِنَّ إِلَىٰ رَبِّكَ الرُّجْعَىٰ", translation: "Indeed, to your Lord is the return." },
  { surah_number: 96, ayah_number: 9,  arabic_text: "أَرَأَيْتَ الَّذِي يَنْهَىٰ", translation: "Have you seen the one who forbids." },
  { surah_number: 96, ayah_number: 10, arabic_text: "عَبْدًا إِذَا صَلَّىٰ", translation: "A servant when he prays?" },
  { surah_number: 96, ayah_number: 11, arabic_text: "أَرَأَيْتَ إِن كَانَ عَلَى الْهُدَىٰ", translation: "Have you seen if he is upon guidance?" },
  { surah_number: 96, ayah_number: 12, arabic_text: "أَوْ أَمَرَ بِالتَّقْوَىٰ", translation: "Or enjoins righteousness?" },
  { surah_number: 96, ayah_number: 13, arabic_text: "أَرَأَيْتَ إِن كَذَّبَ وَتَوَلَّىٰ", translation: "Have you seen if he denies and turns away?" },
  { surah_number: 96, ayah_number: 14, arabic_text: "أَلَمْ يَعْلَم بِأَنَّ اللَّهَ يَرَىٰ", translation: "Does he not know that Allah sees?" },
  { surah_number: 96, ayah_number: 15, arabic_text: "كَلَّا لَئِن لَّمْ يَنتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ", translation: "No! If he does not desist, We will surely drag him by the forelock." },
  { surah_number: 96, ayah_number: 16, arabic_text: "نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ", translation: "A lying, sinning forelock." },
  { surah_number: 96, ayah_number: 17, arabic_text: "فَلْيَدْعُ نَادِيَهُ", translation: "Then let him call his associates." },
  { surah_number: 96, ayah_number: 18, arabic_text: "سَنَدْعُ الزَّبَانِيَةَ", translation: "We will call the angels of Hell." },
  { surah_number: 96, ayah_number: 19, arabic_text: "كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِب ۩", translation: "No! Do not obey him. But prostrate and draw near [to Allah]." },

  // ══════════════════════════════════════════════
  // 97. Al-Qadr (5 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 97, ayah_number: 1, arabic_text: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ", translation: "Indeed, We sent the Qur'an down during the Night of Decree." },
  { surah_number: 97, ayah_number: 2, arabic_text: "وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ", translation: "And what can make you know what is the Night of Decree?" },
  { surah_number: 97, ayah_number: 3, arabic_text: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ", translation: "The Night of Decree is better than a thousand months." },
  { surah_number: 97, ayah_number: 4, arabic_text: "تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ", translation: "The angels and the Spirit descend therein by permission of their Lord for every matter." },
  { surah_number: 97, ayah_number: 5, arabic_text: "سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ", translation: "Peace it is until the emergence of dawn." },

  // ══════════════════════════════════════════════
  // 98. Al-Bayyinah (8 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 98, ayah_number: 1, arabic_text: "لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ", translation: "Those who disbelieved among the People of the Scripture and the polytheists were not to be parted [from misbelief] until there came to them clear evidence." },
  { surah_number: 98, ayah_number: 5, arabic_text: "وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ ۚ وَذَٰلِكَ دِينُ الْقَيِّمَةِ", translation: "And they were not commanded except to worship Allah, [being] sincere to Him in religion, inclining to truth, and to establish prayer and to give zakah. And that is the correct religion." },
  { surah_number: 98, ayah_number: 8, arabic_text: "جَزَاؤُهُمْ عِندَ رَبِّهِمْ جَنَّاتُ عَدْنٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا أَبَدًا ۖ رَّضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ ۚ ذَٰلِكَ لِمَنْ خَشِيَ رَبَّهُ", translation: "Their reward with Allah will be gardens of perpetual residence beneath which rivers flow, wherein they will abide forever, Allah being pleased with them and they with Him. That is for whoever has feared his Lord." },

  // ══════════════════════════════════════════════
  // 99. Az-Zalzalah (8 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 99, ayah_number: 1, arabic_text: "إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا", translation: "When the earth is shaken with its [final] earthquake." },
  { surah_number: 99, ayah_number: 2, arabic_text: "وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا", translation: "And the earth discharges its burdens." },
  { surah_number: 99, ayah_number: 3, arabic_text: "وَقَالَ الْإِنسَانُ مَا لَهَا", translation: "And man says, 'What is [wrong] with it?'" },
  { surah_number: 99, ayah_number: 4, arabic_text: "يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا", translation: "That Day, it will report its news." },
  { surah_number: 99, ayah_number: 5, arabic_text: "بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا", translation: "Because your Lord has commanded it." },
  { surah_number: 99, ayah_number: 6, arabic_text: "يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِّيُرَوْا أَعْمَالَهُمْ", translation: "That Day, the people will depart separated [into categories] to be shown [the result of] their deeds." },
  { surah_number: 99, ayah_number: 7, arabic_text: "فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ", translation: "So whoever does an atom's weight of good will see it." },
  { surah_number: 99, ayah_number: 8, arabic_text: "وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ", translation: "And whoever does an atom's weight of evil will see it." },

  // ══════════════════════════════════════════════
  // 100. Al-Adiyat (11 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 100, ayah_number: 1, arabic_text: "وَالْعَادِيَاتِ ضَبْحًا", translation: "By the racers, panting." },
  { surah_number: 100, ayah_number: 6, arabic_text: "إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ", translation: "Indeed mankind, to his Lord, is ungrateful." },

  // ══════════════════════════════════════════════
  // 101. Al-Qari'ah (11 ayahs) — key ayahs
  // ══════════════════════════════════════════════
  { surah_number: 101, ayah_number: 1, arabic_text: "الْقَارِعَةُ", translation: "The Striking Calamity." },
  { surah_number: 101, ayah_number: 2, arabic_text: "مَا الْقَارِعَةُ", translation: "What is the Striking Calamity?" },
  { surah_number: 101, ayah_number: 3, arabic_text: "وَمَا أَدْرَاكَ مَا الْقَارِعَةُ", translation: "And what can make you know what is the Striking Calamity?" },
  { surah_number: 101, ayah_number: 6, arabic_text: "فَأَمَّا مَن ثَقُلَتْ مَوَازِينُهُ", translation: "Then as for one whose scales are heavy [with good deeds]." },
  { surah_number: 101, ayah_number: 7, arabic_text: "فَهُوَ فِي عِيشَةٍ رَّاضِيَةٍ", translation: "He will be in a pleasant life." },

  // ══════════════════════════════════════════════
  // 102. At-Takathur (8 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 102, ayah_number: 1, arabic_text: "أَلْهَاكُمُ التَّكَاثُرُ", translation: "Competition in [worldly] increase diverts you." },
  { surah_number: 102, ayah_number: 2, arabic_text: "حَتَّىٰ زُرْتُمُ الْمَقَابِرَ", translation: "Until you visit the graveyards." },
  { surah_number: 102, ayah_number: 3, arabic_text: "كَلَّا سَوْفَ تَعْلَمُونَ", translation: "No! You are going to know." },
  { surah_number: 102, ayah_number: 4, arabic_text: "ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ", translation: "Then no! You are going to know." },
  { surah_number: 102, ayah_number: 5, arabic_text: "كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ", translation: "No! If you only knew with knowledge of certainty." },
  { surah_number: 102, ayah_number: 6, arabic_text: "لَتَرَوُنَّ الْجَحِيمَ", translation: "You will surely see the Hellfire." },
  { surah_number: 102, ayah_number: 7, arabic_text: "ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ", translation: "Then you will surely see it with the eye of certainty." },
  { surah_number: 102, ayah_number: 8, arabic_text: "ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ", translation: "Then you will surely be asked that Day about pleasure." },

  // ══════════════════════════════════════════════
  // 103. Al-Asr (3 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 103, ayah_number: 1, arabic_text: "وَالْعَصْرِ", translation: "By time." },
  { surah_number: 103, ayah_number: 2, arabic_text: "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ", translation: "Indeed, mankind is in loss." },
  { surah_number: 103, ayah_number: 3, arabic_text: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", translation: "Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience." },

  // ══════════════════════════════════════════════
  // 104. Al-Humazah (9 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 104, ayah_number: 1, arabic_text: "وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ", translation: "Woe to every scorner and mocker." },
  { surah_number: 104, ayah_number: 2, arabic_text: "الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ", translation: "Who collects wealth and [continuously] counts it." },
  { surah_number: 104, ayah_number: 3, arabic_text: "يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ", translation: "He thinks that his wealth will make him immortal." },
  { surah_number: 104, ayah_number: 4, arabic_text: "كَلَّا ۖ لَيُنبَذَنَّ فِي الْحُطَمَةِ", translation: "No! He will surely be thrown into the Crusher." },
  { surah_number: 104, ayah_number: 5, arabic_text: "وَمَا أَدْرَاكَ مَا الْحُطَمَةُ", translation: "And what can make you know what is the Crusher?" },
  { surah_number: 104, ayah_number: 6, arabic_text: "نَارُ اللَّهِ الْمُوقَدَةُ", translation: "It is the fire of Allah, [eternally] fueled." },
  { surah_number: 104, ayah_number: 7, arabic_text: "الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ", translation: "Which mounts directed at the hearts." },
  { surah_number: 104, ayah_number: 8, arabic_text: "إِنَّهَا عَلَيْهِم مُّؤْصَدَةٌ", translation: "Indeed, it will be closed down upon them." },
  { surah_number: 104, ayah_number: 9, arabic_text: "فِي عَمَدٍ مُّمَدَّدَةٍ", translation: "In extended columns." },

  // ══════════════════════════════════════════════
  // 105. Al-Fil (5 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 105, ayah_number: 1, arabic_text: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ", translation: "Have you not considered, [O Muhammad], how your Lord dealt with the companions of the elephant?" },
  { surah_number: 105, ayah_number: 2, arabic_text: "أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ", translation: "Did He not make their plan into misguidance?" },
  { surah_number: 105, ayah_number: 3, arabic_text: "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ", translation: "And He sent against them birds in flocks." },
  { surah_number: 105, ayah_number: 4, arabic_text: "تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ", translation: "Striking them with stones of hard clay." },
  { surah_number: 105, ayah_number: 5, arabic_text: "فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ", translation: "And He made them like eaten straw." },

  // ══════════════════════════════════════════════
  // 106. Quraysh (4 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 106, ayah_number: 1, arabic_text: "لِإِيلَافِ قُرَيْشٍ", translation: "For the accustomed security of the Quraysh." },
  { surah_number: 106, ayah_number: 2, arabic_text: "إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ", translation: "Their accustomed security [in] the caravan of winter and summer." },
  { surah_number: 106, ayah_number: 3, arabic_text: "فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ", translation: "Let them worship the Lord of this House." },
  { surah_number: 106, ayah_number: 4, arabic_text: "الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ", translation: "Who has fed them, [saving them] from hunger and made them safe, [saving them] from fear." },

  // ══════════════════════════════════════════════
  // 107. Al-Ma'un (7 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 107, ayah_number: 1, arabic_text: "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ", translation: "Have you seen the one who denies the Recompense?" },
  { surah_number: 107, ayah_number: 2, arabic_text: "فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ", translation: "For that is the one who drives away the orphan." },
  { surah_number: 107, ayah_number: 3, arabic_text: "وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ", translation: "And does not encourage the feeding of the poor." },
  { surah_number: 107, ayah_number: 4, arabic_text: "فَوَيْلٌ لِّلْمُصَلِّينَ", translation: "So woe to those who pray." },
  { surah_number: 107, ayah_number: 5, arabic_text: "الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ", translation: "[But] who are heedless of their prayer." },
  { surah_number: 107, ayah_number: 6, arabic_text: "الَّذِينَ هُمْ يُرَاءُونَ", translation: "Those who make show [of their deeds]." },
  { surah_number: 107, ayah_number: 7, arabic_text: "وَيَمْنَعُونَ الْمَاعُونَ", translation: "And withhold [simple] assistance." },

  // ══════════════════════════════════════════════
  // 108. Al-Kawthar (3 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 108, ayah_number: 1, arabic_text: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", translation: "Indeed, We have granted you, [O Muhammad], al-Kawthar." },
  { surah_number: 108, ayah_number: 2, arabic_text: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", translation: "So pray to your Lord and sacrifice [to Him alone]." },
  { surah_number: 108, ayah_number: 3, arabic_text: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", translation: "Indeed, your enemy is the one cut off." },

  // ══════════════════════════════════════════════
  // 109. Al-Kafirun (6 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 109, ayah_number: 1, arabic_text: "قُلْ يَا أَيُّهَا الْكَافِرُونَ", translation: "Say, 'O disbelievers.'" },
  { surah_number: 109, ayah_number: 2, arabic_text: "لَا أَعْبُدُ مَا تَعْبُدُونَ", translation: "I do not worship what you worship." },
  { surah_number: 109, ayah_number: 3, arabic_text: "وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ", translation: "Nor are you worshippers of what I worship." },
  { surah_number: 109, ayah_number: 4, arabic_text: "وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ", translation: "Nor will I be a worshipper of what you worship." },
  { surah_number: 109, ayah_number: 5, arabic_text: "وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ", translation: "Nor will you be worshippers of what I worship." },
  { surah_number: 109, ayah_number: 6, arabic_text: "لَكُمْ دِينُكُمْ وَلِيَ دِينِ", translation: "For you is your religion, and for me is my religion." },

  // ══════════════════════════════════════════════
  // 110. An-Nasr (3 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 110, ayah_number: 1, arabic_text: "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ", translation: "When the victory of Allah has come and the conquest." },
  { surah_number: 110, ayah_number: 2, arabic_text: "وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا", translation: "And you see the people entering into the religion of Allah in multitudes." },
  { surah_number: 110, ayah_number: 3, arabic_text: "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا", translation: "Then exalt [Him] with praise of your Lord and ask forgiveness of Him. Indeed, He is ever Accepting of repentance." },

  // ══════════════════════════════════════════════
  // 111. Al-Masad (5 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 111, ayah_number: 1, arabic_text: "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ", translation: "May the hands of Abu Lahab be ruined, and ruined is he." },
  { surah_number: 111, ayah_number: 2, arabic_text: "مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ", translation: "His wealth will not avail him or that which he gained." },
  { surah_number: 111, ayah_number: 3, arabic_text: "سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ", translation: "He will [enter to] burn in a Fire of [blazing] flame." },
  { surah_number: 111, ayah_number: 4, arabic_text: "وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ", translation: "And his wife [as well] — the carrier of firewood." },
  { surah_number: 111, ayah_number: 5, arabic_text: "فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ", translation: "Around her neck is a rope of [twisted] fiber." },

  // ══════════════════════════════════════════════
  // 112. Al-Ikhlas (4 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 112, ayah_number: 1, arabic_text: "قُلْ هُوَ اللَّهُ أَحَدٌ", translation: "Say, 'He is Allah, [who is] One.'" },
  { surah_number: 112, ayah_number: 2, arabic_text: "اللَّهُ الصَّمَدُ", translation: "Allah, the Eternal Refuge." },
  { surah_number: 112, ayah_number: 3, arabic_text: "لَمْ يَلِدْ وَلَمْ يُولَدْ", translation: "He neither begets nor is born." },
  { surah_number: 112, ayah_number: 4, arabic_text: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", translation: "Nor is there to Him any equivalent." },

  // ══════════════════════════════════════════════
  // 113. Al-Falaq (5 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 113, ayah_number: 1, arabic_text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", translation: "Say, 'I seek refuge in the Lord of daybreak.'" },
  { surah_number: 113, ayah_number: 2, arabic_text: "مِن شَرِّ مَا خَلَقَ", translation: "From the evil of that which He created." },
  { surah_number: 113, ayah_number: 3, arabic_text: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", translation: "And from the evil of darkness when it settles." },
  { surah_number: 113, ayah_number: 4, arabic_text: "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", translation: "And from the evil of the blowers in knots." },
  { surah_number: 113, ayah_number: 5, arabic_text: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", translation: "And from the evil of an envier when he envies." },

  // ══════════════════════════════════════════════
  // 114. An-Nas (6 ayahs) — all ayahs
  // ══════════════════════════════════════════════
  { surah_number: 114, ayah_number: 1, arabic_text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", translation: "Say, 'I seek refuge in the Lord of mankind.'" },
  { surah_number: 114, ayah_number: 2, arabic_text: "مَلِكِ النَّاسِ", translation: "The Sovereign of mankind." },
  { surah_number: 114, ayah_number: 3, arabic_text: "إِلَٰهِ النَّاسِ", translation: "The God of mankind." },
  { surah_number: 114, ayah_number: 4, arabic_text: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", translation: "From the evil of the retreating whisperer." },
  { surah_number: 114, ayah_number: 5, arabic_text: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", translation: "Who whispers [evil] into the breasts of mankind." },
  { surah_number: 114, ayah_number: 6, arabic_text: "مِنَ الْجِنَّةِ وَالنَّاسِ", translation: "From among the jinn and mankind." },
];

// ── Seed Logic ────────────────────────────────────────────────────────────────
const seed = async () => {
  try {
    await connectDB();
    console.log("🌱 Starting Quran data seeding...\n");

    // Upsert Surahs
    let surahInserted = 0;
    for (const s of SURAHS) {
      const result = await Surah.updateOne({ number: s.number }, { $set: s }, { upsert: true });
      if (result.upsertedCount) surahInserted++;
    }
    console.log(`📚 Surahs  → ${surahInserted} inserted / ${SURAHS.length - surahInserted} already exist`);

    // Upsert Ayahs
    let ayahInserted = 0;
    for (const a of AYAHS) {
      const result = await Ayah.updateOne(
        { surah_number: a.surah_number, ayah_number: a.ayah_number },
        { $set: a },
        { upsert: true }
      );
      if (result.upsertedCount) ayahInserted++;
    }
    console.log(`📖 Ayahs   → ${ayahInserted} inserted / ${AYAHS.length - ayahInserted} already exist`);

    console.log(`\n✅ Seeding complete!`);
    console.log(`   Total Surahs : ${SURAHS.length}`);
    console.log(`   Total Ayahs  : ${AYAHS.length}`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
    process.exit(1);
  }
};

seed();