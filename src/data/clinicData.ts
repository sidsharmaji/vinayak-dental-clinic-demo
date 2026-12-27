export type Lang = 'en' | 'hi';

export interface Branch {
  id: 'imlipara' | 'torwa' | 'tifra';
  name: { en: string; hi: string };
  badge: { en: string; hi: string };
  address: { en: string; hi: string };
  landmark: { en: string; hi: string };
  hours: { en: string; hi: string };
  sundayNote: { en: string; hi: string };
  focus: { en: string[]; hi: string[] };
  mapQuery: string;
}

export interface Treatment {
  id: string;
  title: { en: string; hi: string };
  shortTag: { en: string; hi: string };
  summary: { en: string; hi: string };
  visits: { en: string; hi: string };
  comfort: { en: string; hi: string };
  recommendedBranch: Branch['id'];
}

export interface FaqItem {
  id: string;
  q: { en: string; hi: string };
  a: { en: string; hi: string };
}

export interface ReviewItem {
  id: string;
  branch: { en: string; hi: string };
  treatment: { en: string; hi: string };
  quote: { en: string; hi: string };
  rating: number;
}

export const CLINIC_PHONE = '9039730707';
export const CLINIC_PHONE_DISPLAY = '+91 90397 30707';
export const WHATSAPP_NUMBER = '919039730707';

export const BRANCHES: Branch[] = [
  {
    id: 'imlipara',
    name: {
      en: 'Imlipara Main Branch',
      hi: 'इमलीपारा मुख्य शाखा',
    },
    badge: {
      en: 'Braces & Aligner Center',
      hi: 'ब्रेसेस एवं अलाइनर सेंटर',
    },
    address: {
      en: 'Imlipara Main Road, Old Bus Stand, Bilaspur 495001',
      hi: 'इमलीपारा मेन रोड, पुराना बस स्टैंड, बिलासपुर 495001',
    },
    landmark: {
      en: 'Near Muslim Sarai & Vegus Hospital',
      hi: 'मुस्लिम सराय एवं वेगस हॉस्पिटल के पास',
    },
    hours: {
      en: 'Mon–Sat: 10:00 AM – 8:00 PM',
      hi: 'सोम–शनि: सुबह 10:00 – रात 8:00',
    },
    sundayNote: {
      en: 'Sun: 10:00 AM – 1:00 PM',
      hi: 'रविवार: सुबह 10:00 – दोपहर 1:00',
    },
    focus: {
      en: ['Clear Aligners', 'Braces', 'Kids Dentistry', 'Smile Makeover'],
      hi: ['क्लियर अलाइनर्स', 'ब्रेसेस', 'बच्चों के दांत', 'स्माइल मेकओवर'],
    },
    mapQuery: 'Vinayak+Dental+Clinic+Imlipara+Main+Road+Bilaspur+Chhattisgarh',
  },
  {
    id: 'torwa',
    name: {
      en: 'Torwa Branch',
      hi: 'तोरवा शाखा',
    },
    badge: {
      en: 'Family & Surgical Care',
      hi: 'फैमिली एवं सर्जिकल केयर',
    },
    address: {
      en: 'Torwa Main Road, Telephone Exchange Rd, Bilaspur 495001',
      hi: 'तोरवा मेन रोड, टेलीफोन एक्सचेंज रोड, बिलासपुर 495001',
    },
    landmark: {
      en: 'Opposite Pendalwar Hospital',
      hi: 'पेंदलवार हॉस्पिटल के सामने',
    },
    hours: {
      en: 'Mon–Sat: 10:00 AM – 8:00 PM',
      hi: 'सोम–शनि: सुबह 10:00 – रात 8:00',
    },
    sundayNote: {
      en: 'Sun: Confirm via WhatsApp',
      hi: 'रविवार: WhatsApp पर समय कन्फर्म करें',
    },
    focus: {
      en: ['Painless RCT', 'Dental Implants', 'Gum Treatment', 'Laser Care'],
      hi: ['पेनलेस RCT', 'डेंटल इम्प्लांट्स', 'मसूड़ों का इलाज', 'लेज़र केयर'],
    },
    mapQuery: 'Vinayak+Dental+Clinic+Opposite+Pendalwar+Hospital+Torwa+Bilaspur',
  },
  {
    id: 'tifra',
    name: {
      en: 'Tifra Branch',
      hi: 'तिफरा शाखा',
    },
    badge: {
      en: 'Diagnostics & Digital X-Ray',
      hi: 'डायग्नोस्टिक्स एवं डिजिटल X-Ray',
    },
    address: {
      en: 'Shop 9, Sai Complex, Main Road, Tifra, Bilaspur 495004',
      hi: 'शॉप 9, साई कॉम्प्लेक्स, मेन रोड, तिफरा, बिलासपुर 495004',
    },
    landmark: {
      en: 'Near United Bank of India',
      hi: 'यूनाइटेड बैंक ऑफ इंडिया के पास',
    },
    hours: {
      en: 'Mon–Sat: 10:00 AM – 8:00 PM',
      hi: 'सोम–शनि: सुबह 10:00 – रात 8:00',
    },
    sundayNote: {
      en: 'Sun: Confirm via WhatsApp',
      hi: 'रविवार: WhatsApp पर समय कन्फर्म करें',
    },
    focus: {
      en: ['Digital X-Ray', 'RCT & Caps', 'Dental Implants', 'Scaling'],
      hi: ['डिजिटल X-Ray', 'RCT एवं कैप', 'इम्प्लांट्स', 'सफाई (स्केलिंग)'],
    },
    mapQuery: 'Vinayak+Dental+Clinic+Sai+Complex+Tifra+Bilaspur+Chhattisgarh',
  },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'aligners',
    title: {
      en: 'Clear Aligners & Braces',
      hi: 'क्लियर अलाइनर्स एवं ब्रेसेस',
    },
    shortTag: {
      en: 'Orthodontics',
      hi: 'ऑर्थोडॉन्टिक्स',
    },
    summary: {
      en: 'Removable invisible aligner trays and modern metal or ceramic braces tailored to straighten teeth gaps, crowding, and bite alignment.',
      hi: 'दांतों के गैप, टेढ़े-मेढ़े दांतों और बाइट को सही करने के लिए इनविज़िबल अलाइनर्स और आधुनिक मेटल/सेरेमिक ब्रेसेस।',
    },
    visits: {
      en: 'Monthly check-ins · 6–18 mo plan',
      hi: 'मासिक चेकअप · 6–18 माह प्लान',
    },
    comfort: {
      en: 'Digital scan & gentle adjustments',
      hi: 'डिजिटल स्कैन एवं आरामदायक प्रक्रिया',
    },
    recommendedBranch: 'imlipara',
  },
  {
    id: 'rct',
    title: {
      en: 'Painless Root Canal & Caps',
      hi: 'पेनलेस रूट कैनाल (RCT) एवं कैप',
    },
    shortTag: {
      en: 'Endodontics',
      hi: 'एंडोडॉन्टिक्स',
    },
    summary: {
      en: 'Gentle infection relief designed to save your natural tooth, followed by precision zirconia or porcelain crowns built to blend naturally.',
      hi: 'प्राकृतिक दांत को बचाने के लिए बिना दर्द के रूट कैनाल और नैचुरल लुक वाले ज़िरकोनिया/सेरेमिक कैप।',
    },
    visits: {
      en: '1–2 sittings typically',
      hi: 'आमतौर पर 1–2 विज़िट',
    },
    comfort: {
      en: 'Local anesthesia, calm pace',
      hi: 'लोकल एनेस्थीसिया के साथ आरामदायक इलाज',
    },
    recommendedBranch: 'torwa',
  },
  {
    id: 'implants',
    title: {
      en: 'Dental Implants & Bridges',
      hi: 'डेंटल इम्प्लांट्स एवं ब्रिज',
    },
    shortTag: {
      en: 'Restoration',
      hi: 'दांत प्रत्यारोपण',
    },
    summary: {
      en: 'Permanent, natural-feeling replacements for single or multiple missing teeth so you can chew comfortably and smile with confidence.',
      hi: 'एक या एक से अधिक गायब दांतों के लिए स्थायी और नैचुरल फील वाले इम्प्लांट्स, ताकि खाना और मुस्कुराना आसान हो।',
    },
    visits: {
      en: 'Planned over 2–3 phases',
      hi: '2–3 चरणों में योजनाबद्ध इलाज',
    },
    comfort: {
      en: 'Guided placement & X-ray check',
      hi: 'डिजिटल X-Ray गाइडेड प्लेसमेंट',
    },
    recommendedBranch: 'torwa',
  },
  {
    id: 'laser',
    title: {
      en: 'Laser Dentistry & Gum Care',
      hi: 'लेज़र डेंटिस्ट्री एवं मसूड़ों का इलाज',
    },
    shortTag: {
      en: 'Periodontics',
      hi: 'पेरियोडॉन्टिक्स',
    },
    summary: {
      en: 'Targeted care for bleeding gums, sensitivity, and minor gum contouring using modern laser protocols with minimal post-visit discomfort.',
      hi: 'मसूड़ों से खून आना, झनझनाहट और गम शेपिंग के लिए आधुनिक लेज़र तकनीक — कम तकलीफ और तेज़ रिकवरी।',
    },
    visits: {
      en: 'Single outpatient session',
      hi: 'अक्सर एक ही विज़िट में',
    },
    comfort: {
      en: 'Minimal bleeding & faster healing',
      hi: 'न के बराबर ब्लीडिंग व तेज़ रिकवरी',
    },
    recommendedBranch: 'torwa',
  },
  {
    id: 'surgery',
    title: {
      en: 'Digital X-Ray & Oral Surgery',
      hi: 'डिजिटल X-Ray एवं ओरल सर्जरी',
    },
    shortTag: {
      en: 'Diagnostics',
      hi: 'डायग्नोस्टिक्स',
    },
    summary: {
      en: 'Low-dose digital dental imaging, wisdom tooth care, and orthognathic jaw consultations explained clearly before any procedure begins.',
      hi: 'लो-डोज़ डिजिटल दांतों का X-Ray, अक्ल दाढ़ का इलाज और जबड़े की सर्जरी से जुड़ा स्पष्ट परामर्श।',
    },
    visits: {
      en: 'Same-day imaging & plan',
      hi: 'उसी दिन X-Ray और रिपोर्ट',
    },
    comfort: {
      en: 'Clear step-by-step explanation',
      hi: 'इलाज से पहले हर कदम की स्पष्ट जानकारी',
    },
    recommendedBranch: 'tifra',
  },
  {
    id: 'kids',
    title: {
      en: 'Kids Dentistry & Family Care',
      hi: 'बच्चों के दांत एवं फैमिली केयर',
    },
    shortTag: {
      en: 'Paedodontics',
      hi: 'बाल दंत चिकित्सा',
    },
    summary: {
      en: 'Patient, friendly checkups for children alongside preventive cleaning, fluoride care, and routine scaling for the whole Bilaspur family.',
      hi: 'बच्चों के लिए दोस्ताना और धैर्यपूर्ण जांच के साथ पूरे परिवार के लिए सफाई, फिलिंग और नियमित देखभाल।',
    },
    visits: {
      en: '30 min preventive checkup',
      hi: '30 मिनट का सरल चेकअप',
    },
    comfort: {
      en: 'Gentle, fear-free environment',
      hi: 'बच्चों के लिए भय-मुक्त माहौल',
    },
    recommendedBranch: 'imlipara',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    branch: { en: 'Tifra Branch', hi: 'तिफरा शाखा' },
    treatment: { en: 'Root Canal & Cap', hi: 'रूट कैनाल व कैप' },
    quote: {
      en: 'Painless treatment, especially root canal and cap installation. Hygienic clinic with modern equipment and very reasonable charges compared to other clinics in Bilaspur.',
      hi: 'रूट कैनाल और कैप लगाने की प्रक्रिया पूरी तरह आरामदायक और बिना दर्द के रही। साफ-सुथरा क्लिनिक, आधुनिक उपकरण और बिलासपुर के अन्य क्लिनिकों की तुलना में वाजिब खर्च।',
    },
    rating: 5,
  },
  {
    id: 'rev-2',
    branch: { en: 'Imlipara Main Branch', hi: 'इमलीपारा मुख्य शाखा' },
    treatment: { en: 'Consultation & Care', hi: 'परामर्श एवं उपचार' },
    quote: {
      en: 'The doctors explain every problem patiently before starting treatment. Staff are polite and welcoming, and appointments run on time with minimal waiting.',
      hi: 'इलाज शुरू करने से पहले डॉक्टर हर समस्या को बहुत धैर्य और सरल तरीके से समझाते हैं। स्टाफ का व्यवहार विनम्र है और बहुत कम इंतजार करना पड़ता है।',
    },
    rating: 5,
  },
  {
    id: 'rev-3',
    branch: { en: 'Torwa Branch', hi: 'तोरवा शाखा' },
    treatment: { en: 'Family Dental Visit', hi: 'फैमिली डेंटल विज़िट' },
    quote: {
      en: 'Clean operatory rooms, well-organized service, and reassuring care for patients who feel nervous about visiting a dentist.',
      hi: 'पूरी तरह स्वच्छ कमरा, सुव्यवस्थित सेवा और उन मरीजों के लिए बेहद भरोसेमंद देखभाल जिन्हें डेंटिस्ट के पास जाने से डर लगता है।',
    },
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    q: {
      en: 'What is the consultation fee and how do I book?',
      hi: 'परामर्श (कंसल्टेशन) फीस कितनी है और अपॉइंटमेंट कैसे बुक करें?',
    },
    a: {
      en: 'Routine consultations typically start around ₹300 (may vary slightly by branch or specialist X-ray needs). You can select your preferred Bilaspur branch and send a quick WhatsApp booking request right from this page.',
      hi: 'सामान्य परामर्श फीस लगभग ₹300 से शुरू होती है (शाखा या डिजिटल X-Ray की आवश्यकता के अनुसार थोड़ी भिन्न हो सकती है)। आप यहीं से अपनी पसंदीदा शाखा चुनकर WhatsApp पर स्लॉट रिक्वेस्ट भेज सकते हैं।',
    },
  },
  {
    id: 'faq-2',
    q: {
      en: 'Is the clinic open on Sundays?',
      hi: 'क्या रविवार को क्लिनिक खुला रहता है?',
    },
    a: {
      en: 'Yes — the Imlipara Main Branch is open Sundays from 10:00 AM to 1:00 PM. For Sunday availability at Torwa or Tifra, please confirm on WhatsApp or call 90397 30707 before visiting.',
      hi: 'जी हां — इमलीपारा मुख्य शाखा रविवार को सुबह 10:00 से दोपहर 1:00 बजे तक खुली रहती है। तोरवा या तिफरा शाखा में रविवार के समय के लिए आने से पहले WhatsApp या 90397 30707 पर कन्फर्म कर लें।',
    },
  },
  {
    id: 'faq-3',
    q: {
      en: 'Should I choose Clear Aligners or traditional Braces?',
      hi: 'क्लियर अलाइनर्स और पारंपरिक ब्रेसेस में से क्या बेहतर है?',
    },
    a: {
      en: 'Clear aligners are nearly invisible and removable while eating, making them popular with college students and working professionals. Braces remain ideal for complex bite corrections. A short evaluation at our Imlipara Center helps decide what fits your smile and budget.',
      hi: 'क्लियर अलाइनर्स लगभग अदृश्य होते हैं और खाना खाते समय निकाले जा सकते हैं — छात्रों व कामकाजी लोगों की पहली पसंद। जटिल मामलों में ब्रेसेस भी बेहतर होते हैं। इमलीपारा सेंटर पर जांच के बाद सही विकल्प तय किया जाता है।',
    },
  },
  {
    id: 'faq-4',
    q: {
      en: 'Does a Root Canal Treatment (RCT) hurt?',
      hi: 'क्या रूट कैनाल (RCT) में दर्द होता है?',
    },
    a: {
      en: 'With modern local anesthesia and gentle pacing, most patients feel only light pressure — not sharp pain. Our team checks your comfort at every step and talks you through aftercare clearly.',
      hi: 'आधुनिक लोकल एनेस्थीसिया और आरामदायक प्रक्रिया के साथ अधिकतर मरीजों को तेज़ दर्द नहीं होता। हमारे डॉक्टर हर चरण पर आपके आराम का ध्यान रखते हैं।',
    },
  },
  {
    id: 'faq-5',
    q: {
      en: 'Which branch should I visit for Digital Dental X-Ray?',
      hi: 'डिजिटल डेंटल X-Ray के लिए किस शाखा में जाएं?',
    },
    a: {
      en: 'Digital Dental X-Ray diagnostics are available at the Tifra Branch (Sai Complex, Main Road) as well as coordinated seamlessly across Imlipara and Torwa consultations.',
      hi: 'तिफरा शाखा (साई कॉम्प्लेक्स, मेन रोड) पर डिजिटल डेंटल X-Ray की सुविधा उपलब्ध है, और इमलीपारा व तोरवा परामर्श के साथ भी इसे आसानी से समन्वित किया जाता है।',
    },
  },
  {
    id: 'faq-6',
    q: {
      en: 'Do you offer treatment for children and senior patients?',
      hi: 'क्या बच्चों और बुजुर्गों दोनों के लिए इलाज उपलब्ध है?',
    },
    a: {
      en: 'Yes. We welcome children for gentle paedodontic checkups and cavity care, as well as adults and seniors for crowns, bleeding gum treatment, dentures, and dental implants.',
      hi: 'जी हां। बच्चों के लिए भय-मुक्त जांच व कैविटी केयर के साथ-साथ वयस्कों और बुजुर्गों के लिए कैप, मसूड़ों का इलाज, डेंचर और डेंटल इम्प्लांट्स उपलब्ध हैं।',
    },
  },
];

export const ASSISTANT_PROMPTS = [
  {
    id: 'timings',
    label: { en: 'Sunday timings?', hi: 'रविवार का समय?' },
    answer: {
      en: 'Imlipara Main Branch: Sun 10:00 AM – 1:00 PM. Mon–Sat: 10:00 AM – 8:00 PM across all 3 Bilaspur branches.',
      hi: 'इमलीपारा मुख्य शाखा: रविवार सुबह 10:00 – दोपहर 1:00। सोम–शनि: तीनों शाखाएं सुबह 10:00 – रात 8:00 बजे तक खुली रहती हैं।',
    },
  },
  {
    id: 'fee',
    label: { en: 'Checkup fee?', hi: 'चेकअप फीस?' },
    answer: {
      en: 'Typical consultation starts around ₹300. Exact treatment estimates (Aligners, RCT, Implants) are shared transparently after examination.',
      hi: 'सामान्य परामर्श फीस लगभग ₹300 से शुरू होती है। अलाइनर्स, RCT या इम्प्लांट का सटीक खर्च जांच के बाद स्पष्ट बताया जाता है।',
    },
  },
  {
    id: 'locations',
    label: { en: 'All 3 branches', hi: 'तीनों शाखाओं के पते' },
    answer: {
      en: '1) Imlipara Main Rd (Old Bus Stand) · 2) Torwa Main Rd (Opp. Pendalwar Hospital) · 3) Tifra Main Rd (Sai Complex, Shop 9).',
      hi: '1) इमलीपारा मेन रोड (पुराना बस स्टैंड) · 2) तोरवा मेन रोड (पेंदलवार हॉस्पिटल के सामने) · 3) तिफरा मेन रोड (साई कॉम्प्लेक्स, शॉप 9)।',
    },
  },
  {
    id: 'pain',
    label: { en: 'Sudden tooth pain?', hi: 'अचानक दांत दर्द?' },
    answer: {
      en: 'For urgent pain or swelling, call +91 90397 30707 directly or tap "Book Appointment" to request a priority same-day slot.',
      hi: 'तेज़ दर्द या सूजन के लिए सीधे +91 90397 30707 पर कॉल करें या "अपॉइंटमेंट बुक करें" दबाकर आज का प्रायोरिटी स्लॉट मांगें।',
    },
  },
];
