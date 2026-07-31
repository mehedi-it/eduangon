export interface LocalWebsiteImage {
  url: string;
  label: string;
  category: 'hero' | 'people' | 'gallery';
}

export const LOCAL_WEBSITE_IMAGES: LocalWebsiteImage[] = [
  // Hero
  { url: '/images/websites/hero/kg-campus.jpg', label: 'KG Classroom & Children', category: 'hero' },
  { url: '/images/websites/hero/high-school-campus.jpg', label: 'High School Campus', category: 'hero' },
  { url: '/images/websites/hero/college-campus.jpg', label: 'College Campus Building', category: 'hero' },
  { url: '/images/websites/hero/coaching-hall.jpg', label: 'Coaching Lecture Hall', category: 'hero' },
  { url: '/images/websites/hero/alia-madrasah.jpg', label: 'Alia Madrasah Campus', category: 'hero' },
  { url: '/images/websites/hero/qawmi-madrasah.jpg', label: 'Islamic Mosque & Madrasah', category: 'hero' },
  { url: '/images/websites/hero/modern-islamic.jpg', label: 'Noorani & Quran Study', category: 'hero' },
  { url: '/images/websites/hero/library-panorama.jpg', label: 'Academic Library Panorama', category: 'hero' },
  { url: '/images/websites/hero/exam-hall.jpg', label: 'Examination Hall', category: 'hero' },

  // People
  { url: '/images/websites/people/principal-male.jpg', label: 'Principal / Professor Portrait', category: 'people' },
  { url: '/images/websites/people/chairman-male.jpg', label: 'Chairman Portrait', category: 'people' },
  { url: '/images/websites/people/teacher-female-1.jpg', label: 'Senior Female Teacher', category: 'people' },
  { url: '/images/websites/people/teacher-male-1.jpg', label: 'Senior Male Teacher', category: 'people' },
  { url: '/images/websites/people/ustad-scholar.jpg', label: 'Islamic Scholar / Ustad', category: 'people' },
  { url: '/images/websites/people/student-boy-1.jpg', label: 'School Boy Topper', category: 'people' },
  { url: '/images/websites/people/student-girl-1.jpg', label: 'School Girl Topper', category: 'people' },
  { url: '/images/websites/people/student-college-1.jpg', label: 'College / University Student', category: 'people' },
  { url: '/images/websites/people/student-hifz-1.jpg', label: 'Hifz / Madrasah Student', category: 'people' },
  { url: '/images/websites/people/kg-kids.jpg', label: 'Kindergarten Student', category: 'people' },

  // Gallery
  { url: '/images/websites/gallery/science-lab.jpg', label: 'Science Laboratory', category: 'gallery' },
  { url: '/images/websites/gallery/ict-lab.jpg', label: 'ICT & Computer Lab', category: 'gallery' },
  { url: '/images/websites/gallery/library-study.jpg', label: 'Students in Library', category: 'gallery' },
  { url: '/images/websites/gallery/sports-day.jpg', label: 'Annual Sports Day', category: 'gallery' },
  { url: '/images/websites/gallery/prize-giving.jpg', label: 'Prize Giving Ceremony', category: 'gallery' },
  { url: '/images/websites/gallery/cultural-event.jpg', label: 'Cultural Program', category: 'gallery' },
  { url: '/images/websites/gallery/scouts-bncc.jpg', label: 'Scouts & BNCC Parade', category: 'gallery' },
  { url: '/images/websites/gallery/mosque-prayer.jpg', label: 'Quran & Mosque Architecture', category: 'gallery' },
];

export const CATEGORY_HERO_IMAGE: Record<string, string> = {
  'kg-school': '/images/websites/hero/kg-campus.jpg',
  'high-school': '/images/websites/hero/high-school-campus.jpg',
  college: '/images/websites/hero/college-campus.jpg',
  coaching: '/images/websites/hero/coaching-hall.jpg',
  'alia-madrasah': '/images/websites/hero/alia-madrasah.jpg',
  'qawmi-madrasah': '/images/websites/hero/qawmi-madrasah.jpg',
  'modern-islamic': '/images/websites/hero/modern-islamic.jpg',
};
