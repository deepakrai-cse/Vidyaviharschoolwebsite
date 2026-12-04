export interface BilingualText {
  en: string;
  hi: string;
}

export interface PhotoAsset {
  id: string;
  src: string;
  category: 'campus' | 'academics' | 'events' | 'identity';
  title: BilingualText;
  caption: BilingualText;
  aspectHint: 'landscape' | 'portrait' | 'square';
}

export const SCHOOL_ASSETS = {
  logo: '/assets/aistudio/download_fce65d04.jpeg',
  assemblyAerial: '/assets/aistudio/images_cba69b4e.jpeg',
  campusCourtyard: '/assets/aistudio/images__1__e78f9772.jpeg',
  entranceGate: '/assets/aistudio/images__4__dfb7bf1e.jpeg',
  classroom: '/assets/aistudio/images__3__63032ed3.jpeg',
  quizSmartClass: '/assets/aistudio/images__5__468a9bd4.jpeg',
  founderPavilion: '/assets/aistudio/images__2__f4540b46.jpeg',
} as const;

export const SCHOOL_IDENTITY = {
  name: {
    en: 'Vidya Vihar Inter College',
    hi: 'विद्या विहार इण्टर कॉलेज',
  },
  shortName: {
    en: 'VVIC Varanasi',
    hi: 'विद्या विहार, वाराणसी',
  },
  mottoSanskrit: 'विद्या ददाति विनयम्',
  mottoMeaning: {
    en: 'Knowledge Bestows Humility',
    hi: 'विद्या विनम्रता प्रदान करती है',
  },
  tagline: {
    en: 'Education Today, Success Tomorrow.',
    hi: 'आज की शिक्षा, कल की सफलता।',
  },
  welcome: {
    en: 'Welcome to Vidya Vihar Inter College',
    hi: 'विद्या विहार इण्टर कॉलेज में आपका स्वागत है',
  },
  address: {
    en: 'Salarpur / Rasoolgarh (Chiraigaon Block), Varanasi, Uttar Pradesh – 221007 / 221112, India',
    hi: 'सलारपुर / रसूलगढ़ (चिरईगाँव ब्लॉक), वाराणसी, उत्तर प्रदेश – 221007 / 221112, भारत',
  },
  pinCode: '221007 / 221112',
  establishedYear: '1977',
  udiseCode: '09670711701',
  schoolType: {
    en: 'Co-educational · Government-Aided / Private-Aided School',
    hi: 'सह-शिक्षा (Co-educational) · शासकीय सहायता प्राप्त / अनुदानित विद्यालय',
  },
  classesAndMedium: {
    en: 'Grades 6 – 12 · Hindi Primary Medium',
    hi: 'कक्षा 6 से 12 · मुख्य शिक्षण माध्यम: हिंदी',
  },
  affiliationBoard: {
    en: 'Affiliated with the Uttar Pradesh Board of School Education (UPMSP) · UDISE: 09670711701',
    hi: 'उत्तर प्रदेश माध्यमिक शिक्षा परिषद (UP Board) से संबद्ध · UDISE: 09670711701',
  },
  phone: '+91 99185 90640',
  phoneHref: 'tel:+919918590640',
  officeHours: {
    en: 'Monday – Saturday · 08:00 AM to 02:00 PM',
    hi: 'सोमवार – शनिवार · प्रातः 08:00 से अपराह्न 02:00 बजे तक',
  },
  emailPlaceholder: 'office@[vidyaviharvaranasi].edu.in',
};

export const GALLERY_PHOTOS: PhotoAsset[] = [
  {
    id: 'campus-assembly',
    src: SCHOOL_ASSETS.assemblyAerial,
    category: 'campus',
    title: {
      en: 'Morning Assembly & Academic Block',
      hi: 'प्रातःकालीन प्रार्थना सभा एवं मुख्य भवन',
    },
    caption: {
      en: 'Students assembled in disciplined rows across the main courtyard in front of the three-storey academic building.',
      hi: 'मुख्य तीन-मंजिला शैक्षणिक भवन के प्रांगण में अनुशासित पंक्तियों में एकत्रित छात्र-छात्राएं।',
    },
    aspectHint: 'portrait',
  },
  {
    id: 'campus-courtyard',
    src: SCHOOL_ASSETS.campusCourtyard,
    category: 'events',
    title: {
      en: 'Campus Courtyard Gathering',
      hi: 'विद्यालय प्रांगण समारोह एवं छात्र समागम',
    },
    caption: {
      en: 'Students seated in the open courtyard surrounded by the main academic wings and shaded trees during a school event.',
      hi: 'विद्यालय कार्यक्रम के दौरान मुख्य भवन एवं छायादार वृक्षों के मध्य प्रांगण में बैठे विद्यार्थी।',
    },
    aspectHint: 'square',
  },
  {
    id: 'entrance-gate',
    src: SCHOOL_ASSETS.entranceGate,
    category: 'campus',
    title: {
      en: 'Main Entrance & Admission Notice Gate',
      hi: 'मुख्य प्रवेश द्वार एवं प्रवेश सूचना पट्ट',
    },
    caption: {
      en: 'The main iron entrance gate of Vidya Vihar Inter College displaying official admission notices for Classes 8, 9, and 11.',
      hi: 'कक्षा 8, 9 एवं 11 के प्रवेश सूचना पट्ट के साथ विद्या विहार इण्टर कॉलेज का मुख्य प्रवेश द्वार।',
    },
    aspectHint: 'square',
  },
  {
    id: 'classroom-session',
    src: SCHOOL_ASSETS.classroom,
    category: 'academics',
    title: {
      en: 'Classroom Instruction & Desk Seating',
      hi: 'कक्षा शिक्षण एवं नियमित अध्ययन सत्र',
    },
    caption: {
      en: 'Bright, ventilated classroom with individual wooden desks, blackboard instruction, and attentive student participation.',
      hi: 'हवादार एवं प्रकाशयुक्त कक्षा-कक्ष में श्यामपट्ट शिक्षण और एकाग्रचित्त अध्ययन करते विद्यार्थी।',
    },
    aspectHint: 'landscape',
  },
  {
    id: 'quiz-contest',
    src: SCHOOL_ASSETS.quizSmartClass,
    category: 'events',
    title: {
      en: 'Akashvani 90 Years Quiz Contest & Smart Board',
      hi: 'आकाशवाणी के 90 वर्ष प्रश्नोत्तरी प्रतियोगिता एवं स्मार्ट क्लास',
    },
    caption: {
      en: 'Faculty members and students gathered in front of the digital interactive board beneath the Salharpur, Varanasi college banner.',
      hi: 'सलारपुर, वाराणसी कॉलेज बैनर के नीचे डिजिटल स्मार्ट बोर्ड के समक्ष शिक्षकगण एवं प्रतिभागी विद्यार्थी।',
    },
    aspectHint: 'square',
  },
  {
    id: 'founder-pavilion',
    src: SCHOOL_ASSETS.founderPavilion,
    category: 'campus',
    title: {
      en: 'Founder Memorial Pavilion',
      hi: 'संस्थापक स्मृति मंडप एवं उद्यान',
    },
    caption: {
      en: 'Serene memorial pavilion inside the campus courtyard honoring the founding values and heritage of the institution.',
      hi: 'संस्था के मूल्यों और परंपरा को समर्पित विद्यालय प्रांगण स्थित शांत संस्थापक स्मृति मंडप।',
    },
    aspectHint: 'square',
  },
  {
    id: 'school-crest',
    src: SCHOOL_ASSETS.logo,
    category: 'identity',
    title: {
      en: 'Official Vidya Vihar Inter College Emblem',
      hi: 'विद्या विहार इण्टर कॉलेज का आधिकारिक प्रतीक चिह्न',
    },
    caption: {
      en: 'The official emblem featuring the motto "Vidya Dadati Vinayam" (Knowledge Bestows Humility) framed by green laurel leaves.',
      hi: '"विद्या ददाति विनयम्" ध्येय वाक्य तथा हरित पल्लवों से सुशोभित विद्यालय का आधिकारिक प्रतीक चिह्न।',
    },
    aspectHint: 'square',
  },
];

export interface NoticeItem {
  id: string;
  date: BilingualText;
  category: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  isHighlighted?: boolean;
}

export const NOTICES: NoticeItem[] = [
  {
    id: 'admission-notice-8-9-11',
    date: { en: 'Academic Session Notice', hi: 'शैक्षणिक सत्र सूचना' },
    category: { en: 'Admissions', hi: 'प्रवेश सूचना' },
    title: {
      en: 'Admission Enquiry & Registration Open for Classes 8, 9 & 11',
      hi: 'कक्षा 8, 9 एवं 11 में प्रवेश हेतु आवेदन एवं पंजीकरण प्रारंभ',
    },
    summary: {
      en: 'As displayed at the main college entrance gate, admission forms and prospectus enquiries are received at the school office during working hours. Exact session dates are announced on the campus notice board.',
      hi: 'विद्यालय के मुख्य प्रवेश द्वार पर प्रदर्शित सूचना के अनुसार कक्षा 8, 9 एवं 11 के प्रवेश फॉर्म कार्य दिवसों में कार्यालय से प्राप्त व जमा किए जा सकते हैं।',
    },
    isHighlighted: true,
  },
  {
    id: 'akashvani-quiz-event',
    date: { en: 'Co-Curricular Highlight', hi: 'सह-पाठ्यक्रम गतिविधि' },
    category: { en: 'Academic Event', hi: 'शैक्षणिक आयोजन' },
    title: {
      en: 'Akashvani 90 Years Quiz Contest Participation on Digital Smart Board',
      hi: 'डिजिटल स्मार्ट बोर्ड पर आकाशवाणी के 90 वर्ष प्रश्नोत्तरी प्रतियोगिता',
    },
    summary: {
      en: 'Students and faculty actively engaged in the Akashvani 90th Anniversary Quiz Contest conducted via the college interactive digital display board.',
      hi: 'विद्यालय के डिजिटल इंटरैक्टिव बोर्ड के माध्यम से शिक्षकगण एवं विद्यार्थियों ने आकाशवाणी के 90 वर्ष प्रश्नोत्तरी प्रतियोगिता में उत्साहपूर्वक भाग लिया।',
    },
  },
  {
    id: 'morning-assembly-discipline',
    date: { en: 'Campus Routine', hi: 'दैनिक विद्यालय अनुशासन' },
    category: { en: 'General Circular', hi: 'सामान्य परिपत्र' },
    title: {
      en: 'Morning Prayer Assembly & Uniform Guidelines',
      hi: 'प्रातःकालीन प्रार्थना सभा एवं विद्यालय गणवेश निर्देश',
    },
    summary: {
      en: 'All students must arrive in proper school uniform before the morning assembly bell. Attendance and daily thought-for-the-day sessions are conducted in the main courtyard.',
      hi: 'सभी विद्यार्थियों से अपेक्षा है कि वे प्रातःकालीन प्रार्थना सभा की घंटी से पूर्व निर्धारित गणवेश में विद्यालय प्रांगण में उपस्थित हों।',
    },
  },
  {
    id: 'office-records-notice',
    date: { en: 'Administration', hi: 'प्रशासनिक सूचना' },
    category: { en: 'Office Update', hi: 'कार्यालय अद्यतन' },
    title: {
      en: 'Transfer Certificate (TC) & Document Verification Schedule',
      hi: 'स्थानांतरण प्रमाणपत्र (TC) एवं अभिलेख सत्यापन समय-सारिणी',
    },
    summary: {
      en: 'Parents seeking Transfer Certificates, character certificates, or academic record verification may visit the administrative desk Monday through Saturday.',
      hi: 'स्थानांतरण प्रमाणपत्र, चरित्र प्रमाणपत्र अथवा अभिलेख सत्यापन हेतु अभिभावक सोमवार से शनिवार कार्यालय समय में संपर्क कर सकते हैं।',
    },
  },
];

export interface AcademicWing {
  id: string;
  level: BilingualText;
  classes: BilingualText;
  focus: BilingualText;
  subjects: BilingualText[];
}

export const ACADEMIC_WINGS: AcademicWing[] = [
  {
    id: 'primary-middle',
    level: { en: 'Foundational & Middle Section', hi: 'आधारभूत एवं माध्यमिक स्तर' },
    classes: { en: 'Classes VI – VIII (Including Class VIII Entry)', hi: 'कक्षा 6 से 8 (कक्षा 8 प्रवेश सहित)' },
    focus: {
      en: 'Strong grounding in Hindi, English, Mathematics, General Science, and Social Studies with regular classroom writing and oral practice.',
      hi: 'हिंदी, अंग्रेजी, गणित, सामान्य विज्ञान एवं सामाजिक अध्ययन में सुदृढ़ नींव तथा नियमित लेखन व मौखिक अभ्यास।',
    },
    subjects: [
      { en: 'Hindi & Sanskrit', hi: 'हिंदी एवं संस्कृत' },
      { en: 'English Language', hi: 'अंग्रेजी भाषा' },
      { en: 'Mathematics', hi: 'गणित' },
      { en: 'Science & Social Studies', hi: 'विज्ञान एवं सामाजिक विज्ञान' },
    ],
  },
  {
    id: 'high-school',
    level: { en: 'Secondary (High School)', hi: 'हाईस्कूल स्तर' },
    classes: { en: 'Classes IX – X', hi: 'कक्षा 9 एवं 10' },
    focus: {
      en: 'Structured board-oriented preparation fostering analytical problem-solving, regular unit assessments, and disciplined study habits.',
      hi: 'बोर्ड परीक्षा केंद्रित व्यवस्थित शिक्षण, नियमित इकाई परीक्षण तथा तार्किक एवं विश्लेषणात्मक क्षमता का विकास।',
    },
    subjects: [
      { en: 'Hindi & English', hi: 'हिंदी एवं अंग्रेजी' },
      { en: 'Mathematics', hi: 'गणित' },
      { en: 'General Science', hi: 'विज्ञान' },
      { en: 'Social Science & Drawing / Computer [As Applicable]', hi: 'सामाजिक विज्ञान एवं कला / कंप्यूटर [नियमानुसार]' },
    ],
  },
  {
    id: 'intermediate',
    level: { en: 'Senior Secondary (Intermediate)', hi: 'इण्टरमीडिएट स्तर' },
    classes: { en: 'Classes XI – XII', hi: 'कक्षा 11 एवं 12' },
    focus: {
      en: 'Subject-specialized streams preparing learners for Intermediate Board Examinations and higher university education.',
      hi: 'इण्टरमीडिएट बोर्ड परीक्षा एवं उच्च शिक्षा की तैयारी हेतु विषय-विशेषज्ञ संकायवार अध्ययन।',
    },
    subjects: [
      { en: 'Science Stream [Subject Combination Placeholder]', hi: 'विज्ञान वर्ग [विषय संयोजन विवरण आरक्षित]' },
      { en: 'Humanities / Arts Stream [Subject Combination Placeholder]', hi: 'कला / मानविकी वर्ग [विषय संयोजन विवरण आरक्षित]' },
      { en: 'Commerce Stream [If Offered — Office Confirmation]', hi: 'वाणिज्य वर्ग [उपलब्धता कार्यालय से पुष्ट]' },
      { en: 'General Hindi & English', hi: 'सामान्य हिंदी एवं अंग्रेजी' },
    ],
  },
];

export interface FacilityItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  photoSrc?: string;
  verifiedNote: BilingualText;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'academic-building',
    title: {
      en: 'Three-Storey Academic Building',
      hi: 'तीन-मंजिला मुख्य शैक्षणिक भवन',
    },
    description: {
      en: 'Spacious multi-floor campus architecture with wide corridors, ventilated classrooms, and an open central courtyard.',
      hi: 'चौड़े गलियारों, हवादार कक्षाओं और खुले केंद्रीय प्रांगण से युक्त भव्य तीन-मंजिला शैक्षणिक परिसर।',
    },
    photoSrc: SCHOOL_ASSETS.campusCourtyard,
    verifiedNote: { en: 'Verified Campus Infrastructure', hi: 'वास्तविक विद्यालय परिसर' },
  },
  {
    id: 'classrooms',
    title: {
      en: 'Structured Classrooms & Seating',
      hi: 'सुव्यवस्थित कक्षा-कक्ष एवं फर्नीचर',
    },
    description: {
      en: 'Natural daylight windows, individual student desks and chairs, clear blackboard visibility, and disciplined learning spaces.',
      hi: 'प्राकृतिक प्रकाशयुक्त खिड़कियां, प्रत्येक विद्यार्थी हेतु डेस्क-कुर्सी तथा स्पष्ट श्यामपट्ट व्यवस्था।',
    },
    photoSrc: SCHOOL_ASSETS.classroom,
    verifiedNote: { en: 'Classroom Facility', hi: 'कक्षा शिक्षण सुविधा' },
  },
  {
    id: 'smart-board',
    title: {
      en: 'Interactive Digital Smart Board Room',
      hi: 'डिजिटल स्मार्ट बोर्ड कक्ष',
    },
    description: {
      en: 'Equipped with a large interactive digital display for audio-visual lessons, quiz competitions, and modern classroom presentations.',
      hi: 'दृश्य-श्रव्य शिक्षण, प्रश्नोत्तरी प्रतियोगिताओं एवं आधुनिक प्रस्तुतियों हेतु बड़े डिजिटल स्मार्ट बोर्ड की सुविधा।',
    },
    photoSrc: SCHOOL_ASSETS.quizSmartClass,
    verifiedNote: { en: 'Digital Learning Facility', hi: 'डिजिटल शिक्षण सुविधा' },
  },
  {
    id: 'assembly-ground',
    title: {
      en: 'Morning Assembly & Event Courtyard',
      hi: 'प्रार्थना सभा एवं समारोह प्रांगण',
    },
    description: {
      en: 'Large paved open-air courtyard shaded by mature trees where daily morning prayers, national observances, and student gatherings are held.',
      hi: 'हरे-भरे वृक्षों से आच्छादित विशाल प्रांगण, जहाँ दैनिक प्रार्थना सभा एवं सांस्कृतिक कार्यक्रम आयोजित होते हैं।',
    },
    photoSrc: SCHOOL_ASSETS.assemblyAerial,
    verifiedNote: { en: 'Campus Courtyard', hi: 'मुख्य प्रांगण' },
  },
  {
    id: 'founder-pavilion',
    title: {
      en: 'Founder Memorial & Green Campus Zone',
      hi: 'संस्थापक स्मृति मंडप एवं हरित परिसर',
    },
    description: {
      en: 'Dedicated memorial pavilion surrounded by manicured planters and greenery, reminding students of institutional heritage and humility.',
      hi: 'सुसज्जित पौधों और हरियाली के मध्य स्थित संस्थापक स्मृति मंडप, जो विद्यार्थियों को संस्कार व विनम्रता की प्रेरणा देता है।',
    },
    photoSrc: SCHOOL_ASSETS.founderPavilion,
    verifiedNote: { en: 'Heritage Landmark', hi: 'संस्थागत धरोहर' },
  },
  {
    id: 'secured-entrance',
    title: {
      en: 'Secured Main Entrance & Office Desk',
      hi: 'सुरक्षित मुख्य प्रवेश द्वार एवं प्रशासनिक कक्ष',
    },
    description: {
      en: 'Wrought-iron main entrance gate with prominent school signage, campus boundary wall, and dedicated visitor and parent reception support.',
      hi: 'स्पष्ट विद्यालय पट्टिका, मजबूत चारदीवारी एवं अभिभावक सहायता डेस्क सहित सुरक्षित मुख्य प्रवेश द्वार।',
    },
    photoSrc: SCHOOL_ASSETS.entranceGate,
    verifiedNote: { en: 'Campus Security & Access', hi: 'परिसर सुरक्षा एवं प्रवेश' },
  },
];

export interface FacultyRolePlaceholder {
  id: string;
  department: BilingualText;
  roleTitle: BilingualText;
  namePlaceholder: BilingualText;
  qualificationPlaceholder: BilingualText;
  note: BilingualText;
}

export const FACULTY_ROLES: FacultyRolePlaceholder[] = [
  {
    id: 'principal-role',
    department: { en: 'Administration & Leadership', hi: 'प्रशासन एवं नेतृत्व' },
    roleTitle: { en: 'Principal', hi: 'प्रधानाचार्य' },
    namePlaceholder: { en: '[Principal Name — Official Update Pending]', hi: '[प्रधानाचार्य का नाम — आधिकारिक अद्यतन लंबित]' },
    qualificationPlaceholder: { en: '[Qualifications & Experience]', hi: '[शैक्षणिक योग्यता एवं अनुभव]' },
    note: {
      en: 'Oversees academic standards, campus discipline, and parent-teacher coordination.',
      hi: 'शैक्षणिक गुणवत्ता, विद्यालय अनुशासन तथा अभिभावक-शिक्षक समन्वय का मार्गदर्शन।',
    },
  },
  {
    id: 'hindi-sanskrit',
    department: { en: 'Languages Department', hi: 'भाषा संकाय' },
    roleTitle: { en: 'Hindi & Sanskrit Faculty', hi: 'हिंदी एवं संस्कृत शिक्षक' },
    namePlaceholder: { en: '[Faculty Names — To Be Listed by School Office]', hi: '[शिक्षकगण के नाम — विद्यालय कार्यालय द्वारा अद्यतनीय]' },
    qualificationPlaceholder: { en: '[M.A. / B.Ed. / Subject Specialists]', hi: '[एम.ए. / बी.एड. / विषय विशेषज्ञ]' },
    note: {
      en: 'Guides literary comprehension, Devanagari composition, and cultural values.',
      hi: 'साहित्य बोध, देवनागरी लेखन कौशल तथा सांस्कृतिक मूल्यों का शिक्षण।',
    },
  },
  {
    id: 'english-dept',
    department: { en: 'Languages Department', hi: 'भाषा संकाय' },
    roleTitle: { en: 'English Faculty', hi: 'अंग्रेजी शिक्षक' },
    namePlaceholder: { en: '[Faculty Names — To Be Listed by School Office]', hi: '[शिक्षकगण के नाम — विद्यालय कार्यालय द्वारा अद्यतनीय]' },
    qualificationPlaceholder: { en: '[M.A. / B.Ed. / Subject Specialists]', hi: '[एम.ए. / बी.एड. / विषय विशेषज्ञ]' },
    note: {
      en: 'Develops reading fluency, grammar precision, and communication readiness.',
      hi: 'पठन दक्षता, व्याकरण शुद्धता एवं संवाद कौशल का विकास।',
    },
  },
  {
    id: 'science-math',
    department: { en: 'Science & Mathematics', hi: 'विज्ञान एवं गणित संकाय' },
    roleTitle: { en: 'Mathematics & Science Faculty', hi: 'गणित एवं विज्ञान शिक्षक' },
    namePlaceholder: { en: '[Faculty Names — To Be Listed by School Office]', hi: '[शिक्षकगण के नाम — विद्यालय कार्यालय द्वारा अद्यतनीय]' },
    qualificationPlaceholder: { en: '[M.Sc. / B.Sc. / B.Ed.]', hi: '[एम.एस.सी. / बी.एस.सी. / बी.एड.]' },
    note: {
      en: 'Fosters conceptual clarity in Physics, Chemistry, Biology, and Mathematics.',
      hi: 'भौतिकी, रसायन, जीव विज्ञान तथा गणित में अवधारणात्मक स्पष्टता का विकास।',
    },
  },
  {
    id: 'social-humanities',
    department: { en: 'Social Sciences & Humanities', hi: 'सामाजिक विज्ञान एवं मानविकी' },
    roleTitle: { en: 'History, Civics & Geography Faculty', hi: 'इतिहास, नागरिक शास्त्र एवं भूगोल शिक्षक' },
    namePlaceholder: { en: '[Faculty Names — To Be Listed by School Office]', hi: '[शिक्षकगण के नाम — विद्यालय कार्यालय द्वारा अद्यतनीय]' },
    qualificationPlaceholder: { en: '[M.A. / B.Ed. / Subject Specialists]', hi: '[एम.ए. / बी.एड. / विषय विशेषज्ञ]' },
    note: {
      en: 'Connects civic responsibility, Indian heritage, and contemporary understanding.',
      hi: 'नागरिक दायित्व, भारतीय विरासत एवं समसामयिक ज्ञान का समन्वय।',
    },
  },
  {
    id: 'cocurricular-support',
    department: { en: 'Activities & Student Support', hi: 'सह-पाठ्यक्रम एवं छात्र मार्गदर्शन' },
    roleTitle: { en: 'Quiz, Cultural & Office Staff', hi: 'प्रतियोगिता, सांस्कृतिक एवं कार्यालय कर्मचारी' },
    namePlaceholder: { en: '[Staff Directory — Available at School Office]', hi: '[कर्मचारी विवरण — विद्यालय कार्यालय में उपलब्ध]' },
    qualificationPlaceholder: { en: '[Verified Staff Roster]', hi: '[पंजीकृत कर्मचारी सूची]' },
    note: {
      en: 'Supports smart-board competitions, morning assembly coordination, and student records.',
      hi: 'स्मार्ट बोर्ड प्रतियोगिताओं, प्रार्थना सभा एवं छात्र अभिलेखों का सुचारु संचालन।',
    },
  },
];
