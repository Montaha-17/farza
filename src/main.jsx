import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/cairo'
import {
  sections,
  colors,
  moodboardLocal,
  moodboardDigital,
  socialPosters,
  wireframes,
  appScreenGroups,
} from './brand'
import './styles.css'

const paths = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  route: 'M5 8v7a4 4 0 004 4h6a4 4 0 000-8h-2a3 3 0 010-6h4 M3 5a2 2 0 104 0 2 2 0 10-4 0 M17 5a2 2 0 104 0 2 2 0 10-4 0',
  target: 'M22 12a10 10 0 11-20 0 10 10 0 0120 0z M18 12a6 6 0 11-12 0 6 6 0 0112 0z M14 12a2 2 0 11-4 0 2 2 0 014 0z',
  book: 'M12 6C9 3 6 3 3 4v15c3-1 6-1 9 2 3-3 6-3 9-2V4c-3-1-6-1-9 2v15',
  image: 'M3 3h18v18H3z M3 17l5-5 4 4 4-6 5 7 M9 8h.01',
  palette: 'M12 3a9 9 0 100 18h1a2 2 0 001-4c-1-1 0-2 1-2h3a3 3 0 003-3 9 9 0 00-9-9z M7 10h.01 M11 7h.01 M16 8h.01 M7 15h.01',
  type: 'M3 7V4h18v3 M12 4v16 M8 20h8',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1116 0z M15 10a3 3 0 11-6 0 3 3 0 016 0z',
  copy: 'M8 8h12v12H8z M16 4H4v12',
  check: 'm4 12 5 5L20 6',
  menu: 'M4 7h16 M4 12h16 M4 17h10',
  close: 'M6 6l12 12 M18 6l-12 12',
  compass: 'M12 22a10 10 0 100-20 10 10 0 000 20z M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36z',
  help: 'M12 22a10 10 0 100-20 10 10 0 000 20z M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3 M12 17h.01',
  users: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2 M9 7a4 4 0 100 8 4 4 0 000-8z M22 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4',
  phone: 'M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2z M12 18h.01',
  share: 'M18 4a2.5 2.5 0 100 5 2.5 2.5 0 000-5z M6 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z M18 15a2.5 2.5 0 100 5 2.5 2.5 0 000-5z M8.2 10.9l7.6-3.3 M8.2 13.1l7.6 3.3',
  message: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z',
  plus: 'M12 5v14 M5 12h14',
  minus: 'M5 12h14',
  arrowLeft: 'M19 12H5 M11 6l-6 6 6 6',
  download: 'M12 3v12 M7 10l5 5 5-5 M5 20h14',
  eye: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z M12 15a3 3 0 100-6 3 3 0 000 6z',
  smile: 'M12 22a10 10 0 100-20 10 10 0 000 20z M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2 M9 9.5h.01 M15 9.5h.01',
  bus: 'M6 4.5h12a2 2 0 012 2v9.5a2 2 0 01-2 2H6a2 2 0 01-2-2V6.5a2 2 0 012-2z M4 11h16 M7.5 18v1.5 M16.5 18v1.5 M7.8 14.5a.7.7 0 100 .01 M16.2 14.5a.7.7 0 100 .01',
  walk: 'M13.5 4.2a1.6 1.6 0 100 3.2 1.6 1.6 0 000-3.2z M11.5 14l-2 6 M13.5 14l2.5 2.5v3.5 M9 11.5l2.5-2 2.2.8 1.8 2 2 .5 M12.2 9.6l-.8 4.4 2.1.2',
  dropoff: 'M10.5 5H6.5A1.5 1.5 0 005 6.5v11A1.5 1.5 0 006.5 19h4 M15 8.5L19 12l-4 3.5 M10 12h9',
  transfer: 'M6 8.5h12 M14.5 5L18 8.5 14.5 12 M18 15.5H6 M9.5 12L6 15.5 9.5 19',
  search: 'M11 18.5a7.5 7.5 0 100-15 7.5 7.5 0 000 15z M19.5 19.5l-3.2-3.2',
  back: 'M5 12h14 M13 6l6 6-6 6',
  chevron: 'M14.5 6.5L9 12l5.5 5.5',
  locate: 'M12 18.5a6.5 6.5 0 100-13 6.5 6.5 0 000 13z M12 14a2 2 0 100-4 2 2 0 000 4z M12 2.5v3 M12 18.5v3 M2.5 12h3 M18.5 12h3',
  wifiOff: 'M3 3l18 18 M8.5 16.5a5 5 0 017 0 M5 12.9a10 10 0 015.2-2.6 M14.8 10.4a10 10 0 014.2 2.5 M12 19.5h.01',
  wireframe: 'M4 5a2 2 0 012-2h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5z M4 9h16 M10 9v12',
}

function Icon({ name, size = 18, strokeWidth = 1.5 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}

function HeroGeometry() {
  const cx = 210
  const cy = 220
  const angles = [0, 30, 60, 90, 120, 150, 180]
  const rad = deg => (deg * Math.PI) / 180

  return (
    <svg
      className="hero-geometry"
      viewBox="0 0 420 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Subtle Qamariya-inspired concentric arch framing */}
      <path
        d="M 46 392 L 46 220 A 164 164 0 0 1 374 220 L 374 392"
        stroke="#E9DDCA"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <path
        d="M 66 392 L 66 220 A 144 144 0 0 1 354 220 L 354 392"
        stroke="#E9DDCA"
        strokeOpacity="0.34"
        strokeWidth="1"
      />
      <path
        d="M 88 220 A 122 122 0 0 1 332 220"
        stroke="#FFB547"
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <path
        d="M 106 220 A 104 104 0 0 1 314 220"
        stroke="#E9DDCA"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      {/* Restrained Qamariya radial tracery in the upper lunette */}
      {angles.map(deg => {
        const x1 = cx + Math.cos(rad(deg)) * 104
        const y1 = cy - Math.sin(rad(deg)) * 104
        const x2 = cx + Math.cos(rad(deg)) * 144
        const y2 = cy - Math.sin(rad(deg)) * 144
        return (
          <line
            key={deg}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke="#E9DDCA"
            strokeOpacity="0.26"
            strokeWidth="1"
          />
        )
      })}

      {/* Crown keystone diamond */}
      <rect
        x="206"
        y="52"
        width="8"
        height="8"
        fill="#FFB547"
        transform="rotate(45 210 56)"
      />
      <line x1="210" y1="22" x2="210" y2="48" stroke="#E9DDCA" strokeOpacity="0.2" strokeWidth="1" />

      {/* Subtle Sana'ani gypsum horizontal sill line & diamond ticks */}
      <line x1="46" y1="220" x2="374" y2="220" stroke="#E9DDCA" strokeOpacity="0.24" strokeWidth="1" />
      {[84, 118, 302, 336].map(x => (
        <rect
          key={x}
          x={x - 2.5}
          y="217.5"
          width="5"
          height="5"
          fill="#173D38"
          stroke="#E9DDCA"
          strokeOpacity="0.48"
          strokeWidth="1"
          transform={`rotate(45 ${x} 220)`}
        />
      ))}

      {/* Minimal transit route geometry communicating movement and navigation */}
      <path
        d="M 24 352 H 116 A 18 18 0 0 0 134 334 V 314 A 18 18 0 0 1 152 296 H 268 A 18 18 0 0 0 286 278 V 258 A 18 18 0 0 1 304 240 H 396"
        stroke="#E9DDCA"
        strokeOpacity="0.32"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Highlighted active route segment */}
      <path
        d="M 152 296 H 268 A 18 18 0 0 0 286 278 V 258 A 18 18 0 0 1 304 240 H 348"
        stroke="#FFB547"
        strokeOpacity="0.88"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Route stops / boarding nodes */}
      <circle cx="92" cy="352" r="4" fill="#173D38" stroke="#E9DDCA" strokeOpacity="0.72" strokeWidth="1.4" />
      <circle cx="152" cy="296" r="4.5" fill="#173D38" stroke="#FFB547" strokeWidth="1.6" />
      <circle cx="268" cy="296" r="3.5" fill="#173D38" stroke="#E9DDCA" strokeOpacity="0.7" strokeWidth="1.3" />
      <circle cx="348" cy="240" r="8.5" stroke="#FFB547" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="348" cy="240" r="4.5" fill="#FFB547" />
    </svg>
  )
}

const number = index => String(index + 1).padStart(2, '0')
const moodboardAsset = file =>
  import.meta.env.BASE_URL + 'images/moodboard/' + encodeURIComponent(file)
const brandImageAsset = file =>
  import.meta.env.BASE_URL + 'images/brand/' + encodeURIComponent(file)
const socialAsset = file =>
  import.meta.env.BASE_URL + 'assets/social-media/' + encodeURIComponent(file)
const wireframeAsset = file =>
  import.meta.env.BASE_URL + 'assets/wireframes/' + encodeURIComponent(file)
const screenAsset = file =>
  import.meta.env.BASE_URL + 'assets/screens/' + encodeURIComponent(file)

function Navigation({ active }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  return (
    <aside
      className="sidebar"
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="sidebar-top">
        <a href="#top" className="identity" onClick={() => setOpen(false)}>
          <span className="identity-icon">
            <Icon name="pin" size={20} />
          </span>
          <span className="identity-text">
            <strong>فرزة</strong>
            <small lang="en">FARZA</small>
          </span>
        </a>
        <button
          ref={toggle}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="section-nav"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} size={16} />
          <span>{open ? 'إغلاق' : 'المحتويات'}</span>
        </button>
      </div>

      <nav id="section-nav" aria-label="محتويات الدليل" className={open ? 'is-open' : ''}>
        <div className="nav-header">
          <p className="nav-label">محتويات الدليل</p>
          <span className="nav-count">{sections.length} قسمًا</span>
        </div>
        <div className="nav-list">
          {sections.map(([id, title, english, icon], index) => (
            <a
              className="nav-link"
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="nav-index" lang="en">{number(index)}</span>
              <span className="nav-titles">
                <span className="nav-ar">{title}</span>
                <small lang="en">{english}</small>
              </span>
              <span className="nav-icon">
                <Icon name={icon} size={16} />
              </span>
            </a>
          ))}
        </div>
      </nav>

      <div className="sidebar-footer">
        <span className="footer-loc">
          <Icon name="pin" size={14} />
          <span>صنعاء، اليمن</span>
        </span>
      </div>
    </aside>
  )
}

function Heading({ index }) {
  const [, title, english] = sections[index]
  return (
    <header
      id={index === 0 ? 'idea-heading' : undefined}
      className="section-heading"
      tabIndex={index === 0 ? -1 : undefined}
    >
      <div className="section-meta">
        <span className="section-number" lang="en">{number(index)}</span>
        <p lang="en" className="eyebrow">{english}</p>
      </div>
      <h2>{title}</h2>
    </header>
  )
}

function Section({ index, children }) {
  return (
    <section className="chapter" id={sections[index][0]} tabIndex={-1}>
      <Heading index={index} />
      {children}
    </section>
  )
}

function IdeaSection() {
  const pillars = [
    [
      'help',
      'المشكلة',
      'يعتمد الكثير من مستخدمي المواصلات العامة في صنعاء على سؤال الآخرين لمعرفة الباص المناسب، ومكان الركوب والنزول، ونقاط تبديل المواصلات، خصوصًا عند الذهاب إلى أماكن غير مألوفة.',
    ],
    [
      'users',
      'المستخدم',
      'مستخدمو المواصلات العامة في صنعاء الذين يحتاجون إلى معرفة خطوط السير وأماكن الركوب والنزول للوصول إلى وجهاتهم بسهولة.',
    ],
    [
      'route',
      'الحل',
      'توفير دليل رقمي يعرض مسارات المواصلات على الخريطة، مع إرشادات واضحة لأماكن الركوب والنزول والتبديل، بالاعتماد على المعالم المحلية.',
    ],
  ]

  return (
    <Section index={0}>
      <div className="idea-statement">
        <p className="idea-lead">
          فرزة هو تطبيق يساعد مستخدمي المواصلات العامة في صنعاء على معرفة خطوط السير المناسبة للوصول إلى وجهاتهم بسهولة ووضوح.
        </p>
      </div>

      <div className="idea-pillars">
        {pillars.map(([icon, title, body]) => (
          <article className="idea-pillar" key={title}>
            <span className="idea-pillar-icon" aria-hidden="true">
              <Icon name={icon} size={18} />
            </span>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

function MvpSection() {
  const mustHave = [
    'تحديد الموقع الحالي باستخدام GPS.',
    'تحديد نقطة الانطلاق يدويًا على الخريطة.',
    'البحث عن الوجهة باستخدام أسماء الأماكن والمعالم المحلية.',
    'عرض نتائج البحث واختيار الوجهة.',
    'اقتراح المسارات المناسبة بناءً على بيانات خطوط المواصلات.',
    'عرض المسارات البديلة عند توفرها.',
    'عرض المسارات على الخريطة.',
    'تقديم إرشادات واضحة لأماكن الركوب والنزول والتبديل.',
    'توضيح خطوات المشي عند توفر البيانات.',
  ]

  const niceToHave = [
    'تحديد الوجهة يدويًا على الخريطة.',
  ]

  const notNow = [
    'إنشاء الحساب وتسجيل الدخول.',
    'المفضلة وسجل الرحلات.',
    'التتبع المباشر للمواصلات.',
    'الاستخدام دون اتصال بالإنترنت.',
    'دعم اللغة الإنجليزية.',
    'طلب إضافة مناطق وخطوط جديدة.',
  ]

  const userFlow = [
    'فتح التطبيق',
    'تحديد نقطة الانطلاق',
    'البحث عن الوجهة',
    'اختيار الوجهة',
    'عرض المسارات المتاحة',
    'اختيار المسار',
    'اتباع إرشادات الرحلة',
  ]

  const coreScreens = [
    ['Home Screen', 'الشاشة الرئيسية'],
    ['Destination Search', 'البحث عن الوجهة'],
    ['Set Starting Point', 'تحديد نقطة الانطلاق'],
    ['Route Options', 'المسارات المتاحة'],
    ['Route Details', 'تفاصيل المسار'],
  ]

  return (
    <Section index={1}>
      <div className="mvp-goal">
        <h3 className="mvp-goal-title">هدف النسخة الأولية</h3>
        <p className="mvp-goal-text">
          توفير تجربة بسيطة وعملية تساعد المستخدم على الوصول إلى وجهته باستخدام المواصلات العامة في صنعاء، من خلال معرفة خطوط السير وأماكن الركوب والنزول والتبديل.
        </p>
      </div>

      <div className="mvp-scope-grid">
        <article className="mvp-tier mvp-tier-must">
          <header className="mvp-tier-head">
            <h3>المزايا الأساسية</h3>
            <span className="mvp-tier-count">{mustHave.length} مزايا</span>
          </header>
          <ul className="mvp-list mvp-list-must">
            {mustHave.map(item => (
              <li key={item}>
                <span className="mvp-marker mvp-marker-must" aria-hidden="true">
                  <Icon name="check" size={13} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <div className="mvp-secondary-stack">
          <article className="mvp-tier mvp-tier-nice">
            <header className="mvp-tier-head">
              <h3>مزايا إضافية</h3>
              <span className="mvp-tier-count">ميزة واحدة</span>
            </header>
            <ul className="mvp-list">
              {niceToHave.map(item => (
                <li key={item}>
                  <span className="mvp-marker mvp-marker-nice" aria-hidden="true">
                    <Icon name="plus" size={13} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="mvp-tier mvp-tier-later">
            <header className="mvp-tier-head">
              <h3>مزايا مؤجلة</h3>
              <span className="mvp-tier-count">{notNow.length} مزايا</span>
            </header>
            <ul className="mvp-list mvp-list-later">
              {notNow.map(item => (
                <li key={item}>
                  <span className="mvp-marker mvp-marker-later" aria-hidden="true">
                    <Icon name="minus" size={13} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>

      <div className="mvp-block">
        <header className="mvp-block-head">
          <h3>رحلة المستخدم الأساسية</h3>
          <span className="mvp-block-meta">{userFlow.length} خطوات متسلسلة</span>
        </header>

        <ol className="mvp-flow" aria-label="رحلة المستخدم الأساسية">
          {userFlow.map((step, idx) => {
            const isFirst = idx === 0
            const isLast = idx === userFlow.length - 1
            return (
              <li
                className={`mvp-flow-step ${isFirst ? 'is-start' : ''} ${isLast ? 'is-end' : ''}`}
                key={step}
              >
                <div className="mvp-flow-rail" aria-hidden="true">
                  <span className="mvp-flow-node" lang="en">{number(idx)}</span>
                  {!isLast && (
                    <span className="mvp-flow-connector">
                      <span className="mvp-flow-line" />
                      <Icon name="arrowLeft" size={14} />
                    </span>
                  )}
                </div>
                <span className="mvp-flow-label">{step}</span>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="mvp-block">
        <header className="mvp-block-head">
          <h3>الشاشات الأساسية</h3>
          <span className="mvp-block-meta">{coreScreens.length} شاشات أساسية</span>
        </header>

        <ol className="mvp-screens">
          {coreScreens.map(([english, arabic], idx) => (
            <li className="mvp-screen-row" key={english}>
              <span className="mvp-screen-num" lang="en">{number(idx)}</span>
              <span className="mvp-screen-ar">{arabic}</span>
              <span className="mvp-screen-en" lang="en" dir="ltr">{english}</span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

function BrandStorySection() {
  const values = [
    ['البساطة', 'Simplicity'],
    ['الوضوح', 'Clarity'],
    ['الثقة', 'Trust'],
  ]

  const personality = [
    ['عصرية', 'Modern'],
    ['قريبة من الناس', 'Approachable'],
    ['متجذرة محلياً', 'Locally Rooted'],
  ]

  return (
    <Section index={2}>
      <div className="story-overview">
        <p className="story-overview-text">
          فرزة علامة محلية تنطلق من تفاصيل الحياة اليومية في صنعاء، لتجعل التنقل بالمواصلات العامة تجربة أكثر سهولة ووضوحًا.
        </p>
      </div>

      <article className="story-spread">
        <div className="story-quote-col">
          <h3 className="story-spread-title">بداية القصة</h3>
          <blockquote className="story-question">
            «لو سمحت، من فين أركب؟»
          </blockquote>
        </div>

        <div className="story-narrative-col">
          <p>
            سؤال يتكرر كل يوم في شوارع صنعاء. قد تعرف وجهتك، لكنك لا تعرف من أين تبدأ رحلتك، أو أي باص تركب، أو أين تنزل.
          </p>
          <p>
            من هنا جاءت فكرة فرزة، لتكون دليلًا رقميًا يساعد الناس على معرفة طريقهم والتنقل بثقة واستقلالية.
          </p>
        </div>
      </article>

      <div className="story-naming">
        <div className="story-naming-display">
          <h3 className="story-naming-title">معنى الاسم</h3>
          <span className="story-word-ar" aria-hidden="true">الفَرزة</span>
        </div>
        <div className="story-naming-copy">
          <p>
            الفرزة كلمة مألوفة في البيئة المحلية، تشير إلى المكان الذي تتجمع فيه وسائل المواصلات لنقل الركاب إلى وجهاتهم.
          </p>
          <p>
            اخترنا الاسم لأنه مرتبط بثقافة التنقل اليومية في صنعاء، وسهل التذكر، وقريب من لغة الناس.
          </p>
        </div>
      </div>

      <div className="story-vm-grid">
        <article className="story-vm-item">
          <h3>الرؤية</h3>
          <p className="story-vm-text">
            أن يصبح التنقل بالمواصلات العامة في صنعاء أكثر سهولة ووضوحًا للجميع.
          </p>
        </article>

        <article className="story-vm-item">
          <h3>الرسالة</h3>
          <p className="story-vm-text">
            مساعدة المستخدمين على الوصول إلى وجهاتهم من خلال توفير معلومات واضحة عن خطوط المواصلات وأماكن الركوب والنزول والتبديل.
          </p>
        </article>
      </div>

      <div className="story-identity-ledger">
        <article className="story-ledger-card">
          <header className="story-ledger-head">
            <h3>قيم العلامة</h3>
          </header>
          <ul className="story-trait-list">
            {values.map(([ar, en]) => (
              <li className="story-trait-row" key={en}>
                <span className="story-trait-ar">{ar}</span>
                <span className="story-trait-en" lang="en" dir="ltr">{en}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="story-ledger-card">
          <header className="story-ledger-head">
            <h3>شخصية العلامة</h3>
          </header>
          <ul className="story-trait-list">
            {personality.map(([ar, en]) => (
              <li className="story-trait-row" key={en}>
                <span className="story-trait-ar">{ar}</span>
                <span className="story-trait-en" lang="en" dir="ltr">{en}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className="story-closing-band">
        <div className="story-promise-cell">
          <h3 className="story-promise-title">وعد العلامة</h3>
          <p className="story-promise-copy">أن تعرف طريقك قبل أن تبدأ رحلتك.</p>
        </div>

        <div className="story-tagline-cell">
          <h3 className="story-tagline-title">الشعار اللفظي</h3>
          <p className="story-tagline-display">اعرف من فين تركب.</p>
        </div>
      </div>
    </Section>
  )
}

function Hero() {
  return (
    <header className="hero">
      <div className="hero-content">
        <p className="hero-kicker">
          <span lang="en" className="hero-label-en">Brand Guidelines</span>
        </p>

        <div className="hero-title-group">
          <h1 className="hero-logo-heading">
            <img
              className="hero-wordmark"
              src={brandImageAsset('farza-logo-hero.png')}
              alt="فرزة"
            />
          </h1>
          <p className="tagline">اعرف من فين تركب</p>
        </div>

        <div className="hero-route-rule" aria-hidden="true">
          <span className="route-node route-node-active" />
          <span className="route-track" />
          <span className="route-node" />
          <span className="route-track route-track-dashed" />
          <span className="route-node route-node-end" />
        </div>

        <p className="hero-description">
          دليلك للتنقل بالمواصلات العامة في صنعاء، بسهولة ووضوح.
        </p>
      </div>

      <div className="hero-visual">
        <div className="hero-art-frame" aria-hidden="true">
          <HeroGeometry />
          <span className="hero-center-pin">
            <Icon name="pin" size={34} />
          </span>
        </div>
      </div>
    </header>
  )
}

function ColorPaletteSection() {
  const [copied, setCopied] = useState('')
  const [message, setMessage] = useState('')
  const timer = useRef(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy(hex) {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(hex)
      setCopied(hex)
      setMessage('تم نسخ ' + hex)
      timer.current = window.setTimeout(() => {
        setCopied('')
        setMessage('')
      }, 2200)
    } catch {
      setCopied('')
      setMessage('تعذّر النسخ تلقائيًا. يمكنك تحديد الرمز ونسخه يدويًا.')
    }
  }

  const featuredColors = colors.filter(c => c.featured)
  const supportingColors = colors.filter(c => !c.featured)

  const inspirations = [
    {
      file: 'sanaa-architecture.jpg',
      position: '42% 72%',
      title: 'العمارة الصنعانية',
      detail: 'دفء الواجهات الطينية وزخارف الجص الأبيض في صنعاء القديمة.',
      swatches: ['#E9DDCA', '#FAF9F6'],
    },
    {
      file: 'local-minibus.jpg',
      position: '50% 60%',
      title: 'المواصلات المحلية',
      detail: 'الخط الأصفر المميّز ولوحات المسار الخضراء على باصات صنعاء.',
      swatches: ['#FFB547', '#173D38'],
    },
    {
      file: 'qamariya-window.jpg',
      position: '50% 22%',
      title: 'القمريات الصنعانية',
      detail: 'تباين الأخضر العميق والضوء الذهبي ضمن التكوين الهندسي للقمرية.',
      swatches: ['#173D38', '#FFB547', '#182521'],
    },
  ]

  const contrastPairs = [
    {
      fg: '#182521',
      bg: '#FAF9F6',
      fgName: 'الحبر الداكن',
      bgName: 'الأبيض الدافئ',
      ratio: '15.05:1',
      level: 'AAA',
      note: 'نصوص المحتوى الأساسي',
    },
    {
      fg: '#173D38',
      bg: '#FAF9F6',
      fgName: 'الأخضر العميق',
      bgName: 'الأبيض الدافئ',
      ratio: '11.33:1',
      level: 'AAA',
      note: 'العناوين والروابط الرئيسية',
    },
    {
      fg: '#FAF9F6',
      bg: '#173D38',
      fgName: 'الأبيض الدافئ',
      bgName: 'الأخضر العميق',
      ratio: '11.33:1',
      level: 'AAA',
      note: 'الأزرار والخلفيات العميقة',
    },
    {
      fg: '#182521',
      bg: '#E9DDCA',
      fgName: 'الحبر الداكن',
      bgName: 'البيج التراثي',
      ratio: '11.82:1',
      level: 'AAA',
      note: 'النصوص على البطاقات الثانوية',
    },
    {
      fg: '#182521',
      bg: '#FFB547',
      fgName: 'الحبر الداكن',
      bgName: 'الأصفر الذهبي',
      ratio: '9.02:1',
      level: 'AAA',
      note: 'شارات الإبراز والإشارات البصرية',
    },
    {
      fg: '#FFB547',
      bg: '#173D38',
      fgName: 'الأصفر الذهبي',
      bgName: 'الأخضر العميق',
      ratio: '6.79:1',
      level: 'AA',
      note: 'العناوين البارزة والعناصر الدالة',
    },
  ]

  function renderSwatch(color) {
    const { hex, rgb, name, role, usage, ink, featured } = color
    const isLight = hex === '#FAF9F6' || hex === '#E9DDCA'
    const isCopied = copied === hex

    return (
      <article
        className={`swatch ${featured ? 'swatch-featured' : ''} ${isLight ? 'swatch-light' : ''}`}
        key={hex}
      >
        <div className="swatch-color" style={{ background: hex, color: ink }}>
          <span className="swatch-role">{role}</span>
          <span className="swatch-well-hex" lang="en" dir="ltr">{hex}</span>
        </div>

        <div className="swatch-caption">
          <div className="swatch-meta">
            <h3>{name}</h3>
            <p className="swatch-usage">{usage}</p>
          </div>

          <div className="swatch-specs">
            <div className="swatch-spec-row" dir="ltr">
              <span className="spec-key" lang="en">HEX</span>
              <div className="swatch-hex-action">
                <code>{hex}</code>
                <button
                  type="button"
                  className={isCopied ? 'is-copied' : ''}
                  aria-label={'نسخ ' + hex}
                  onClick={() => copy(hex)}
                >
                  <Icon name={isCopied ? 'check' : 'copy'} size={14} />
                  <span>{isCopied ? 'نُسخ' : 'نسخ'}</span>
                </button>
              </div>
            </div>
            <div className="swatch-spec-row" dir="ltr">
              <span className="spec-key" lang="en">RGB</span>
              <code className="spec-rgb">{rgb}</code>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <Section index={4}>
      <div className="color-intro">
        <h3 className="color-subtitle">ألوان مستوحاة من روح صنعاء</h3>
        <p className="color-description">
          تجمع ألوان فرزة بين دفء العمارة الصنعانية وألوان المواصلات المحلية، ضمن هوية بصرية عصرية تعكس الثقة والوضوح والبساطة.
        </p>
      </div>

      <div className="palette-system">
        <div className="palette-strip" aria-hidden="true">
          {colors.map(({ hex }) => (
            <span key={hex} style={{ background: hex }} />
          ))}
        </div>

        <div className="palette-featured-grid">
          {featuredColors.map(c => renderSwatch(c))}
        </div>

        <div className="palette-supporting-grid">
          {supportingColors.map(c => renderSwatch(c))}
        </div>

        <p className="copy-status" role="status">{message}</p>
      </div>

      <div className="color-subsection">
        <header className="color-sub-head">
          <h4>مصدر الإلهام اللوني</h4>
          <span className="color-sub-meta">3 مصادر إلهام</span>
        </header>

        <div className="color-inspiration-grid">
          {inspirations.map(({ file, position, title, detail, swatches }) => (
            <article className="color-insp-card" key={title}>
              <div className="color-insp-photo">
                <img
                  loading="lazy"
                  src={moodboardAsset(file)}
                  alt={title}
                  style={{ objectPosition: position }}
                />
              </div>
              <div className="color-insp-body">
                <div className="color-insp-dots" aria-hidden="true">
                  {swatches.map(hex => (
                    <span
                      key={hex}
                      className={`insp-dot ${hex === '#FAF9F6' ? 'insp-dot-paper' : ''}`}
                      style={{ background: hex }}
                      title={hex}
                    />
                  ))}
                </div>
                <h5>{title}</h5>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="color-subsection color-subsection-last">
        <header className="color-sub-head">
          <h4>التباين وإمكانية الوصول</h4>
          <span className="color-sub-meta">معيار التباين WCAG 2.1</span>
        </header>

        <div className="contrast-grid">
          {contrastPairs.map(({ fg, bg, fgName, bgName, ratio, level, note }) => {
            const needsBorder = bg === '#FAF9F6'
            return (
              <article className="contrast-card" key={fg + bg}>
                <div
                  className={`contrast-sample ${needsBorder ? 'contrast-sample-paper' : ''}`}
                  style={{ background: bg, color: fg }}
                >
                  <span className="contrast-glyphs">أب</span>
                  <span className="contrast-ratio-pill" style={{ borderColor: fg }} lang="en" dir="ltr">
                    {ratio} · {level}
                  </span>
                </div>
                <div className="contrast-info">
                  <div className="contrast-pair-names">
                    <strong>{fgName}</strong>
                    <span>على {bgName}</span>
                  </div>
                  <p className="contrast-note">{note}</p>
                  <div className="contrast-codes" lang="en" dir="ltr">
                    <span>{fg}</span>
                    <span>/</span>
                    <span>{bg}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

function TypographySection() {
  const weights = [
    ['Regular', 400, 'اعرف من فين تركب'],
    ['Medium', 500, 'اعرف من فين تركب'],
    ['SemiBold', 600, 'اعرف من فين تركب'],
    ['Bold', 700, 'اعرف من فين تركب'],
    ['ExtraBold', 800, 'اعرف من فين تركب'],
  ]

  const scale = [
    {
      role: 'Display',
      size: '48px',
      weightLabel: 'ExtraBold',
      weight: 800,
      lineHeight: '1.2',
      sample: 'اعرف من فين تركب',
    },
    {
      role: 'H1',
      size: '32px',
      weightLabel: 'Bold',
      weight: 700,
      lineHeight: '1.3',
      sample: 'دليلك للمواصلات العامة في صنعاء',
    },
    {
      role: 'H2',
      size: '24px',
      weightLabel: 'Bold',
      weight: 700,
      lineHeight: '1.35',
      sample: 'المسارات المتاحة إلى وجهتك',
    },
    {
      role: 'H3',
      size: '20px',
      weightLabel: 'SemiBold',
      weight: 600,
      lineHeight: '1.45',
      sample: 'نقطة الركوب وأماكن التبديل',
    },
    {
      role: 'Body Large',
      size: '18px',
      weightLabel: 'Regular',
      weight: 400,
      lineHeight: '1.75',
      sample: 'اختر خط السير الأنسب لرحلتك اليومية بسهولة ووضوح.',
    },
    {
      role: 'Body',
      size: '16px',
      weightLabel: 'Regular',
      weight: 400,
      lineHeight: '1.8',
      sample: 'اركب من جولة التحرير باتجاه شارع الزبيري، ثم انزل بالقرب من المعلم الأقرب لوجهتك.',
    },
    {
      role: 'Button',
      size: '14px',
      weightLabel: 'SemiBold',
      weight: 600,
      lineHeight: '1.2',
      sample: 'عرض تفاصيل المسار',
      isButton: true,
    },
    {
      role: 'Caption',
      size: '12px',
      weightLabel: 'Medium',
      weight: 500,
      lineHeight: '1.6',
      sample: 'المسارات والإرشادات تعتمد على المعالم المحلية في صنعاء.',
    },
  ]

  return (
    <Section index={5}>
      <div className="type-intro">
        <h3 className="type-subtitle">حروف بروح محلية وطابع عصري</h3>
        <p className="type-description">
          تعتمد فرزة على خط Cairo لما يتميز به من وضوح وبساطة وتكوين هندسي عصري، ينسجم مع الهوية المحلية ويعزز سهولة القراءة في الواجهات الرقمية.
        </p>
      </div>

      <div className="type-subsection">
        <header className="type-sub-head">
          <h4>عائلة الخط</h4>
        </header>

        <div className="type-specimen-board">
          <div className="type-specimen-hero">
            <div className="type-hero-ar">
              <span className="type-hero-brand">فرزة</span>
              <span className="type-hero-tagline">اعرف من فين تركب</span>
            </div>
            <div className="type-hero-en" dir="ltr">
              <strong lang="en">Cairo</strong>
              <span>عائلة خط واحدة للعربية والإنجليزية</span>
            </div>
          </div>

          <div className="type-charset-grid">
            <div className="type-charset-block">
              <span className="type-charset-label">الحروف العربية</span>
              <p className="type-charset-ar">
                أ ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي ة
              </p>
            </div>

            <div className="type-charset-block">
              <span className="type-charset-label" lang="en">English Alphabet</span>
              <p className="type-charset-en" lang="en" dir="ltr">
                <span>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</span>
                <span>a b c d e f g h i j k l m n o p q r s t u v w x y z</span>
              </p>
            </div>

            <div className="type-charset-block type-charset-nums">
              <span className="type-charset-label" lang="en">Numbers 0–9</span>
              <p className="type-charset-digits" lang="en" dir="ltr">
                0 1 2 3 4 5 6 7 8 9
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="type-subsection">
        <header className="type-sub-head">
          <h4>أوزان الخط</h4>
          <span className="type-sub-meta">5 أوزان من 400 إلى 800</span>
        </header>

        <div className="type-weights-card">
          {weights.map(([label, weight, sample]) => (
            <div className="type-weight-row" key={weight}>
              <span className="type-weight-glyph" style={{ fontWeight: weight }} aria-hidden="true">
                أب
              </span>
              <span className="type-weight-sample" style={{ fontWeight: weight }}>
                {sample}
              </span>
              <span className="type-weight-spec" lang="en" dir="ltr">
                <span>{label}</span>
                <b>{weight}</b>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="type-subsection">
        <header className="type-sub-head">
          <h4>سلم المقاسات</h4>
          <span className="type-sub-meta">8 مستويات نصية</span>
        </header>

        <div className="type-scale-list">
          {scale.map(({ role, size, weightLabel, weight, lineHeight, sample, isButton }) => (
            <article className="type-scale-row" key={role}>
              <div className="type-scale-meta" lang="en" dir="ltr">
                <strong className="scale-role">{role}</strong>
                <div className="scale-specs">
                  <span>{size}</span>
                  <span>·</span>
                  <span>{weightLabel} {weight}</span>
                  <span>·</span>
                  <span>LH {lineHeight}</span>
                </div>
              </div>
              <div className="type-scale-preview">
                {isButton ? (
                  <span
                    className="scale-button-sample"
                    style={{ fontSize: size, fontWeight: weight, lineHeight }}
                  >
                    {sample}
                  </span>
                ) : (
                  <p
                    className="scale-text-sample"
                    style={{ fontSize: size, fontWeight: weight, lineHeight }}
                  >
                    {sample}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="type-subsection type-subsection-last">
        <header className="type-sub-head">
          <h4>التشابه البصري مع القمرية الصنعانية</h4>
        </header>

        <div className="type-inspiration-wrap">
          <div className="type-compare-grid">
            <figure className="type-compare-card">
              <div className="type-letter-stage">
                <svg className="type-letter-guide" viewBox="0 0 240 180" fill="none" aria-hidden="true">
                  <path d="M 48 142 A 72 72 0 0 1 192 142" stroke="#FFB547" strokeOpacity="0.65" strokeWidth="1.25" strokeDasharray="4 4" />
                  <line x1="36" y1="142" x2="204" y2="142" stroke="#173D38" strokeOpacity="0.2" strokeWidth="1" />
                </svg>
                <span className="type-letter-glyph">ة</span>
              </div>
              <figcaption>التكوين الهندسي المقوّس لحرف «ة» في خط Cairo</figcaption>
            </figure>

            <figure className="type-compare-card">
              <div className="type-qamariya-frame">
                <img
                  loading="lazy"
                  src={moodboardAsset('qamariya-window.jpg')}
                  alt="القمرية الصنعانية التقليدية بقوسها الهندسي المتوازن"
                />
              </div>
              <figcaption>القوس الهندسي المتوازن في القمرية الصنعانية</figcaption>
            </figure>
          </div>

          <div className="type-inspiration-copy">
            <p className="type-insp-lead">
              يُبرز الشكل الدائري المقوّس لحرف «ة» في خط Cairo تشابهًا بصريًا لافتًا مع استدارة القمرية الصنعانية وتوازنها الهندسي، مما يعزّز انسجام الخط مع الطابع المحلي لهوية فرزة.
            </p>
            <p className="type-insp-note">
              يُقدَّم هذا الترابط بوصفه تشابهًا بصريًا ينسجم مع هوية فرزة، وليس ادعاءً بأن القمرية هي مصدر التصميم الأصلي لخط Cairo.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

function LogoSection() {
  const [downloadNote, setDownloadNote] = useState('')

  const primarySrc = brandImageAsset('farza-logo-primary.png')
  const reversedSrc = brandImageAsset('farza-logo-reversed.png') + '?v=2'
  const monoDarkSrc = brandImageAsset('farza-logo-mono-dark.png')
  const monoLightSrc = brandImageAsset('farza-logo-mono-light.png')
  const appIconSrc = brandImageAsset('farza-app-icon.png') + '?v=2'

  async function downloadTaglineLogo() {
    try {
      await document.fonts.ready
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.src = primarySrc
      await new Promise((resolve, reject) => {
        img.onload = resolve
        img.onerror = reject
      })
      const canvas = document.createElement('canvas')
      canvas.width = 1400
      canvas.height = 920
      const ctx = canvas.getContext('2d')
      const logoW = 920
      const logoH = Math.round((img.naturalHeight / img.naturalWidth) * logoW)
      const logoX = Math.round((canvas.width - logoW) / 2)
      const logoY = 120
      ctx.drawImage(img, logoX, logoY, logoW, logoH)
      ctx.direction = 'rtl'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = '#173D38'
      ctx.font = '700 62px "Cairo Variable", Cairo, sans-serif'
      ctx.fillText('اعرف من فين تركب', canvas.width / 2, logoY + logoH + 115)
      const url = canvas.toDataURL('image/png')
      const a = document.createElement('a')
      a.href = url
      a.download = 'farza-logo-tagline.png'
      a.click()
      setDownloadNote('تم تجهيز وتحميل ملف الشعار مع الشعار اللفظي (farza-logo-tagline.png).')
    } catch {
      setDownloadNote('تعذّر إنشاء ملف الشعار مع الشعار اللفظي في هذا المتصفح.')
    }
  }

  const conceptPoints = [
    {
      num: '01',
      title: 'رمز تحديد الموقع',
      body: 'يحل محل نقطة حرف الفاء، ويعبر عن التنقل ومعرفة الطريق والوصول إلى الوجهة.',
    },
    {
      num: '02',
      title: 'الحروف الهندسية',
      body: 'تعكس البساطة والحداثة والوضوح.',
    },
    {
      num: '03',
      title: 'القمرية الصنعانية',
      body: 'تظهر لمستها البصرية في تصميم حرف التاء المربوطة، لتعكس ارتباط العلامة بالهوية المحلية.',
    },
    {
      num: '04',
      title: 'الألوان',
      body: 'يعكس الأخضر العميق الثقة والاستقرار، بينما يعبر الأصفر الذهبي عن الحركة والحيوية.',
    },
  ]

  const variations = [
    {
      id: 'tagline',
      ar: 'مع الشعار اللفظي',
      en: 'Logo with Tagline',
      surface: 'light',
      src: primarySrc,
      tagline: 'اعرف من فين تركب',
      file: 'farza-logo-tagline.png',
      isDynamicTagline: true,
      note: 'الشعار مع العبارة «اعرف من فين تركب».',
    },
    {
      id: 'reversed',
      ar: 'الشعار المعكوس',
      en: 'Reversed Logo',
      surface: 'green',
      src: reversedSrc,
      file: 'farza-logo-reversed.png',
      note: 'شعار باللون الأبيض الدافئ على خلفية خضراء.',
    },
    {
      id: 'mono-dark',
      ar: 'أحادي اللون الداكن',
      en: 'Monochrome Dark',
      surface: 'sand',
      src: monoDarkSrc,
      file: 'farza-logo-mono-dark.png',
      note: 'نسخة داكنة للخلفيات الفاتحة والطباعة.',
    },
    {
      id: 'mono-light',
      ar: 'أحادي اللون الفاتح',
      en: 'Monochrome Light',
      surface: 'ink',
      src: monoLightSrc,
      file: 'farza-logo-mono-light.png',
      note: 'نسخة فاتحة للخلفيات الداكنة.',
    },
  ]

  const misuseItems = [
    {
      id: 'recolor',
      title: 'تغيير ألوان الشعار',
      detail: 'لا تغيّر ألوان الشعار المعتمدة.',
      mod: 'misuse-recolor',
    },
    {
      id: 'stretch',
      title: 'تمديد الشعار أو ضغطه',
      detail: 'لا تشوّه نسب الشعار الأصلية.',
      mod: 'misuse-stretch',
    },
    {
      id: 'rotate',
      title: 'تدوير الشعار',
      detail: 'لا تقم بإمالة الشعار أو تدويره.',
      mod: 'misuse-rotate',
    },
    {
      id: 'effects',
      title: 'إضافة الظلال والتأثيرات',
      detail: 'تجنّب الظلال والتأثيرات البصرية.',
      mod: 'misuse-effects',
    },
  ]

  const iconSizes = [112, 72, 52, 36, 24]

  return (
    <Section index={6}>
      <div className="logo-intro">
        <h3 className="logo-subtitle">شعار يجمع بين المكان والهوية</h3>
        <p className="logo-description">
          يجمع شعار فرزة بين التكوين الهندسي للحروف العربية ورمز تحديد الموقع، ليعبر عن فكرة التنقل ومعرفة الطريق، مع لمسة بصرية مستوحاة من الهوية الصنعانية.
        </p>
        <p className="logo-proposal-note">
          يُعرَض الشعار الرئيسي بالملف الرسمي الأصلي دون تعديل، بينما تُقدَّم النسخ المشتقة وإرشادات الاستخدام وأيقونة التطبيق كمقترحات للمراجعة البصرية قبل الاعتماد النهائي.
        </p>
      </div>

      {/* 1. Primary Logo */}
      <div className="logo-subsection logo-subsection-first">
        <header className="logo-sub-head">
          <h4>الشعار الرئيسي</h4>
          <a className="logo-dl-btn" href={primarySrc} download="farza-logo-primary.png">
            <Icon name="download" size={14} />
            <span>تحميل PNG</span>
          </a>
        </header>

        <div className="logo-primary-stage">
          <img
            className="logo-primary-img"
            src={primarySrc}
            alt="الشعار الرسمي لفرزة"
          />
          <span className="logo-stage-meta">
            الملف الرسمي بصيغة PNG بأبعاد 1024 × 591 بكسل
          </span>
        </div>
      </div>

      {/* 2. Logo Concept */}
      <div className="logo-subsection">
        <header className="logo-sub-head">
          <h4>فكرة الشعار</h4>
          <span className="logo-sub-meta">4 عناصر رئيسية</span>
        </header>

        <div className="logo-anatomy-stage">
          <div className="logo-anatomy-figure">
            <img src={primarySrc} alt="تشريح عناصر شعار فرزة" />
            <span className="anatomy-pin anatomy-pin-1" aria-hidden="true">
              <b lang="en">01</b>
            </span>
            <span className="anatomy-pin anatomy-pin-2" aria-hidden="true">
              <b lang="en">02</b>
            </span>
            <span className="anatomy-pin anatomy-pin-3" aria-hidden="true">
              <b lang="en">03</b>
            </span>
            <span className="anatomy-pin anatomy-pin-4" aria-hidden="true">
              <b lang="en">04</b>
            </span>
          </div>
        </div>

        <div className="logo-details">
          {conceptPoints.map(({ num, title, body }) => (
            <article className="logo-spec-card" key={num}>
              <span className="spec-num" lang="en">{num}</span>
              <div>
                <h5>{title}</h5>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 3. Logo Variations */}
      <div className="logo-subsection logo-subsection-vars">
        <header className="logo-sub-head">
          <h4>نسخ الشعار</h4>
          <span className="logo-sub-meta">4 نسخ بصيغة PNG</span>
        </header>

        <div className="logo-variations-grid">
          {variations.map(item => (
            <article className={`logo-var-card logo-var-${item.id}`} key={item.id}>
              <div className={`logo-var-stage logo-surface-${item.surface}`}>
                <img src={item.src} alt={item.ar} />
                {item.tagline && (
                  <span className="logo-var-tagline">{item.tagline}</span>
                )}
              </div>
              <div className="logo-var-footer">
                <div className="logo-var-meta">
                  <h5>{item.ar}</h5>
                  <p>{item.note}</p>
                </div>
                <div className="logo-var-action">
                  {item.isDynamicTagline ? (
                    <button
                      type="button"
                      className="logo-dl-btn-sm"
                      onClick={downloadTaglineLogo}
                    >
                      <Icon name="download" size={12} />
                      <span lang="en">PNG</span>
                    </button>
                  ) : (
                    <a className="logo-dl-btn-sm" href={item.src} download={item.file}>
                      <Icon name="download" size={12} />
                      <span lang="en">PNG</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        {downloadNote && (
          <p className="logo-download-status" role="status">{downloadNote}</p>
        )}
      </div>

      {/* 4. Clear Space */}
      <div className="logo-subsection">
        <header className="logo-sub-head">
          <h4>المساحة الآمنة</h4>
          <span className="logo-sub-meta">الحد الأدنى 1X من كل جهة</span>
        </header>

        <div className="logo-clearspace-layout">
          <div className="clearspace-diagram" aria-label="مخطط المساحة الآمنة حول الشعار بمقدار وحدة X من جميع الجهات">
            <div className="clearspace-outer">
              <span className="cs-corner cs-corner-1" aria-hidden="true" />
              <span className="cs-zone cs-zone-top" lang="en">X</span>
              <span className="cs-corner cs-corner-2" aria-hidden="true" />

              <span className="cs-zone cs-zone-start" lang="en">X</span>
              <div className="clearspace-inner">
                <img src={primarySrc} alt="الشعار الرئيسي داخل حدود المساحة الآمنة" />
                <span className="cs-unit-highlight" aria-hidden="true">
                  <b lang="en">X</b>
                </span>
              </div>
              <span className="cs-zone cs-zone-end" lang="en">X</span>

              <span className="cs-corner cs-corner-3" aria-hidden="true" />
              <span className="cs-zone cs-zone-bottom" lang="en">X</span>
              <span className="cs-corner cs-corner-4" aria-hidden="true" />
            </div>
          </div>

          <div className="clearspace-notes">
            <div className="cs-unit-pill">
              <span className="cs-unit-box" aria-hidden="true">X</span>
              <div>
                <strong>وحدة القياس X</strong>
                <span>مشتقة من عرض النقطة الهندسية المربعة فوق حرف «ز».</span>
              </div>
            </div>
            <p>
              للحفاظ على حضور الشعار ووضوحه، يجب ترك مساحة آمنة خالية لا تقل عن <strong>1X</strong> من جميع الجهات الأربع حول الشعار، دون تداخل نصوص أو أيقونات أو حدود أخرى.
            </p>
          </div>
        </div>
      </div>

      {/* 5. Logo Misuse */}
      <div className="logo-subsection logo-subsection-misuse">
        <header className="logo-sub-head">
          <h4>الاستخدامات الخاطئة</h4>
          <span className="logo-sub-meta">4 استخدامات ممنوعة</span>
        </header>

        <div className="misuse-grid">
          {misuseItems.map(({ id, title, detail, mod }) => (
            <article className="misuse-card" key={id}>
              <div className={`misuse-stage ${mod}`}>
                <span className="misuse-x" aria-hidden="true">
                  <Icon name="close" size={12} />
                </span>
                <img src={primarySrc} alt={title} />
              </div>
              <div className="misuse-body">
                <h5>{title}</h5>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 6. App Icon */}
      <div className="logo-subsection logo-subsection-last logo-subsection-appicon">
        <header className="logo-sub-head">
          <h4>أيقونة التطبيق</h4>
          <a className="logo-dl-btn-sm" href={appIconSrc} download="farza-app-icon.png">
            <Icon name="download" size={13} />
            <span>تحميل PNG</span>
          </a>
        </header>

        <div className="appicon-layout">
          <div className="appicon-showcase">
            <div className="appicon-hero-row">
              <div className="appicon-hero-tile">
                <img src={appIconSrc} alt="مقترح أيقونة تطبيق فرزة" />
              </div>
              <div className="appicon-rationale">
                <h5>القمرية ورمز تحديد الموقع</h5>
                <p>
                  تجمع الأيقونة المقترحة بين القوس المدبب للقمرية الصنعانية بخط أخضر عميق خفيف ومتوازن، ورمز تحديد الموقع بالأخضر العميق ونقطته الصفراء الذهبية، على خلفية بيضاء نقية لوضوح عالٍ في المقاسات الصغيرة.
                </p>
              </div>
            </div>

            <div className="appicon-sizes-card">
              <div className="appicon-sizes-head">
                <span>اختبار الوضوح بالمقاسات المختلفة</span>
                <span className="appicon-sizes-meta">5 مقاسات من 112px إلى 24px</span>
              </div>
              <div className="appicon-sizes-row">
                {iconSizes.map(px => (
                  <div className="appicon-size-item" key={px}>
                    <div
                      className="appicon-size-tile"
                      style={{ width: `${px}px`, height: `${px}px` }}
                    >
                      <img src={appIconSrc} alt={`أيقونة فرزة بمقاس ${px} بكسل`} />
                    </div>
                    <strong lang="en" dir="ltr">{px}px</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="phone-preview-col">
            <div className="iphone15-shell" aria-label="معاينة أيقونة تطبيق فرزة على شاشة iPhone 15 Pro">
              <span className="iphone-btn iphone-btn-action" aria-hidden="true" />
              <span className="iphone-btn iphone-btn-vol-up" aria-hidden="true" />
              <span className="iphone-btn iphone-btn-vol-down" aria-hidden="true" />
              <span className="iphone-btn iphone-btn-power" aria-hidden="true" />

              <div className="iphone15-screen">
                <div className="ios-statusbar" dir="ltr">
                  <span className="ios-time">9:41</span>
                  <div className="ios-island" aria-hidden="true">
                    <span className="ios-lens" />
                  </div>
                  <div className="ios-indicators" aria-hidden="true">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
                      <rect x="0" y="6.5" width="2.3" height="3.5" rx="0.6" />
                      <rect x="3.6" y="4.5" width="2.3" height="5.5" rx="0.6" />
                      <rect x="7.2" y="2.3" width="2.3" height="7.7" rx="0.6" />
                      <rect x="10.8" y="0" width="2.3" height="10" rx="0.6" />
                    </svg>
                    <svg width="13" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                      <path d="M1.5 4.2a9.5 9.5 0 0 1 13 0" />
                      <path d="M4.2 7a5.6 5.6 0 0 1 7.6 0" />
                      <circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none" />
                    </svg>
                    <svg width="20" height="10" viewBox="0 0 24 12" fill="none">
                      <rect x="0.8" y="1" width="19.5" height="10" rx="2.6" stroke="currentColor" strokeWidth="1.3" opacity="0.65" />
                      <rect x="2.6" y="2.8" width="15.5" height="6.4" rx="1.4" fill="currentColor" />
                      <path d="M21.8 4.2v3.6a1.4 1.4 0 0 0 0-3.6z" fill="currentColor" opacity="0.55" />
                    </svg>
                  </div>
                </div>

                <div className="ios-widget" aria-hidden="true">
                  <div className="ios-widget-top">
                    <span>صنعاء</span>
                    <span className="ios-widget-temp" lang="en" dir="ltr">23°</span>
                  </div>
                  <span className="ios-widget-sub">الجمعة · سماء صافية</span>
                </div>

                <div className="ios-grid">
                  <div className="ios-app">
                    <span className="ios-icon ios-icon-cal" aria-hidden="true">
                      <small>الجمعة</small>
                      <b lang="en">27</b>
                    </span>
                    <span className="ios-app-name">التقويم</span>
                  </div>

                  <div className="ios-app ios-app-farza">
                    <img className="ios-farza-icon" src={appIconSrc} alt="أيقونة تطبيق فرزة" />
                    <span className="ios-app-name">فرزة</span>
                  </div>

                  <div className="ios-app">
                    <span className="ios-icon ios-icon-maps" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" />
                        <path d="M9 4v14 M15 6v14" />
                      </svg>
                    </span>
                    <span className="ios-app-name">الخرائط</span>
                  </div>

                  <div className="ios-app">
                    <span className="ios-icon ios-icon-weather" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <circle cx="12" cy="12" r="4" fill="#FFB547" stroke="#FFB547" />
                        <path d="M12 3v2 M12 19v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M3 12h2 M19 12h2" />
                      </svg>
                    </span>
                    <span className="ios-app-name">الطقس</span>
                  </div>

                  <div className="ios-app">
                    <span className="ios-icon ios-icon-notes" aria-hidden="true">
                      <span className="ios-notes-cap" />
                      <span className="ios-notes-line" />
                      <span className="ios-notes-line" />
                    </span>
                    <span className="ios-app-name">الملاحظات</span>
                  </div>

                  <div className="ios-app">
                    <span className="ios-icon ios-icon-clock" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <circle cx="12" cy="12" r="8" />
                        <path d="M12 7.5V12l3 2" />
                      </svg>
                    </span>
                    <span className="ios-app-name">الساعة</span>
                  </div>

                  <div className="ios-app">
                    <span className="ios-icon ios-icon-photos" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="16" rx="2.5" />
                        <path d="M3 16l5-5 4 4 3-3 6 5" />
                        <circle cx="9" cy="9" r="1.2" fill="currentColor" stroke="none" />
                      </svg>
                    </span>
                    <span className="ios-app-name">الصور</span>
                  </div>

                  <div className="ios-app">
                    <span className="ios-icon ios-icon-settings" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M12 4v2 M12 18v2 M4 12h2 M18 12h2 M6.3 6.3l1.4 1.4 M16.3 16.3l1.4 1.4 M17.7 6.3l-1.4 1.4 M7.7 16.3l-1.4 1.4" />
                      </svg>
                    </span>
                    <span className="ios-app-name">الإعدادات</span>
                  </div>

                  <div className="ios-app">
                    <span className="ios-icon ios-icon-mail" aria-hidden="true">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="M3 7l9 6 9-6" />
                      </svg>
                    </span>
                    <span className="ios-app-name">البريد</span>
                  </div>

                  <div className="ios-app">
                    <span className="ios-icon ios-icon-camera" aria-hidden="true">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 8h3l1.5-2h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8z" />
                        <circle cx="12" cy="14" r="3" />
                      </svg>
                    </span>
                    <span className="ios-app-name">الكاميرا</span>
                  </div>

                  <div className="ios-app">
                    <span className="ios-icon ios-icon-store" aria-hidden="true">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 4l6.5 13H5.5L12 4z" />
                        <path d="M8.5 13h7" />
                      </svg>
                    </span>
                    <span className="ios-app-name">المتجر</span>
                  </div>

                  <div className="ios-app">
                    <span className="ios-icon ios-icon-files" aria-hidden="true">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
                      </svg>
                    </span>
                    <span className="ios-app-name">الملفات</span>
                  </div>
                </div>

                <div className="ios-search-pill" aria-hidden="true">
                  <span>بحث</span>
                </div>

                <div className="ios-dock" aria-hidden="true">
                  <span className="ios-dock-icon ios-dock-phone">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z" />
                    </svg>
                  </span>
                  <span className="ios-dock-icon ios-dock-web">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <circle cx="12" cy="12" r="8" />
                      <path d="M15.5 8.5l-2.2 5.2-5.2 2.2 2.2-5.2z" />
                    </svg>
                  </span>
                  <span className="ios-dock-icon ios-dock-msg">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 14a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
                    </svg>
                  </span>
                  <span className="ios-dock-icon ios-dock-music">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18V6l10-2v12" />
                      <circle cx="7" cy="18" r="2" />
                      <circle cx="17" cy="16" r="2" />
                    </svg>
                  </span>
                </div>

                <div className="ios-home-indicator" aria-hidden="true" />
              </div>
            </div>
            <p className="phone-caption" lang="en" dir="ltr">iPhone 15 Pro · 393 × 852</p>
          </div>
        </div>
      </div>
    </Section>
  )
}

function UiComponentsSection() {
  const [sheetState, setSheetState] = useState('expanded')

  const uiIcons = [
    ['bus', 'Bus'],
    ['walk', 'Walk'],
    ['dropoff', 'Dropoff'],
    ['transfer', 'Transfer'],
    ['pin', 'Pin'],
    ['search', 'Search'],
    ['close', 'Close'],
    ['back', 'Back'],
    ['chevron', 'Chevron'],
    ['locate', 'Locate'],
  ]

  const buttonStates = [
    { key: 'default', ar: 'افتراضي', en: 'Default' },
    { key: 'pressed', ar: 'مضغوط', en: 'Pressed' },
    { key: 'disabled', ar: 'معطّل', en: 'Disabled' },
    { key: 'loading', ar: 'تحميل', en: 'Loading' },
  ]

  const mapMarkers = [
    { kind: 'current', icon: 'locate', label: 'موقعي الحالي' },
    { kind: 'start', icon: 'bus', label: 'انطلاق' },
    { kind: 'dest', icon: 'pin', label: 'وجهة' },
    { kind: 'transfer', icon: 'transfer', label: 'تبديل' },
    { kind: 'walk', icon: 'walk', label: 'مشي' },
    { kind: 'dropoff', icon: 'dropoff', label: 'نزول' },
  ]

  return (
    <Section index={7}>
      <div className="ui-intro">
        <p className="ui-description">
          مكونات واجهة تطبيق فرزة بنظام RTL وخط Cairo مع حالات تفاعل واضحة وأهداف لمس متوازنة، وفق مكتبة المكونات المعتمدة.
        </p>
      </div>

      {/* 01 · Icons */}
      <div className="ui-category ui-category-first">
        <header className="ui-cat-head">
          <h4>الأيقونات</h4>
          <span className="ui-cat-note">أيقونات المخططات الأصلية بمقاس 24px</span>
        </header>

        <div className="ui-icons-grid">
          {uiIcons.map(([name, label]) => (
            <div className="ui-icon-tile" key={name}>
              <span className="ui-icon-glyph" aria-hidden="true">
                <Icon name={name} size={22} strokeWidth={1.75} />
              </span>
              <span className="ui-icon-name" lang="en">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 02 · Buttons */}
      <div className="ui-category">
        <header className="ui-cat-head">
          <h4>الأزرار</h4>
          <span className="ui-cat-note">حالات افتراضية، ضغط، تعطيل وتحميل بأهداف لمس 48px</span>
        </header>

        <div className="ui-buttons-board">
          <div className="ui-btn-row">
            <span className="ui-row-label">زر رئيسي</span>
            <div className="ui-btn-states">
              {buttonStates.map(({ key, ar }) => (
                <div className="ui-state-cell" key={key}>
                  <span className={`ui-btn ui-btn-primary is-${key}`}>
                    {key === 'loading' ? (
                      <>
                        <span className="ui-dots" aria-hidden="true"><i /><i /><i /></span>
                        <span>جارٍ التحميل...</span>
                      </>
                    ) : (
                      'تأكيد نقطة الانطلاق'
                    )}
                  </span>
                  <span className="ui-state-cap">{ar}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ui-btn-row">
            <span className="ui-row-label">زر ثانوي</span>
            <div className="ui-btn-states">
              {buttonStates.map(({ key, ar }) => (
                <div className="ui-state-cell" key={key}>
                  <span className={`ui-btn ui-btn-secondary is-${key}`}>
                    {key === 'loading' ? (
                      <>
                        <span className="ui-dots ui-dots-dark" aria-hidden="true"><i /><i /><i /></span>
                        <span>جارٍ التحميل...</span>
                      </>
                    ) : (
                      'إعادة المحاولة'
                    )}
                  </span>
                  <span className="ui-state-cap">{ar}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ui-btn-row">
            <div className="ui-row-label-head">
              <span className="ui-row-label">زر الإبراز</span>
              <span className="ui-row-hint">لإبراز أزرار الإجراءات المهمة، خصوصًا على الخلفيات الداكنة.</span>
            </div>
            <div className="ui-btn-states">
              {buttonStates.map(({ key, ar }) => (
                <div className="ui-state-cell" key={key}>
                  <span className={`ui-btn ui-btn-accent is-${key}`}>
                    {key === 'loading' ? (
                      <>
                        <span className="ui-dots" aria-hidden="true"><i /><i /><i /></span>
                        <span>جارٍ التحميل...</span>
                      </>
                    ) : (
                      'ابدأ رحلتك'
                    )}
                  </span>
                  <span className="ui-state-cap">{ar}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ui-btn-row ui-btn-row-icons">
            <span className="ui-row-label">زر الرجوع</span>
            <div className="ui-icon-btn-states">
              {[
                ['default', 'افتراضي'],
                ['pressed', 'مضغوط'],
                ['disabled', 'معطّل'],
              ].map(([key, ar]) => (
                <div className="ui-state-cell ui-state-cell-inline" key={key}>
                  <span className={`ui-back-btn is-${key}`} aria-hidden="true">
                    <Icon name="back" size={20} />
                  </span>
                  <span className="ui-state-cap">{ar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 03 · Search */}
      <div className="ui-category">
        <header className="ui-cat-head">
          <h4>البحث ونتائج الأماكن</h4>
          <span className="ui-cat-note">بحث عربي ونتائج الأماكن باتجاه RTL</span>
        </header>

        <div className="ui-search-board">
          <div className="ui-search-fields">
            <div className="ui-state-cell">
              <div className="ui-search-field">
                <Icon name="search" size={18} />
                <span className="ui-search-placeholder">إلى أين تريد الذهاب؟</span>
              </div>
              <span className="ui-state-cap">افتراضي</span>
            </div>

            <div className="ui-state-cell">
              <div className="ui-search-field is-focused">
                <Icon name="search" size={18} />
                <span className="ui-search-value">أشتي أروح خلف الكريمي</span>
                <span className="ui-search-clear" aria-hidden="true">
                  <Icon name="close" size={15} />
                </span>
              </div>
              <span className="ui-state-cap">نشط مع نص</span>
            </div>

            <div className="ui-state-cell">
              <div className="ui-search-field is-filled">
                <Icon name="search" size={18} />
                <span className="ui-search-value">أشتي أروح خلف الكريمي</span>
                <span className="ui-search-clear" aria-hidden="true">
                  <Icon name="close" size={15} />
                </span>
              </div>
              <span className="ui-state-cap">مُعبّأ</span>
            </div>

            <div className="ui-state-cell">
              <div className="ui-search-field is-disabled">
                <Icon name="search" size={18} />
                <span className="ui-search-placeholder">إلى أين تريد الذهاب؟</span>
              </div>
              <span className="ui-state-cap">معطّل</span>
            </div>
          </div>

          <div className="ui-search-results">
            <div className="ui-state-cell">
              <div className="ui-place-row">
                <span className="ui-place-pin" aria-hidden="true">
                  <Icon name="pin" size={18} />
                </span>
                <div className="ui-place-text">
                  <strong>خلف الكريمي</strong>
                  <span>شارع المقالح، صنعاء</span>
                </div>
                <span className="ui-place-chev" aria-hidden="true">
                  <Icon name="chevron" size={16} />
                </span>
              </div>
              <span className="ui-state-cap">نتيجة بحث · افتراضي</span>
            </div>

            <div className="ui-state-cell">
              <div className="ui-place-row is-pressed">
                <span className="ui-place-pin" aria-hidden="true">
                  <Icon name="pin" size={18} />
                </span>
                <div className="ui-place-text">
                  <strong>خلف الكريمي</strong>
                  <span>شارع المقالح، صنعاء</span>
                </div>
                <span className="ui-place-chev" aria-hidden="true">
                  <Icon name="chevron" size={16} />
                </span>
              </div>
              <span className="ui-state-cap">نتيجة بحث · مضغوط</span>
            </div>
          </div>
        </div>
      </div>

      {/* 04 · Map */}
      <div className="ui-category">
        <header className="ui-cat-head">
          <h4>علامات الخريطة</h4>
          <span className="ui-cat-note">علامات المسار وأداة إعادة التمركز بالرمز والنص دون الاعتماد على اللون وحده</span>
        </header>

        <div className="ui-map-board">
          <div className="ui-map-group">
            <span className="ui-row-label">علامات المسار</span>
            <div className="ui-markers-row">
              {mapMarkers.map(({ kind, icon, label }) => (
                <div className="ui-marker-item" key={kind}>
                  <span className={`ui-marker ui-marker-${kind}`} aria-hidden="true">
                    <Icon name={icon} size={19} strokeWidth={1.85} />
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ui-map-group">
            <span className="ui-row-label">أداة إعادة التمركز</span>
            <div className="ui-recenter-row">
              {[
                ['default', 'افتراضي'],
                ['pressed', 'مضغوط'],
                ['disabled', 'معطّل'],
                ['loading', 'تحميل'],
              ].map(([key, ar]) => (
                <div className="ui-state-cell ui-state-cell-inline" key={key}>
                  <span className={`ui-recenter-btn is-${key}`} aria-hidden="true">
                    {key === 'loading' ? (
                      <span className="ui-dots ui-dots-dark"><i /><i /><i /></span>
                    ) : (
                      <Icon name="locate" size={19} />
                    )}
                  </span>
                  <span className="ui-state-cap">{ar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 05 · Routes and steps */}
      <div className="ui-category">
        <header className="ui-cat-head">
          <h4>المسارات والخطوات</h4>
          <span className="ui-cat-note">مسار مباشر أو تبديل واحد فقط ببيانات توضيحية</span>
        </header>

        <div className="ui-routes-board">
          <div className="ui-sequences-row">
            <div className="ui-seq-block">
              <span className="ui-row-label">تسلسل خطوات المسار المباشر</span>
              <div className="ui-seq-track" aria-label="مشي ثم باص ثم مشي ثم وجهة">
                <span className="ui-marker ui-marker-walk"><Icon name="walk" size={18} strokeWidth={1.85} /></span>
                <span className="ui-seq-line" />
                <span className="ui-marker ui-marker-start"><Icon name="bus" size={18} strokeWidth={1.85} /></span>
                <span className="ui-seq-line" />
                <span className="ui-marker ui-marker-walk"><Icon name="walk" size={18} strokeWidth={1.85} /></span>
                <span className="ui-seq-line" />
                <span className="ui-marker ui-marker-dest"><Icon name="pin" size={18} strokeWidth={1.85} /></span>
              </div>
            </div>

            <div className="ui-seq-block">
              <span className="ui-row-label">تسلسل خطوات مسار التبديل الواحد</span>
              <div className="ui-seq-track" aria-label="مشي ثم باص ثم تبديل ثم باص ثم نزول ثم وجهة">
                <span className="ui-marker ui-marker-walk"><Icon name="walk" size={18} strokeWidth={1.85} /></span>
                <span className="ui-seq-line" />
                <span className="ui-marker ui-marker-start"><Icon name="bus" size={18} strokeWidth={1.85} /></span>
                <span className="ui-seq-line" />
                <span className="ui-marker ui-marker-transfer"><Icon name="transfer" size={18} strokeWidth={1.85} /></span>
                <span className="ui-seq-line" />
                <span className="ui-marker ui-marker-start"><Icon name="bus" size={18} strokeWidth={1.85} /></span>
                <span className="ui-seq-line" />
                <span className="ui-marker ui-marker-dropoff"><Icon name="dropoff" size={18} strokeWidth={1.85} /></span>
                <span className="ui-seq-line" />
                <span className="ui-marker ui-marker-dest"><Icon name="pin" size={18} strokeWidth={1.85} /></span>
              </div>
            </div>
          </div>

          <div className="ui-route-cards-grid">
            <article className="ui-route-card is-selected">
              <div className="ui-route-card-top">
                <div className="ui-route-title-wrap">
                  <span className="ui-route-num ui-route-num-green">١</span>
                  <h5>باب اليمن — الكميم</h5>
                </div>
                <span className="ui-place-chev" aria-hidden="true">
                  <Icon name="chevron" size={16} />
                </span>
              </div>
              <ul className="ui-route-meta">
                <li>
                  <Icon name="bus" size={16} />
                  <span>باص واحد · دون تبديل</span>
                </li>
                <li>
                  <Icon name="walk" size={16} />
                  <span>مشي قصير إلى الوجهة</span>
                </li>
              </ul>
              <p className="ui-route-stops">جولة عصر، الكميم، الرويشان</p>
            </article>

            <article className="ui-route-card">
              <div className="ui-route-card-top">
                <div className="ui-route-title-wrap">
                  <span className="ui-route-num ui-route-num-amber">٢</span>
                  <h5>الستين — حدة</h5>
                </div>
                <span className="ui-place-chev" aria-hidden="true">
                  <Icon name="chevron" size={16} />
                </span>
              </div>
              <ul className="ui-route-meta">
                <li>
                  <Icon name="bus" size={16} />
                  <span>باصان · تبديل واحد</span>
                </li>
                <li>
                  <Icon name="transfer" size={16} />
                  <span>تبديل عند جولة المصباحي</span>
                </li>
              </ul>
              <p className="ui-route-stops">جولة عصر، المصباحي، الرويشان</p>
            </article>
          </div>
        </div>
      </div>

      {/* 06 · Feedback */}
      <div className="ui-category">
        <header className="ui-cat-head">
          <h4>حالات التغذية الراجعة</h4>
          <span className="ui-cat-note">تحميل، بحث فارغ، تعذّر الموقع، وانقطاع الاتصال</span>
        </header>

        <div className="ui-feedback-grid">
          <article className="ui-feedback-card">
            <span className="ui-spinner" aria-hidden="true" />
            <h5>جارٍ حساب المسارات...</h5>
            <p>نبحث عن خطوط تصل إلى وجهتك.</p>
          </article>

          <article className="ui-feedback-card">
            <span className="ui-fb-icon ui-fb-icon-green" aria-hidden="true">
              <Icon name="search" size={18} />
            </span>
            <h5>لا توجد نتائج مطابقة</h5>
            <p>جرّب اسم المكان أو معلمًا قريبًا منه. عدّل البحث في الحقل أعلاه.</p>
          </article>

          <article className="ui-feedback-card">
            <span className="ui-fb-icon ui-fb-icon-green" aria-hidden="true">
              <Icon name="locate" size={18} />
            </span>
            <h5>تعذّر تحديد موقعك</h5>
            <p>حدّد نقطة الانطلاق على الخريطة للمتابعة.</p>
            <span className="ui-btn ui-btn-primary ui-btn-compact">تحديد نقطة الانطلاق</span>
          </article>

          <article className="ui-feedback-card">
            <span className="ui-fb-icon ui-fb-icon-alert" aria-hidden="true">
              <Icon name="wifiOff" size={18} />
            </span>
            <h5>تعذّر الاتصال بالإنترنت</h5>
            <p>تحقق من اتصالك، ثم حاول مرة أخرى.</p>
            <span className="ui-btn ui-btn-primary ui-btn-compact">إعادة المحاولة</span>
          </article>
        </div>
      </div>

      {/* 07 · Bottom sheets */}
      <div className="ui-category ui-category-last">
        <header className="ui-cat-head">
          <h4>اللوحات السفلية</h4>
          <div className="ui-sheet-toggle" role="group" aria-label="حالة اللوحات السفلية">
            <button
              type="button"
              className={sheetState === 'collapsed' ? 'is-active' : ''}
              onClick={() => setSheetState('collapsed')}
            >
              مطوي
            </button>
            <button
              type="button"
              className={sheetState === 'expanded' ? 'is-active' : ''}
              onClick={() => setSheetState('expanded')}
            >
              موسّع
            </button>
          </div>
        </header>

        <div className="ui-sheets-grid">
          {/* Sheet 1: Route Options */}
          <article className="ui-sheet-card">
            <span className="ui-sheet-handle" aria-hidden="true" />
            <div className="ui-sheet-head">
              <h5>اختر المسار المناسب</h5>
              <span>بيانات توضيحية غير معتمدة</span>
            </div>
            <div className="ui-sheet-route-list">
              <div className="ui-mini-route is-selected">
                <div className="ui-mini-route-head">
                  <span className="ui-route-num ui-route-num-green">١</span>
                  <strong>باب اليمن — الكميم</strong>
                </div>
                <p>باص واحد · دون تبديل · مشي قصير إلى الوجهة</p>
              </div>
              <div className="ui-mini-route">
                <div className="ui-mini-route-head">
                  <span className="ui-route-num ui-route-num-amber">٢</span>
                  <strong>الستين — حدة</strong>
                </div>
                <p>
                  {sheetState === 'expanded'
                    ? 'باصان · تبديل واحد · تبديل عند جولة المصباحي'
                    : 'باصان · تبديل واحد'}
                </p>
              </div>
            </div>
          </article>

          {/* Sheet 2: Direct Route Steps */}
          <article className="ui-sheet-card">
            <span className="ui-sheet-handle" aria-hidden="true" />
            <div className="ui-sheet-head">
              <h5>باص واحد · دون تبديل</h5>
              <span>
                {sheetState === 'expanded'
                  ? 'مرّر الإرشادات للقراءة · اسحب المقبض للطي'
                  : 'اسحب لأعلى لقراءة الإرشادات'}
              </span>
            </div>
            <ol className="ui-sheet-steps">
              <li>
                <span className="ui-marker ui-marker-walk"><Icon name="walk" size={19} strokeWidth={1.85} /></span>
                <div>
                  <strong>امشِ إلى جولة عصر</strong>
                  <span>إلى نقطة ركوب باص باب اليمن - الكميم.</span>
                </div>
              </li>
              <li>
                <span className="ui-marker ui-marker-start"><Icon name="bus" size={19} strokeWidth={1.85} /></span>
                <div>
                  <strong>اركب باص باب اليمن - الكميم</strong>
                  <span>استمر في الباص حتى تصل إلى الكميم</span>
                </div>
              </li>
              <li>
                <span className="ui-marker ui-marker-walk"><Icon name="walk" size={19} strokeWidth={1.85} /></span>
                <div>
                  <strong>امشِ إلى الرويشان</strong>
                  <span>تابع المشي حتى تصل إلى وجهتك</span>
                </div>
              </li>
              {sheetState === 'expanded' && (
                <li>
                  <span className="ui-marker ui-marker-dest"><Icon name="pin" size={19} strokeWidth={1.85} /></span>
                  <div>
                    <strong>الوصول إلى الوجهة</strong>
                    <span>الرويشان - حدة</span>
                  </div>
                </li>
              )}
            </ol>
          </article>

          {/* Sheet 3: One-Transfer Route Steps */}
          <article className="ui-sheet-card">
            <span className="ui-sheet-handle" aria-hidden="true" />
            <div className="ui-sheet-head">
              <h5>باصان · تبديل واحد</h5>
              <span>
                {sheetState === 'expanded'
                  ? 'مرّر الإرشادات للقراءة · اسحب المقبض للطي'
                  : 'اسحب لأعلى لقراءة الإرشادات'}
              </span>
            </div>
            <ol className="ui-sheet-steps">
              <li>
                <span className="ui-marker ui-marker-walk"><Icon name="walk" size={19} strokeWidth={1.85} /></span>
                <div>
                  <strong>امشِ إلى جولة عصر</strong>
                  <span>إلى نقطة ركوب باص الستين</span>
                </div>
              </li>
              <li>
                <span className="ui-marker ui-marker-start"><Icon name="bus" size={19} strokeWidth={1.85} /></span>
                <div>
                  <strong>اركب باص الستين</strong>
                  <span>باتجاه جولة المصباحي</span>
                </div>
              </li>
              <li>
                <span className="ui-marker ui-marker-transfer"><Icon name="transfer" size={19} strokeWidth={1.85} /></span>
                <div>
                  <strong>بدّل الباص عند جولة المصباحي</strong>
                  <span>انزل من باص الستين وتوجه إلى نقطة ركوب باص حدة.</span>
                </div>
              </li>
              {sheetState === 'expanded' && (
                <>
                  <li>
                    <span className="ui-marker ui-marker-start"><Icon name="bus" size={19} strokeWidth={1.85} /></span>
                    <div>
                      <strong>اركب باص حدة</strong>
                      <span>باتجاه التحرير.</span>
                    </div>
                  </li>
                  <li>
                    <span className="ui-marker ui-marker-dropoff"><Icon name="dropoff" size={19} strokeWidth={1.85} /></span>
                    <div>
                      <strong>انزل عند الرويشان</strong>
                      <span>هذه نقطة النزول النهائية.</span>
                    </div>
                  </li>
                  <li>
                    <span className="ui-marker ui-marker-dest"><Icon name="pin" size={19} strokeWidth={1.85} /></span>
                    <div>
                      <strong>الوصول إلى الوجهة</strong>
                      <span>الرويشان - حدة</span>
                    </div>
                  </li>
                </>
              )}
            </ol>
          </article>
        </div>
      </div>
    </Section>
  )
}

function WireframesSection() {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (selectedIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex(i => (i + 1) % wireframes.length)
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex(i => (i - 1 + wireframes.length) % wireframes.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex])

  function closeModal() {
    setSelectedIndex(null)
    window.requestAnimationFrame(() => triggerRef.current?.focus())
  }

  const activeWireframe = selectedIndex !== null ? wireframes[selectedIndex] : null

  return (
    <Section index={8}>
      <div className="wireframes-intro">
        <p className="wireframes-description">
          نظرة عامة على المخططات الأولية منخفضة الدقة لتطبيق فرزة، توضح تسلسل رحلة المستخدم وهيكلة الشاشات وحالات النظام قبل تطبيق الهوية البصرية.
        </p>
      </div>

      <div className="wireframes-grid">
        {wireframes.map(({ file, alt }, idx) => (
          <button
            type="button"
            className="wireframe-thumb"
            key={file}
            aria-label={`عرض ${alt} بالحجم الكامل`}
            onClick={event => {
              triggerRef.current = event.currentTarget
              setSelectedIndex(idx)
            }}
          >
            <img
              loading="lazy"
              src={wireframeAsset(file)}
              alt={alt}
            />
          </button>
        ))}
      </div>

      {activeWireframe && (
        <div
          className="social-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeWireframe.alt}
          onClick={event => {
            if (event.target === event.currentTarget) closeModal()
          }}
        >
          <div className="social-lightbox-inner screen-lightbox-inner">
            <div className="screen-lightbox-bar">
              <span className="screen-lightbox-title">{activeWireframe.alt}</span>
              <button
                type="button"
                className="social-lightbox-close"
                aria-label="إغلاق المعاينة"
                onClick={closeModal}
                autoFocus
              >
                <Icon name="close" size={16} />
                <span>إغلاق</span>
              </button>
            </div>
            <img
              className="social-lightbox-img"
              src={wireframeAsset(activeWireframe.file)}
              alt={activeWireframe.alt}
            />
          </div>
        </div>
      )}
    </Section>
  )
}

function AppScreensSection() {
  const allScreens = appScreenGroups.flatMap(g => g.screens)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (selectedIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex(i => (i + 1) % allScreens.length)
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex(i => (i - 1 + allScreens.length) % allScreens.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, allScreens.length])

  function closeModal() {
    setSelectedIndex(null)
    window.requestAnimationFrame(() => triggerRef.current?.focus())
  }

  const activeScreen = selectedIndex !== null ? allScreens[selectedIndex] : null

  return (
    <Section index={9}>
      <div className="screens-intro">
        <p className="screens-description">
          عرض منظّم لجميع شاشات تطبيق فرزة وفق تسلسل رحلة المستخدم، شاملة اللوحات الموسّعة وحالات النظام المختلفة.
        </p>
      </div>

      {appScreenGroups.map((group, groupIdx) => (
        <div
          className={`screens-group ${groupIdx === 0 ? 'screens-group-first' : ''}`}
          key={group.id}
        >
          <header className="screens-group-head">
            <h4>{group.ar}</h4>
            <span className="screens-group-count">
              {group.screens.length} شاشات
            </span>
          </header>

          <div className="screens-grid">
            {group.screens.map(screen => {
              const globalIdx = allScreens.findIndex(s => s.file === screen.file)
              return (
                <figure className="screen-item" key={screen.file}>
                  <button
                    type="button"
                    className="screen-device-frame"
                    aria-label={`عرض شاشة ${screen.title} بالحجم الكامل`}
                    onClick={event => {
                      triggerRef.current = event.currentTarget
                      setSelectedIndex(globalIdx)
                    }}
                  >
                    <span className="screen-device-viewport">
                      <img
                        loading="lazy"
                        src={screenAsset(screen.file)}
                        alt={screen.title}
                      />
                    </span>
                  </button>
                  <figcaption className="screen-caption">
                    <div className="screen-caption-top">
                      <span className="screen-num" lang="en">{number(globalIdx)}</span>
                      <h5>{screen.title}</h5>
                    </div>
                    <p>{screen.description}</p>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </div>
      ))}

      {activeScreen && (
        <div
          className="social-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeScreen.title}
          onClick={event => {
            if (event.target === event.currentTarget) closeModal()
          }}
        >
          <div className="social-lightbox-inner screen-lightbox-inner">
            <div className="screen-lightbox-bar">
              <span className="screen-lightbox-title">{activeScreen.title}</span>
              <button
                type="button"
                className="social-lightbox-close"
                aria-label="إغلاق المعاينة"
                onClick={closeModal}
                autoFocus
              >
                <Icon name="close" size={16} />
                <span>إغلاق</span>
              </button>
            </div>
            <img
              className="social-lightbox-img"
              src={screenAsset(activeScreen.file)}
              alt={activeScreen.title}
            />
          </div>
        </div>
      )}
    </Section>
  )
}

function SocialMediaSection() {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (selectedIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex(i => (i + 1) % socialPosters.length)
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex(i => (i - 1 + socialPosters.length) % socialPosters.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex])

  function closeModal() {
    setSelectedIndex(null)
    window.requestAnimationFrame(() => triggerRef.current?.focus())
  }

  const activePoster = selectedIndex !== null ? socialPosters[selectedIndex] : null

  return (
    <Section index={10}>
      <p className="social-description">
        تصاميم تعكس هوية فرزة وتجمع بين الطابع الصنعاني والأسلوب البصري العصري.
      </p>

      <div className="social-grid">
        {socialPosters.map(({ file, alt }, idx) => (
          <button
            type="button"
            className="social-poster-btn"
            key={file}
            aria-label={`عرض ${alt} بالحجم الكامل`}
            onClick={event => {
              triggerRef.current = event.currentTarget
              setSelectedIndex(idx)
            }}
          >
            <img
              loading="lazy"
              src={socialAsset(file)}
              alt={alt}
            />
          </button>
        ))}
      </div>

      {activePoster && (
        <div
          className="social-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePoster.alt}
          onClick={event => {
            if (event.target === event.currentTarget) closeModal()
          }}
        >
          <div className="social-lightbox-inner">
            <button
              type="button"
              className="social-lightbox-close"
              aria-label="إغلاق المعاينة"
              onClick={closeModal}
              autoFocus
            >
              <Icon name="close" size={16} />
              <span>إغلاق</span>
            </button>
            <img
              className="social-lightbox-img"
              src={socialAsset(activePoster.file)}
              alt={activePoster.alt}
            />
          </div>
        </div>
      )}
    </Section>
  )
}

function ToneOfVoiceSection() {
  const brandTone = [
    {
      icon: 'eye',
      ar: 'واضحة',
      en: 'Clear',
      body: 'نقدم المعلومات والإرشادات بطريقة مباشرة وسهلة الفهم.',
    },
    {
      icon: 'smile',
      ar: 'ودودة',
      en: 'Friendly',
      body: 'نتحدث بأسلوب قريب من الناس ويعكس تفاصيل حياتهم اليومية.',
    },
    {
      icon: 'route',
      ar: 'عملية',
      en: 'Practical',
      body: 'نركز على المعلومات التي يحتاجها المستخدم للوصول إلى وجهته.',
    },
  ]

  const languageStyles = [
    {
      icon: 'phone',
      ar: 'داخل التطبيق',
      en: 'In-App Language',
      body: 'استخدام اللغة العربية الفصحى المبسطة في الواجهات والإرشادات، مع الحفاظ على الأسماء والمصطلحات المحلية المتداولة.',
      accent: 'green',
    },
    {
      icon: 'message',
      ar: 'التواصل التسويقي',
      en: 'Marketing Language',
      body: 'استخدام اللهجة اليمنية الصنعانية بأسلوب طبيعي وخفيف وقريب من الجمهور.',
      accent: 'amber',
    },
  ]

  return (
    <Section index={11}>
      <div className="voice-intro">
        <p className="voice-description">
          تتحدث فرزة بأسلوب بسيط وواضح وقريب من الناس، يعكس الهوية المحلية ويساعد المستخدم على التنقل بسهولة وثقة.
        </p>
      </div>

      <div className="voice-subsection voice-subsection-first">
        <header className="voice-sub-head">
          <h3>نبرة صوت فرزة</h3>
        </header>

        <div className="voice-tone-grid">
          {brandTone.map(({ icon, ar, en, body }) => (
            <article className="voice-card" key={en}>
              <span className="voice-icon" aria-hidden="true">
                <Icon name={icon} size={18} />
              </span>
              <h4>{ar}</h4>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="voice-subsection">
        <header className="voice-sub-head">
          <h3>أسلوب اللغة</h3>
        </header>

        <div className="voice-lang-grid">
          {languageStyles.map(({ icon, ar, en, body }) => (
            <article className="voice-lang-card" key={en}>
              <span className="voice-icon" aria-hidden="true">
                <Icon name={icon} size={18} />
              </span>
              <h4>{ar}</h4>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}

function MoodboardSection() {
  const digitalHighlights = [
    'البساطة والتنظيم البصري',
    'تصميم البطاقات والأزرار',
    'عرض الخرائط والمسارات',
    'وضوح التسلسل البصري',
  ]

  return (
    <Section index={3}>
      <div className="mood-intro">
        <h3 className="mood-subtitle">من روح صنعاء إلى هوية عصرية</h3>
        <p className="mood-description">
          تستلهم فرزة هويتها البصرية من تفاصيل الحياة اليومية في صنعاء، وتجمع بين أصالة البيئة المحلية وبساطة التصميم الرقمي الحديث.
        </p>
      </div>

      <div className="mood-subsection">
        <header className="mood-sub-head">
          <h4>الإلهام المحلي</h4>
          <span className="mood-sub-meta">4 مراجع بصرية محلية</span>
        </header>

        <div className="mood-local-grid">
          {moodboardLocal.map(({ file, title, alt, position }) => (
            <figure className="mood-plate" key={file}>
              <div className="mood-local-frame">
                <img
                  loading="lazy"
                  src={moodboardAsset(file)}
                  alt={alt}
                  style={{ objectPosition: position }}
                />
              </div>
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mood-subsection mood-subsection-digital">
        <header className="mood-sub-head">
          <h4>الإلهام الرقمي</h4>
          <span className="mood-sub-meta">مرجعان لواجهات رقمية</span>
        </header>

        <div className="mood-digital-grid">
          {moodboardDigital.map(({ file, title, alt }) => (
            <figure className="mood-plate mood-digital-plate" key={file}>
              <div className="mood-digital-frame">
                <img loading="lazy" src={moodboardAsset(file)} alt={alt} />
              </div>
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mood-highlights-wrap">
          <ul className="mood-highlights" aria-label="جوانب الإلهام الرقمي">
            {digitalHighlights.map(item => (
              <li key={item}>
                <span className="mood-hl-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function App() {
  const [active, setActive] = useState('idea')

  useEffect(() => {
    const chapters = sections
      .map(([id]) => document.getElementById(id))
      .filter(Boolean)
    function sync() {
      const nearEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5
      const current = nearEnd
        ? chapters.at(-1)
        : chapters.findLast(chapter => chapter.getBoundingClientRect().top <= 165)
      setActive(current?.id ?? 'idea')
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  const activeIndex = Math.max(0, sections.findIndex(([id]) => id === active))
  const totalCount = String(sections.length).padStart(2, '0')

  return (
    <>
      <a className="skip" href="#idea-heading">تخطَّ إلى المحتوى</a>
      <Navigation active={active} />
      <main>
        <div className="editorial-shell" id="top">
          <div className="topline">
            <span className="topline-ar">دليل الهوية البصرية</span>
            <span className="topline-meta">
              القسم <span className="topline-step" lang="en">{number(activeIndex)}</span> من <span lang="en">{totalCount}</span>
            </span>
          </div>

          <Hero />

          <IdeaSection />

          <MvpSection />

          <BrandStorySection />

          <MoodboardSection />

          <ColorPaletteSection />

          <TypographySection />

          <LogoSection />

          <UiComponentsSection />

          <WireframesSection />

          <AppScreensSection />

          <SocialMediaSection />

          <ToneOfVoiceSection />

          <footer className="footer">
            <span>فرزة · دليل الهوية البصرية</span>
            <span>صنعاء، اليمن</span>
          </footer>
        </div>
      </main>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
