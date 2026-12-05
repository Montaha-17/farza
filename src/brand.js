export const sections = [
  ['idea', 'الفكرة', 'Idea', 'compass'],
  ['mvp', 'النسخة الأولية', 'MVP', 'route'],
  ['story', 'قصة العلامة', 'Brand Story', 'book'],
  ['moodboard', 'لوحة الإلهام', 'Moodboard', 'image'],
  ['colors', 'الألوان', 'Color Palette', 'palette'],
  ['typography', 'الخطوط', 'Typography', 'type'],
  ['logo', 'الشعار والأيقونة', 'Logo & App Icon', 'pin'],
  ['ui', 'مكونات الواجهة', 'UI Components', 'grid'],
  ['wireframes', 'المخططات الأولية', 'Wireframes', 'wireframe'],
  ['screens', 'شاشات التطبيق', 'App Screens', 'phone'],
  ['social', 'تصاميم التواصل الاجتماعي', 'Social Media Design', 'share'],
  ['voice', 'نبرة الصوت', 'Tone of Voice', 'message'],
]

export const colors = [
  {
    hex: '#173D38',
    rgb: '23, 61, 56',
    name: 'الأخضر العميق',
    role: 'أساسي',
    english: 'Primary',
    usage: 'اللون الرئيسي للعلامة، الشعار، الأزرار الرئيسية والعناوين.',
    ink: '#FAF9F6',
    featured: true,
  },
  {
    hex: '#FFB547',
    rgb: '255, 181, 71',
    name: 'الأصفر الذهبي',
    role: 'إبراز',
    english: 'Accent',
    usage: 'إبراز العناصر المهمة، نقاط الاهتمام والإشارات البصرية، مستوحى من الخطوط الصفراء على المواصلات المحلية.',
    ink: '#182521',
    featured: true,
  },
  {
    hex: '#E9DDCA',
    rgb: '233, 221, 202',
    name: 'البيج التراثي',
    role: 'ثانوي',
    english: 'Secondary',
    usage: 'البطاقات والخلفيات الثانوية، مستوحى من ألوان العمارة الصنعانية.',
    ink: '#182521',
    featured: false,
  },
  {
    hex: '#FAF9F6',
    rgb: '250, 249, 246',
    name: 'الأبيض الدافئ',
    role: 'خلفية',
    english: 'Background',
    usage: 'الخلفيات الرئيسية والمساحات البصرية الهادئة.',
    ink: '#182521',
    featured: false,
  },
  {
    hex: '#182521',
    rgb: '24, 37, 33',
    name: 'الحبر الداكن',
    role: 'نص',
    english: 'Text',
    usage: 'النصوص والمحتوى الأساسي.',
    ink: '#FAF9F6',
    featured: false,
  },
]

// Add unmodified originals under public/brand and enter their filenames here.
export const officialLogo = null
export const references = []

export const moodboardLocal = [
  {
    file: 'local-minibus.jpg',
    title: 'المواصلات المحلية',
    alt: 'باص مواصلات محلي في أحد شوارع صنعاء',
    position: '50% 56%',
  },
  {
    file: 'qamariya-window.jpg',
    title: 'القمريات والزخارف الهندسية',
    alt: 'قمرية صنعانية تقليدية بزجاج ملون وزخارف جصية هندسية',
    position: '50% 18%',
  },
  {
    file: 'sanaa-architecture.jpg',
    title: 'العمارة الصنعانية',
    alt: 'عمارة صنعاء القديمة بواجهاتها الطينية وزخارفها البيضاء',
    position: '40% 72%',
  },
  {
    file: 'sanaa-daily-life.jpg',
    title: 'الحياة اليومية',
    alt: 'شوارع صنعاء القديمة وحركة المواصلات اليومية في السائلة',
    position: '50% 55%',
  },
]

export const moodboardDigital = [
  {
    file: 'digital-ui-reference-1.jpg',
    title: 'تنظيم البطاقات وعرض المسار على الخريطة',
    alt: 'مرجع بصري لواجهات تطبيق جوال يوضح تنظيم البطاقات وعرض المسار على الخريطة',
  },
  {
    file: 'digital-ui-reference-2.jpg',
    title: 'وضوح التسلسل البصري وتصميم الأزرار',
    alt: 'مرجع بصري لواجهات تطبيق جوال يوضح التسلسل البصري وتصميم البطاقات والأزرار',
  },
]

export const socialPosters = [
  {
    file: 'poster-01-light.jpg',
    alt: 'ملصق فرزة للتواصل الاجتماعي — اعرف من فين تركب، دليلك للمواصلات العامة في صنعاء',
  },
  {
    file: 'poster-02-dark.jpg',
    alt: 'ملصق فرزة للتواصل الاجتماعي — وين مشوارك اليوم؟ حدد وجهتك، واعرف طريقك',
  },
  {
    file: 'poster-04-dark.jpg',
    alt: 'ملصق فرزة للتواصل الاجتماعي — طريقك أوضح مع فرزة، من نقطة الانطلاق إلى وجهتك',
  },
  {
    file: 'poster-03-light.jpg',
    alt: 'ملصق فرزة للتواصل الاجتماعي — مش كل مشوار يحتاج سؤال، اعرف من فين تركب وفين تنزل بالباص أو الدباب',
  },
]

export const wireframes = [
  { file: '01-home.png', alt: 'مخطط أولي للشاشة الرئيسية' },
  { file: '02-search.png', alt: 'مخطط أولي لشاشة البحث عن الوجهة' },
  { file: '03-route-options.png', alt: 'مخطط أولي لشاشة خيارات المسار' },
  { file: '04-direct-route.png', alt: 'مخطط أولي لإرشادات الرحلة المباشرة' },
  { file: '05-transfer-route.png', alt: 'مخطط أولي لإرشادات الرحلة بتبديل واحد' },
  { file: '06-set-starting-point.png', alt: 'مخطط أولي لشاشة تعديل نقطة الانطلاق' },
  { file: '07-direct-expanded.png', alt: 'مخطط أولي لتفاصيل المسار المباشر في الوضع الموسّع' },
  { file: '08-transfer-expanded.png', alt: 'مخطط أولي لتفاصيل مسار التبديل في الوضع الموسّع' },
  { file: '09-loading-routes.png', alt: 'مخطط أولي لحالة جارٍ حساب المسارات' },
  { file: '10-search-empty.png', alt: 'مخطط أولي لحالة عدم وجود نتائج مطابقة في البحث' },
  { file: '11-location-error.png', alt: 'مخطط أولي لحالة تعذّر تحديد الموقع' },
  { file: '12-offline-error.png', alt: 'مخطط أولي لحالة تعذّر الاتصال بالإنترنت' },
]

export const appScreenGroups = [
  {
    id: 'core-flow',
    num: '01',
    ar: 'رحلة المستخدم الأساسية',
    en: 'Core User Flow',
    screens: [
      {
        file: '00-welcome.png',
        title: 'شاشة الترحيب',
        description: 'التعريف بفرزة وشعارها اللفظي مع زر واضح لبدء الرحلة.',
      },
      {
        file: '01-home.png',
        title: 'الشاشة الرئيسية',
        description: 'عرض الخريطة والموقع الحالي مع حقل البحث وخيار تعديل نقطة الانطلاق.',
      },
      {
        file: '02-search.png',
        title: 'البحث عن الوجهة',
        description: 'البحث بأسماء الأماكن والمعالم المحلية وعرض النتائج المطابقة.',
      },
      {
        file: '03-route-options.png',
        title: 'خيارات المسار',
        description: 'عرض المسارات المتاحة على الخريطة مع بطاقة ملخص لكل خيار.',
      },
      {
        file: '04-direct-route.png',
        title: 'إرشادات الرحلة المباشرة',
        description: 'مسار مباشر بباص واحد دون تبديل مع خطوات المشي والركوب.',
      },
      {
        file: '05-transfer-route.png',
        title: 'إرشادات الرحلة بتبديل واحد',
        description: 'مسار بباصين وتبديل واحد مع توضيح نقطة التبديل على الخريطة والخطوات.',
      },
    ],
  },
  {
    id: 'expanded-and-start',
    num: '02',
    ar: 'تعديل نقطة الانطلاق واللوحات الموسّعة',
    en: 'Starting Point & Expanded Sheets',
    screens: [
      {
        file: '06-set-starting-point.png',
        title: 'تعديل نقطة الانطلاق',
        description: 'تحريك الخريطة لتحديد نقطة الانطلاق يدويًا ثم تأكيدها.',
      },
      {
        file: '07-route-options-expanded.png',
        title: 'خيارات المسار في الوضع الموسّع',
        description: 'استعراض تفصيلي لبطاقات المسارات المباشرة ومسارات التبديل.',
      },
      {
        file: '08-direct-expanded.png',
        title: 'تفاصيل المسار المباشر في الوضع الموسّع',
        description: 'عرض كامل لخطوات الرحلة المباشرة حتى الوصول إلى الوجهة.',
      },
      {
        file: '09-transfer-expanded.png',
        title: 'تفاصيل مسار التبديل في الوضع الموسّع',
        description: 'عرض كامل لخطوات الركوب والتبديل والنزول النهائي عند الوجهة.',
      },
    ],
  },
  {
    id: 'system-states',
    num: '03',
    ar: 'حالات النظام والتغذية الراجعة',
    en: 'System & Feedback States',
    screens: [
      {
        file: '10-loading-routes.png',
        title: 'جارٍ حساب المسارات',
        description: 'حالة الانتظار أثناء البحث عن خطوط المواصلات المناسبة للرحلة.',
      },
      {
        file: '11-search-empty.png',
        title: 'لا توجد نتائج مطابقة',
        description: 'تنبيه واضح عند عدم تطابق البحث مع إرشاد لتعديل اسم المكان.',
      },
      {
        file: '12-location-error.png',
        title: 'تعذّر تحديد الموقع',
        description: 'توجيه المستخدم لتحديد نقطة الانطلاق يدويًا على الخريطة للمتابعة.',
      },
      {
        file: '13-no-route.png',
        title: 'لا يوجد مسار متاح',
        description: 'توضيح عدم توفر خط ضمن التغطية الحالية مع خياري تعديل الوجهة أو الانطلاق.',
      },
      {
        file: '14-offline-error.png',
        title: 'تعذّر الاتصال بالإنترنت',
        description: 'رسالة انقطاع الاتصال مع زر مباشر لإعادة المحاولة.',
      },
    ],
  },
]
