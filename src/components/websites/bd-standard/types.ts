import { WebsiteConfigData, WebsiteNoticeItem } from '../WebsiteShared';

export type Lang = 'bn' | 'en';

export interface WebsiteIdentity {
  nameBn: string;
  nameEn: string;
  sloganBn: string;
  sloganEn: string;
  established: string;
  upazilaDistrictBn: string;
  upazilaDistrictEn: string;
  eiin: string;
  instituteCode: string;
  mpoCode: string;
  hotline: string;
  email: string;
  logoUrl?: string;
  bannerUrl?: string;
}

export interface WebsiteMessages {
  chairmanNameBn: string;
  chairmanNameEn: string;
  chairmanTitleBn: string;
  chairmanTitleEn: string;
  chairmanPhoto?: string;
  chairmanMsgBn: string;
  chairmanMsgEn: string;
  headNameBn: string;
  headNameEn: string;
  headTitleBn: string;
  headTitleEn: string;
  headQualBn: string;
  headPhoto?: string;
  headMsgBn: string;
  headMsgEn: string;
}

export interface CommitteeMember {
  nameBn: string;
  roleBn: string;
  phone: string;
  photo?: string;
}

export interface TeacherProfile {
  nameBn: string;
  designationBn: string;
  subjectBn: string;
  mpo: string;
  phone?: string;
  photo?: string;
}

export interface WebsiteStats {
  totalStudents: string;
  boys: string;
  girls: string;
  teachers: string;
  classrooms: string;
  passRate: string;
  gpa5Count: string;
}

export interface VisibilityToggles {
  apaCharter: boolean;
  emergencyBanner: boolean;
  govtLinks: boolean;
  zakatBox: boolean;
  onlineAdmission: boolean;
  resultLookup: boolean;
  gallery: boolean;
}

export interface GovtLinkItem {
  labelBn: string;
  labelEn: string;
  url: string;
  group: 'ministry' | 'board';
}

export interface RichWebsiteData {
  identity: WebsiteIdentity;
  messages: WebsiteMessages;
  committee: CommitteeMember[];
  teachers: TeacherProfile[];
  stats: WebsiteStats;
  toggles: VisibilityToggles;
  notices: WebsiteNoticeItem[];
  customLinks: GovtLinkItem[];
}

export const DEFAULT_CATEGORY_PRESETS: Record<string, Partial<WebsiteIdentity>> = {
  'kg-school': {
    nameBn: 'লিটল ব্লসম কিন্ডারগার্টেন এন্ড প্রি-ক্যাডেট স্কুল',
    nameEn: 'Little Blossom KG & Pre-Cadet School',
    sloganBn: 'নিরাপদ, আনন্দময় ও নৈতিক প্রাক-প্রাথমিক শিক্ষা',
    sloganEn: 'Safe, Joyful & Moral Early Education',
    established: '২০১৩ খ্রি.',
    upazilaDistrictBn: 'পাঁচলাইশ, চট্টগ্রাম',
    upazilaDistrictEn: 'Panchlaish, Chattogram',
    eiin: '১৩৫৯২০',
    instituteCode: 'কেজি-১০২৪',
    mpoCode: 'বেসরকারি অনুমোদিত',
  },
  'high-school': {
    nameBn: 'চট্টগ্রাম মিউনিসিপ্যাল মডেল স্কুল এন্ড কলেজ',
    nameEn: 'Chattogram Municipal Model School & College',
    sloganBn: 'শিক্ষা, শৃঙ্খলা ও নৈতিকতার আলোকবর্তিকা',
    sloganEn: 'Beacon of Education, Discipline & Morality',
    established: '১৮৮০ খ্রি.',
    upazilaDistrictBn: 'চকবাজার, চট্টগ্রাম',
    upazilaDistrictEn: 'Chawkbazar, Chattogram',
    eiin: '১০৪২৮৫',
    instituteCode: 'বোর্ড কোড: ৪২১৫',
    mpoCode: 'এমপিও: ২৩০৪১২০',
  },
  college: {
    nameBn: 'চট্টগ্রাম সরকারি সিটি ও ডিগ্রি কলেজ',
    nameEn: 'Chattogram City Govt. & Degree College',
    sloganBn: 'জ্ঞান, গবেষণা ও উচ্চশিক্ষায় উৎকর্ষের প্রতীক',
    sloganEn: 'Excellence in Higher Education, Research & ICT',
    established: '১৯৫৪ খ্রি.',
    upazilaDistrictBn: 'আইস ফ্যাক্টরি রোড, চট্টগ্রাম',
    upazilaDistrictEn: 'Ice Factory Road, Chattogram',
    eiin: '১০৪৫১১',
    instituteCode: 'জাতীয় বিশ্ব. কোড: ৬৪০২',
    mpoCode: 'সরকারি / এমপিও',
  },
  coaching: {
    nameBn: 'অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং',
    nameEn: 'Apex Medical & University Admission Coaching',
    sloganBn: 'ডিএমসি, বুয়েট ও ঢাকা বিশ্ববিদ্যালয়ে ভর্তির বিশ্বস্ত সোপান',
    sloganEn: 'Your Trusted Pathway to DMC, BUET & Dhaka University',
    established: '২০১৪ খ্রি.',
    upazilaDistrictBn: 'চকবাজার ও জিইসি মোড়, চট্টগ্রাম',
    upazilaDistrictEn: 'Chawkbazar & GEC, Chattogram',
    eiin: 'COACH-১০৪',
    instituteCode: 'সেন্টার কোড: ১০৪',
    mpoCode: 'সেন্ট্রাল ওএমআর হাব',
  },
  'alia-madrasah': {
    nameBn: 'দারুন্নাজাত সিদ্দিকিয়া কামিল মাদরাসা',
    nameEn: 'Darunnazat Siddiqia Kamil Madrasah',
    sloganBn: 'ইসলামী ও আধুনিক শিক্ষার অনন্য সমন্বয়',
    sloganEn: 'Excellence in Islamic & Modern Education',
    established: '১৯৯০ খ্রি.',
    upazilaDistrictBn: 'বাকলিয়া, চট্টগ্রাম',
    upazilaDistrictEn: 'Bakalia, Chattogram',
    eiin: '১০৮৪২১',
    instituteCode: 'বিএমইবি কোড: ৪১২০',
    mpoCode: 'এমপিও: ৪৫০১২৩',
  },
  'qawmi-madrasah': {
    nameBn: 'জামিয়া ইসলামিয়া দারুল উলূম মাদরাসা ও এতিমখানা',
    nameEn: 'Jamia Islamia Darul Uloom Madrasa & Yateemkhana',
    sloganBn: 'ইলমে ওহীর বিশুদ্ধ চর্চা ও আদর্শ মানুষ গড়ার কেন্দ্র',
    sloganEn: 'Center for Authentic Islamic Scholarship & Character',
    established: '১৯৮৫ খ্রি.',
    upazilaDistrictBn: 'হাটহাজারী রোড, মুরাদপুর, চট্টগ্রাম',
    upazilaDistrictEn: 'Muradpur, Chattogram',
    eiin: '৪১২০৯০',
    instituteCode: 'বেফাক কোড: ৪১২০',
    mpoCode: 'কওমি / লিল্লাহ বোর্ডিং',
  },
  'modern-islamic': {
    nameBn: 'আল-হিকমাহ মডার্ন ইসলামিক স্কুল ও কেজি মাদরাসা',
    nameEn: 'Al-Hikmah Modern Islamic School & KG Madrasah',
    sloganBn: 'কুরআনিক মূল্যবোধ, নূরানী তাজবীদ ও আধুনিক সাধারণ শিক্ষা',
    sloganEn: 'Quranic Values, Spoken English & Modern Science',
    established: '২০১৮ খ্রি.',
    upazilaDistrictBn: 'হালিশহর, চট্টগ্রাম',
    upazilaDistrictEn: 'Halishahar, Chattogram',
    eiin: '১৩৯৮১০',
    instituteCode: 'নূরানী বোর্ড: ৭১২',
    mpoCode: 'আবাসিক ও অনাবাসিক',
  },
};

export function safeJsonParse<T>(raw: unknown, fallback: T): T {
  if (!raw) return fallback;
  if (typeof raw !== 'string') return raw as T;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function resolveWebsiteData(
  config: WebsiteConfigData,
  notices: WebsiteNoticeItem[],
  sections?: any
): RichWebsiteData {
  const cat = config.website_category || 'high-school';
  const preset = DEFAULT_CATEGORY_PRESETS[cat] || DEFAULT_CATEGORY_PRESETS['high-school'];

  const parsedIdentity = safeJsonParse<Partial<WebsiteIdentity>>(sections?.identity_json, {});
  const parsedMessages = safeJsonParse<Partial<WebsiteMessages>>(sections?.messages_json, {});
  const parsedCommittee = safeJsonParse<CommitteeMember[]>(sections?.committee_json, []);
  const parsedTeachers = safeJsonParse<TeacherProfile[]>(sections?.teachers_json, []);
  const parsedStats = safeJsonParse<Partial<WebsiteStats>>(sections?.stats_json, {});
  const parsedToggles = safeJsonParse<Partial<VisibilityToggles>>(sections?.visibility_toggles_json, {});
  const parsedLinks = safeJsonParse<GovtLinkItem[]>(sections?.govt_links_json, []);

  return {
    identity: {
      nameBn: parsedIdentity.nameBn || config.institution_name_bn || preset.nameBn || 'চট্টগ্রাম মিউনিসিপ্যাল মডেল স্কুল এন্ড কলেজ',
      nameEn: parsedIdentity.nameEn || config.institution_name || preset.nameEn || 'Chattogram Municipal Model School & College',
      sloganBn: parsedIdentity.sloganBn || preset.sloganBn || 'শিক্ষা, শৃঙ্খলা ও নৈতিকতার আলোকবর্তিকা',
      sloganEn: parsedIdentity.sloganEn || preset.sloganEn || 'Beacon of Education, Discipline & Morality',
      established: parsedIdentity.established || preset.established || '১৮৮০ খ্রি.',
      upazilaDistrictBn: parsedIdentity.upazilaDistrictBn || config.address_bn || preset.upazilaDistrictBn || 'চকবাজার, চট্টগ্রাম',
      upazilaDistrictEn: parsedIdentity.upazilaDistrictEn || config.address || preset.upazilaDistrictEn || 'Chawkbazar, Chattogram',
      eiin: parsedIdentity.eiin || config.eiin_code || preset.eiin || '১০৪২৮৫',
      instituteCode: parsedIdentity.instituteCode || config.board_code || preset.instituteCode || 'বোর্ড কোড: ৪২১৫',
      mpoCode: parsedIdentity.mpoCode || preset.mpoCode || 'এমপিও: ২৩০৪১২০',
      hotline: parsedIdentity.hotline || config.hotline || '০৩১-২৮৬৩০৫৫ / ০১৭৮৮-৩২৬৩৩৩',
      email: parsedIdentity.email || config.email || 'info@eduangon.edu.bd',
      logoUrl: parsedIdentity.logoUrl || '',
      bannerUrl:
        parsedIdentity.bannerUrl ||
        `/images/websites/hero/${
          cat === 'kg-school'
            ? 'kg-campus.jpg'
            : cat === 'college'
              ? 'college-campus.jpg'
              : cat === 'coaching'
                ? 'coaching-hall.jpg'
                : cat === 'alia-madrasah'
                  ? 'alia-madrasah.jpg'
                  : cat === 'qawmi-madrasah'
                    ? 'qawmi-madrasah.jpg'
                    : cat === 'modern-islamic'
                      ? 'modern-islamic.jpg'
                      : 'high-school-campus.jpg'
        }`,
    },
    messages: {
      chairmanNameBn: parsedMessages.chairmanNameBn || 'আলহাজ্ব মো. রেজাউল করিম চৌধুরী',
      chairmanNameEn: parsedMessages.chairmanNameEn || 'Alhaj Md. Rezaul Karim Chowdhury',
      chairmanTitleBn: parsedMessages.chairmanTitleBn || 'সভাপতি, পরিচালনা পর্ষদ',
      chairmanTitleEn: parsedMessages.chairmanTitleEn || 'Chairman, Governing Body',
      chairmanPhoto: parsedMessages.chairmanPhoto || '/images/websites/people/chairman-male.jpg',
      chairmanMsgBn:
        parsedMessages.chairmanMsgBn ||
        'শিক্ষার্থীদের নৈতিক চরিত্র গঠন, ডিজিটাল প্রযুক্তি ব্যবহারে দক্ষতা অর্জন এবং জাতীয় শিক্ষাক্রমের আলোকে মানসম্মত পাঠদান নিশ্চিত করাই আমাদের মূল লক্ষ্য।',
      chairmanMsgEn:
        parsedMessages.chairmanMsgEn ||
        'Our core mission is ensuring moral integrity, digital literacy, and national curriculum excellence for every student.',
      headNameBn: parsedMessages.headNameBn || config.head_name || 'অধ্যক্ষ প্রফেসর মো. শামসুল হক',
      headNameEn: parsedMessages.headNameEn || config.head_name || 'Principal Prof. Md. Shamsul Haque',
      headTitleBn: parsedMessages.headTitleBn || 'প্রধান শিক্ষক / অধ্যক্ষ',
      headTitleEn: parsedMessages.headTitleEn || config.head_title || 'Principal / Headmaster',
      headQualBn: parsedMessages.headQualBn || 'এম.এসসি (পদার্থবিজ্ঞান), বি.এড',
      headPhoto:
        parsedMessages.headPhoto ||
        (cat === 'qawmi-madrasah' || cat === 'alia-madrasah'
          ? '/images/websites/people/ustad-scholar.jpg'
          : '/images/websites/people/principal-male.jpg'),
      headMsgBn:
        parsedMessages.headMsgBn ||
        'আধুনিক বিজ্ঞান ল্যাব, ডিজিটাল উপস্থিতি এবং অভিভাবকদের সাথে নিবিড় যোগাযোগের মাধ্যমে আমরা প্রতিটি শিক্ষার্থীকে আগামীর নেতৃত্বের জন্য প্রস্তুত করছি।',
      headMsgEn:
        parsedMessages.headMsgEn ||
        config.head_message ||
        'Through modern science labs, biometric attendance, and close guardian engagement, we prepare every learner for tomorrow.',
    },
    committee:
      parsedCommittee.length > 0
        ? parsedCommittee
        : [
            { nameBn: 'আলহাজ্ব মো. রেজাউল করিম চৌধুরী', roleBn: 'সভাপতি (পরিচালনা পর্ষদ)', phone: '০১৭১১-০০০০০১' },
            { nameBn: 'অধ্যক্ষ প্রফেসর মো. শামসুল হক', roleBn: 'সদস্য সচিব ও প্রতিষ্ঠান প্রধান', phone: '০১৭৮৮-৩২৬৩৩৩' },
            { nameBn: 'জনাব মো. নুরুল আবছার', roleBn: 'অভিভাবক প্রতিনিধি', phone: '০১৮১৯-০০০০০২' },
          ],
    teachers:
      parsedTeachers.length > 0
        ? parsedTeachers
        : [
            { nameBn: 'জনাব মো. কামরুল ইসলাম', designationBn: 'সহকারী প্রধান শিক্ষক', subjectBn: 'গণিত ও উচ্চতর গণিত', mpo: 'MPO-10421' },
            { nameBn: 'মিসেস শামীমা আক্তার', designationBn: 'সিনিয়র শিক্ষিকা', subjectBn: 'বাংলা ও সাহিত্য', mpo: 'MPO-10422' },
            { nameBn: 'জনাব তানভীর আহমেদ', designationBn: 'প্রভাষক (আইসিটি)', subjectBn: 'তথ্য ও যোগাযোগ প্রযুক্তি', mpo: 'MPO-10423' },
            { nameBn: 'মাওলানা আবদুল জব্বার', designationBn: 'সিনিয়র মৌলভী / ধর্মীয় শিক্ষক', subjectBn: 'ইসলাম ও নৈতিক শিক্ষা', mpo: 'MPO-10424' },
          ],
    stats: {
      totalStudents: parsedStats.totalStudents || '২,৪৫০',
      boys: parsedStats.boys || '১,৩২০',
      girls: parsedStats.girls || '১,১৩০',
      teachers: parsedStats.teachers || '৬৮',
      classrooms: parsedStats.classrooms || '৪২',
      passRate: parsedStats.passRate || '৯৯.৪%',
      gpa5Count: parsedStats.gpa5Count || '২১৮',
    },
    toggles: {
      apaCharter: parsedToggles.apaCharter ?? true,
      emergencyBanner: parsedToggles.emergencyBanner ?? true,
      govtLinks: parsedToggles.govtLinks ?? true,
      zakatBox: parsedToggles.zakatBox ?? (cat === 'qawmi-madrasah' || cat === 'alia-madrasah'),
      onlineAdmission: parsedToggles.onlineAdmission ?? true,
      resultLookup: parsedToggles.resultLookup ?? true,
      gallery: parsedToggles.gallery ?? true,
    },
    notices:
      notices.length > 0
        ? notices
        : [
            {
              id: 'bd-n1',
              title: 'বার্ষিক ও অর্ধবার্ষিক পরীক্ষার সময়সূচি ও প্রবেশপত্র সংগ্রহ বিজ্ঞপ্তি ২০২৬',
              title_bn: 'বার্ষিক ও অর্ধবার্ষিক পরীক্ষার সময়সূচি ও প্রবেশপত্র সংগ্রহ বিজ্ঞপ্তি ২০২৬',
              date: '৩০ নভেম্বর ২০২৬',
              tag: 'পরীক্ষা',
            },
            {
              id: 'bd-n2',
              title: '২০২৬-২০২৭ শিক্ষাবর্ষে অনলাইন ভর্তি আবেদন ও ডিজিটাল লটারি বিজ্ঞপ্তি',
              title_bn: '২০২৬-২০২৭ শিক্ষাবর্ষে অনলাইন ভর্তি আবেদন ও ডিজিটাল লটারি বিজ্ঞপ্তি',
              date: '২৮ নভেম্বর ২০২৬',
              tag: 'ভর্তি',
            },
            {
              id: 'bd-n3',
              title: 'উপবৃত্তি ও টিউশন ফি পরিশোধ সংক্রান্ত জরুরি নির্দেশনা',
              title_bn: 'উপবৃত্তি ও টিউশন ফি পরিশোধ সংক্রান্ত জরুরি নির্দেশনা',
              date: '২৫ নভেম্বর ২০২৬',
              tag: 'উপবৃত্তি',
            },
          ],
    customLinks: parsedLinks,
  };
}
