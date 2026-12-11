export const languages = { en: 'English', am: 'አማርኛ' } as const;
export type Lang = keyof typeof languages;

/** Build a URL: link('am', 'projects') -> /am/projects/ ; link('en') -> / */
export const link = (lang: Lang, path = '') =>
  `${lang === 'am' ? '/am' : ''}/${path}${path ? '/' : ''}`;

/** Use the Amharic text when it exists, otherwise fall back to English. */
export const pick = (lang: Lang, en: string, am?: string) => (lang === 'am' && am ? am : en);

const en = {
  skip: 'Skip to content',
  nav: {
    home: 'Home', services: 'Services', projects: 'Projects', showcase: 'Showcase',
    process: 'Process', about: 'About', contact: 'Contact', main: 'Main menu',
  },
  menu: 'Menu',
  close: 'Close',
  call: 'Call',
  startProject: 'Start a project',
  viewWork: 'View our work',
  brandLine: 'Architectural & Interior Design • Design-Build',
  motto: 'Let’s put our impressions on your space.',
  home: {
    title: 'Basilea Impressions | Architectural & Interior Design, Addis Ababa',
    description:
      'Architect-led architectural and interior design and design-build in Addis Ababa, Ethiopia. One team from first concept to final handover.',
    lead: 'One architect-led team, from the first concept to final handover. We design it, and we build it.',
    trust: ['Architect-led', 'One accountable partner', 'Our own workshop', 'Transparent milestones'],
    projectsEyebrow: 'Selected projects',
    projectsTitle: 'Spaces that leave an impression.',
    allProjects: 'All projects',
    baEyebrow: 'Before and after',
    baTitle: 'See the difference.',
  },
  projectsPage: {
    title: 'Projects | Basilea Impressions',
    description: 'Selected architectural, interior and furniture projects by Basilea Impressions.',
    eyebrow: 'Projects',
    h1: 'Spaces that leave an impression.',
    filter: 'Filter projects',
    all: 'All',
    back: 'All projects',
    location: 'Location',
    year: 'Year',
    similar: 'Have a similar project?',
  },
  categories: { residential: 'Residential', commercial: 'Commercial', renovation: 'Renovation', furniture: 'Furniture' },
  slider: { label: 'Drag to compare before and after', before: 'Before', after: 'After' },
  cta: { text: 'Tell us about your project.', whatsapp: 'WhatsApp' },
  footer: {
    about: 'Architectural and interior design and design-build execution in Addis Ababa, Ethiopia.',
    explore: 'Explore',
    contact: 'Contact',
    follow: 'Follow us',
    registered: 'Registered as Basilea Impression Trading PLC.',
  },
};

const am: typeof en = {
  skip: 'ወደ ዋናው ይዘት ዝለል',
  nav: {
    home: 'መነሻ', services: 'አገልግሎቶች', projects: 'ፕሮጀክቶች', showcase: 'ማሳያ',
    process: 'የሥራ ሂደት', about: 'ስለ እኛ', contact: 'አግኙን', main: 'ዋና ምናሌ',
  },
  menu: 'ምናሌ',
  close: 'ዝጋ',
  call: 'ይደውሉ',
  startProject: 'ፕሮጀክት ይጀምሩ',
  viewWork: 'ሥራዎቻችንን ይመልከቱ',
  brandLine: 'የሕንፃ እና የውስጥ ዲዛይን • ዲዛይን-ግንባታ',
  motto: 'በእርስዎ ቦታ ላይ አሻራችንን እናሳርፍ።',
  home: {
    title: 'Basilea Impressions | የሕንፃ እና የውስጥ ዲዛይን፣ አዲስ አበባ',
    description:
      'በአርክቴክቶች የሚመራ የሕንፃ እና የውስጥ ዲዛይን እንዲሁም ዲዛይን-ግንባታ በአዲስ አበባ፣ ኢትዮጵያ። ከመጀመሪያው ንድፍ እስከ መጨረሻ ርክክብ አንድ ቡድን።',
    lead: 'በአርክቴክቶች የሚመራ አንድ ቡድን፤ ከመጀመሪያው ንድፍ እስከ መጨረሻ ርክክብ። እኛ እንነድፋለን፤ እኛ እንገነባለን።',
    trust: ['በአርክቴክቶች የሚመራ', 'አንድ ተጠያቂ አጋር', 'የራሳችን ወርክሾፕ', 'ግልጽ የሥራ ደረጃዎች'],
    projectsEyebrow: 'ተመራጭ ፕሮጀክቶች',
    projectsTitle: 'አሻራ የሚተዉ ቦታዎች።',
    allProjects: 'ሁሉም ፕሮጀክቶች',
    baEyebrow: 'በፊት እና በኋላ',
    baTitle: 'ልዩነቱን ይመልከቱ።',
  },
  projectsPage: {
    title: 'ፕሮጀክቶች | Basilea Impressions',
    description: 'በ Basilea Impressions የተሠሩ ተመራጭ የሕንፃ፣ የውስጥ ዲዛይን እና የቤት ዕቃ ፕሮጀክቶች።',
    eyebrow: 'ፕሮጀክቶች',
    h1: 'አሻራ የሚተዉ ቦታዎች።',
    filter: 'ፕሮጀክቶችን አጣራ',
    all: 'ሁሉም',
    back: 'ሁሉም ፕሮጀክቶች',
    location: 'አካባቢ',
    year: 'ዓመት',
    similar: 'ተመሳሳይ ፕሮጀክት አለዎት?',
  },
  categories: { residential: 'መኖሪያ', commercial: 'ንግድ', renovation: 'እድሳት', furniture: 'የቤት ዕቃ' },
  slider: { label: 'በፊት እና በኋላን ለማነጻጸር ይጎትቱ', before: 'በፊት', after: 'በኋላ' },
  cta: { text: 'ስለ ፕሮጀክትዎ ይንገሩን።', whatsapp: 'ዋትስአፕ' },
  footer: {
    about: 'በአዲስ አበባ፣ ኢትዮጵያ የሕንፃ እና የውስጥ ዲዛይን እንዲሁም ዲዛይን-ግንባታ።',
    explore: 'ክፍሎች',
    contact: 'አግኙን',
    follow: 'ይከተሉን',
    registered: 'በ Basilea Impression Trading PLC ስም የተመዘገበ።',
  },
};

export const ui: Record<Lang, typeof en> = { en, am };