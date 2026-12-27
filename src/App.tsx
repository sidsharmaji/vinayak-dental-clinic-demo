import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
} from 'lucide-react';
import heroClinicImg from './assets/hero-clinic.jpg';
import alignersImg from './assets/aligners.jpg';
import smilePortraitImg from './assets/smile-portrait.jpg';
import digitalTechImg from './assets/digital-tech.jpg';
import {
  BRANCHES,
  CLINIC_PHONE,
  CLINIC_PHONE_DISPLAY,
  FAQS,
  REVIEWS,
  TREATMENTS,
  type Branch,
  type Lang,
} from './data/clinicData';
import { BookingModal } from './components/BookingModal';
import { ClinicAssistant } from './components/ClinicAssistant';

const PLANNER_COPY = {
  en: {
    eyebrow: 'Visit Planner',
    title: 'Plan your visit before you step in',
    lead: 'Select what brings you in today to see expected visits, comfort approach, and the best Bilaspur branch for your consultation.',
    labelVisits: 'Typical Timeline',
    labelComfort: 'Comfort Approach',
    labelBranch: 'Recommended Branch',
    labelFee: 'Consultation Note',
    feeText: 'Approx. ₹300 · Final plan shared clearly before treatment',
    cta: 'Request This Slot',
  },
  hi: {
    eyebrow: 'विज़िट प्लानर',
    title: 'आने से पहले अपने इलाज की योजना जानें',
    lead: 'अपनी समस्या चुनें और जानें कि लगभग कितने विज़िट लगेंगे, आराम की क्या व्यवस्था होगी और कौन-सी शाखा आपके लिए सबसे सही है।',
    labelVisits: 'अनुमानित समय',
    labelComfort: 'आरामदायक देखभाल',
    labelBranch: 'उपयुक्त शाखा',
    labelFee: 'परामर्श जानकारी',
    feeText: 'लगभग ₹300 · इलाज से पहले पूरा खर्च स्पष्ट बताया जाता है',
    cta: 'इस स्लॉट के लिए बुक करें',
  },
};

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeBranchId, setActiveBranchId] = useState<Branch['id']>('imlipara');
  const [plannerTreatmentId, setPlannerTreatmentId] = useState<string>('aligners');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingBranch, setBookingBranch] = useState<Branch['id']>('imlipara');
  const [bookingTreatment, setBookingTreatment] = useState<string>('aligners');
  const [isStuck, setIsStuck] = useState(false);

  const headerWrapRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Sync html lang attribute for accessibility & typography
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Progressive enhancement fallback for scroll-state sticky header (Firefox/Safari)
  useEffect(() => {
    const sentinel = headerWrapRef.current;
    if (!sentinel) return;

    const handleScroll = () => {
      setIsStuck(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load popover polyfill only if missing natively
  useEffect(() => {
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src =
        'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js';
      document.head.appendChild(script);
    }
  }, []);

  const openBooking = (branchId?: Branch['id'], treatmentId?: string) => {
    setBookingBranch(branchId ?? activeBranchId);
    setBookingTreatment(treatmentId ?? plannerTreatmentId);
    setBookingOpen(true);
  };

  const closeMobileMenu = () => {
    const el = mobileMenuRef.current as (HTMLDivElement & { hidePopover?: () => void }) | null;
    if (el?.hidePopover) {
      try {
        el.hidePopover();
      } catch {
        // Ignore if already hidden
      }
    }
  };

  const activeBranch =
    BRANCHES.find((b) => b.id === activeBranchId) ?? BRANCHES[0];
  const plannerTreatment =
    TREATMENTS.find((t) => t.id === plannerTreatmentId) ?? TREATMENTS[0];
  const plannerRecommendedBranch =
    BRANCHES.find((b) => b.id === plannerTreatment.recommendedBranch) ?? BRANCHES[0];

  const t = PLANNER_COPY[lang];

  return (
    <div className="page-shell">
      {/* State-Aware Sticky Header */}
      <div
        ref={headerWrapRef}
        className={`sticky-header-wrap ${isStuck ? 'is-stuck' : ''}`}
      >
        <header className="site-header">
          <div className="header-inner">
            <a href="#top" className="brand-mark" aria-label="Vinayak Dental Clinic Home">
              <div className="brand-emblem" aria-hidden="true">
                <Sparkles size={19} />
              </div>
              <div className="brand-text">
                <span className="brand-name">Vinayak Dental</span>
                <span className="brand-sub">
                  {lang === 'en' ? 'Braces & Aligner Center' : 'ब्रेसेस एवं अलाइनर सेंटर'}
                </span>
              </div>
            </a>

            <nav aria-label={lang === 'en' ? 'Primary navigation' : 'मुख्य नेविगेशन'}>
              <ul className="nav-links-desktop">
                <li>
                  <a className="nav-link" href="#branches">
                    {lang === 'en' ? '3 Branches' : '3 शाखाएं'}
                  </a>
                </li>
                <li>
                  <a className="nav-link" href="#treatments">
                    {lang === 'en' ? 'Treatments' : 'उपचार'}
                  </a>
                </li>
                <li>
                  <a className="nav-link" href="#planner">
                    {lang === 'en' ? 'Visit Planner' : 'विज़िट प्लानर'}
                  </a>
                </li>
                <li>
                  <a className="nav-link" href="#reviews">
                    {lang === 'en' ? 'Reviews' : 'रिव्यूज़'}
                  </a>
                </li>
                <li>
                  <a className="nav-link" href="#faq">
                    {lang === 'en' ? 'FAQ' : 'सवाल-जवाब'}
                  </a>
                </li>
              </ul>
            </nav>

            <div className="header-actions">
              <div
                className="lang-toggle"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  className="lang-btn"
                  aria-pressed={lang === 'en'}
                  onClick={() => setLang('en')}
                >
                  EN
                </button>
                <button
                  type="button"
                  className="lang-btn"
                  aria-pressed={lang === 'hi'}
                  onClick={() => setLang('hi')}
                >
                  हिं
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-sm hide-mobile"
                onClick={() => openBooking()}
              >
                <CalendarCheck size={16} />
                {lang === 'en' ? 'Book Visit' : 'बुक करें'}
              </button>

              <button
                type="button"
                className="menu-trigger"
                aria-label={lang === 'en' ? 'Open menu' : 'मेनू खोलें'}
                aria-controls="mobile-nav-popover"
                {...({ popovertarget: 'mobile-nav-popover', popovertargetaction: 'toggle' } as Record<string, string>)}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* Native Popover Mobile Navigation */}
        <div
          ref={mobileMenuRef}
          id="mobile-nav-popover"
          className="mobile-menu-popover"
          {...({ popover: 'auto' } as Record<string, string>)}
        >
          <ul className="mobile-menu-list">
            {[
              { href: '#branches', en: '3 Bilaspur Branches', hi: 'तीनों शाखाएं' },
              { href: '#treatments', en: 'Treatments', hi: 'उपचार सेवाएं' },
              { href: '#planner', en: 'Visit Planner', hi: 'विज़िट प्लानर' },
              { href: '#reviews', en: 'Patient Reviews', hi: 'रिव्यूज़' },
              { href: '#faq', en: 'FAQ', hi: 'सवाल-जवाब' },
            ].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-menu-link"
                  onClick={closeMobileMenu}
                >
                  <span>{item[lang]}</span>
                  <ArrowUpRight size={16} color="var(--ink-muted)" />
                </a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: '0.85rem', display: 'grid', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                closeMobileMenu();
                openBooking();
              }}
            >
              <CalendarCheck size={17} />
              {lang === 'en' ? 'Book Appointment' : 'अपॉइंटमेंट बुक करें'}
            </button>
            <a
              href={`tel:+91${CLINIC_PHONE}`}
              className="btn btn-secondary"
              onClick={closeMobileMenu}
            >
              <Phone size={16} />
              {CLINIC_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      <main id="top">
        {/* =====================================================
            Editorial Hero Section
            ===================================================== */}
        <section className="hero">
          <div className="container hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <span className="eyebrow">
                {lang === 'en'
                  ? 'Bilaspur · Serving Families Since 2011'
                  : 'बिलासपुर · वर्ष 2011 से भरोसेमंद दंत सेवा'}
              </span>
              <h1 className="hero-title">
                {lang === 'en' ? (
                  <>
                    Precision orthodontics, built around <em>calm care.</em>
                  </>
                ) : (
                  <>
                    सटीक ऑर्थोडॉन्टिक्स, <em>सुकून भरे</em> इलाज के साथ।
                  </>
                )}
              </h1>
              <p className="hero-copy">
                {lang === 'en'
                  ? 'From invisible aligners and braces to painless root canal care and digital diagnostics, Vinayak Dental Clinic brings thoughtful, modern dentistry across Imlipara, Torwa, and Tifra.'
                  : 'इनविज़िबल अलाइनर्स और ब्रेसेस से लेकर बिना दर्द के रूट कैनाल और डिजिटल X-Ray तक — इमलीपारा, तोरवा और तिफरा में आपके पूरे परिवार के लिए आधुनिक दंत चिकित्सा।'}
              </p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => openBooking('imlipara', 'aligners')}
                >
                  <MessageCircle size={18} />
                  {lang === 'en' ? 'Book on WhatsApp' : 'WhatsApp पर बुक करें'}
                </button>
                <a href={`tel:+91${CLINIC_PHONE}`} className="btn btn-secondary">
                  <Phone size={17} />
                  {CLINIC_PHONE_DISPLAY}
                </a>
              </div>

              <div className="hero-trust-row">
                <div>
                  <span className="trust-value">
                    4.8
                    <Star size={19} fill="#B08952" color="#B08952" aria-hidden="true" />
                  </span>
                  <span className="trust-label">
                    {lang === 'en' ? '605+ Google Reviews' : '605+ Google रिव्यूज़'}
                  </span>
                </div>
                <div>
                  <span className="trust-value">3</span>
                  <span className="trust-label">
                    {lang === 'en' ? 'Bilaspur Locations' : 'बिलासपुर में शाखाएं'}
                  </span>
                </div>
                <div>
                  <span className="trust-value">15+</span>
                  <span className="trust-label">
                    {lang === 'en' ? 'Years Trusted Care' : 'वर्षों का अनुभव'}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual-wrap"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: 'easeOut', delay: 0.08 }}
            >
              <div className="hero-frame">
                <img
                  src={heroClinicImg}
                  alt="Modern serene interior of Vinayak Dental Clinic with ergonomic teal dental chair and natural daylight"
                  loading="eager"
                />
              </div>

              <div className="hero-floating-card">
                <div>
                  <div className="floating-label">
                    {lang === 'en' ? 'Open 7 Days · Imlipara' : 'रविवार भी खुला · इमलीपारा'}
                  </div>
                  <div className="floating-main">
                    {lang === 'en' ? 'Mon–Sat: 10 AM – 8 PM' : 'सोम–शनि: 10 AM – 8 PM'}
                  </div>
                  <div className="floating-sub">
                    {lang === 'en' ? 'Sun: 10 AM – 1 PM · Walk-ins Welcome' : 'रविवार: 10 AM – 1 PM'}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-whatsapp btn-sm"
                  onClick={() => openBooking('imlipara', 'aligners')}
                >
                  {lang === 'en' ? 'Slot' : 'स्लॉट'}
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            Interactive 3-Branch Switcher
            ===================================================== */}
        <section id="branches" className="section-pad section-linen">
          <div className="container">
            <div className="section-head section-head-row">
              <div>
                <span className="eyebrow">
                  {lang === 'en' ? 'Convenient Access' : 'आपकी सुविधा के लिए'}
                </span>
                <h2 className="section-title">
                  {lang === 'en'
                    ? 'Three branches across Bilaspur'
                    : 'बिलासपुर में तीन प्रमुख शाखाएं'}
                </h2>
                <p className="section-lead">
                  {lang === 'en'
                    ? 'Pick the clinic closest to your neighbourhood to check hours, specialties, and directions.'
                    : 'अपने क्षेत्र के सबसे नजदीकी क्लिनिक का चयन करें और समय, सुविधाएं व रास्ता जानें।'}
                </p>
              </div>
            </div>

            <div
              className="branch-tabs"
              role="tablist"
              aria-label={lang === 'en' ? 'Bilaspur branches' : 'बिलासपुर शाखाएं'}
            >
              {BRANCHES.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  role="tab"
                  className="branch-tab"
                  aria-selected={activeBranchId === branch.id}
                  onClick={() => setActiveBranchId(branch.id)}
                >
                  {branch.name[lang]}
                </button>
              ))}
            </div>

            <motion.div
              key={activeBranch.id}
              className="branch-panel"
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.4rem' }}>
                  {activeBranch.badge[lang]}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                    fontWeight: 500,
                    margin: 0,
                  }}
                >
                  {activeBranch.name[lang]}
                </h3>

                <div className="branch-meta-list">
                  <div className="branch-meta-row">
                    <MapPin size={19} />
                    <span>
                      <strong>{activeBranch.address[lang]}</strong>
                      <br />
                      <span style={{ color: 'var(--ink-muted)', fontSize: '0.88rem' }}>
                        {activeBranch.landmark[lang]}
                      </span>
                    </span>
                  </div>
                  <div className="branch-meta-row">
                    <Clock size={19} />
                    <span>
                      {activeBranch.hours[lang]} ·{' '}
                      <span style={{ color: 'var(--brand-teal)', fontWeight: 600 }}>
                        {activeBranch.sundayNote[lang]}
                      </span>
                    </span>
                  </div>
                  <div className="branch-meta-row">
                    <Phone size={19} />
                    <a
                      href={`tel:+91${CLINIC_PHONE}`}
                      style={{ fontWeight: 600, color: 'var(--ink-primary)' }}
                    >
                      {CLINIC_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => openBooking(activeBranch.id)}
                  >
                    <CalendarCheck size={17} />
                    {lang === 'en' ? 'Book at This Branch' : 'इस शाखा में बुक करें'}
                  </button>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${activeBranch.mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    {lang === 'en' ? 'Open in Maps' : 'Google Maps खोलें'}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>

              <div className="branch-focus-box">
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--brand-teal)',
                  }}
                >
                  {lang === 'en' ? 'Key Care at This Center' : 'इस केंद्र की प्रमुख सेवाएं'}
                </div>
                <ul className="branch-focus-list">
                  {activeBranch.focus[lang].map((item) => (
                    <li key={item} className="branch-focus-item">
                      <CheckCircle2 size={17} color="var(--brand-teal)" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            Signature Treatments Section
            ===================================================== */}
        <section id="treatments" className="section-pad">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">
                {lang === 'en' ? 'Clinical Excellence' : 'विशेषज्ञ उपचार'}
              </span>
              <h2 className="section-title">
                {lang === 'en'
                  ? 'Specialist dentistry, explained clearly'
                  : 'आधुनिक इलाज, सरल और स्पष्ट जानकारी'}
              </h2>
              <p className="section-lead">
                {lang === 'en'
                  ? 'Whether you need discreet aligners, urgent root canal relief, or gentle care for your child, every procedure starts with honest guidance.'
                  : 'इनविज़िबल अलाइनर्स हों, अचानक दांत दर्द में राहत हो या बच्चों का चेकअप — हर इलाज ईमानदार सलाह के साथ शुरू होता है।'}
              </p>
            </div>

            <div className="editorial-pair">
              <article className="feature-visual-card">
                <div className="feature-visual-media">
                  <img
                    src={alignersImg}
                    alt="Crystal clear invisible dental aligner tray on travertine marble surface"
                    loading="eager"
                  />
                </div>
                <div className="feature-visual-body">
                  <span className="treatment-tag">
                    {lang === 'en' ? 'Signature Specialty' : 'प्रमुख विशेषज्ञता'}
                  </span>
                  <h3 className="treatment-name" style={{ fontSize: '1.55rem' }}>
                    {lang === 'en'
                      ? 'Clear Aligners & Braces Studio'
                      : 'क्लियर अलाइनर्स एवं ब्रेसेस स्टूडियो'}
                  </h3>
                  <p className="treatment-desc">
                    {lang === 'en'
                      ? 'Straighten gaps and crowding without altering your daily lifestyle. Choose discreet removable aligners or precision braces at our Imlipara Main Center.'
                      : 'बिना अपनी दिनचर्या बदले दांतों के गैप व टेढ़ापन ठीक कराएं — इमलीपारा मुख्य केंद्र पर क्लियर अलाइनर्स और आधुनिक ब्रेसेस उपलब्ध हैं।'}
                  </p>
                  <div style={{ marginTop: '1.15rem' }}>
                    <button
                      type="button"
                      className="link-action"
                      onClick={() => openBooking('imlipara', 'aligners')}
                    >
                      {lang === 'en'
                        ? 'Book smile evaluation'
                        : 'स्माइल जांच बुक करें'}
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </article>

              <article className="feature-visual-card">
                <div className="feature-visual-media">
                  <img
                    src={digitalTechImg}
                    alt="Modern 3D dental imaging display and sterilized steel instruments in sunlit clinic room"
                    loading="eager"
                  />
                </div>
                <div className="feature-visual-body">
                  <span className="treatment-tag">
                    {lang === 'en' ? 'Modern Diagnostics' : 'आधुनिक डायग्नोस्टिक्स'}
                  </span>
                  <h3 className="treatment-name" style={{ fontSize: '1.55rem' }}>
                    {lang === 'en'
                      ? 'Digital X-Ray & Precision Laser Care'
                      : 'डिजिटल X-Ray एवं प्रिसिशन लेज़र केयर'}
                  </h3>
                  <p className="treatment-desc">
                    {lang === 'en'
                      ? 'Fast imaging, strict instrument sterilization, and gentler laser workflows help diagnose problems early and shorten recovery times.'
                      : 'तेज़ डिजिटल जांच, सख्त स्टरलाइज़ेशन प्रोटोकॉल और आरामदायक लेज़र तकनीक से सही निदान और शीघ्र रिकवरी।'}
                  </p>
                  <div style={{ marginTop: '1.15rem' }}>
                    <button
                      type="button"
                      className="link-action"
                      onClick={() => openBooking('tifra', 'surgery')}
                    >
                      {lang === 'en'
                        ? 'Schedule X-Ray check'
                        : 'X-Ray जांच बुक करें'}
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            </div>

            <div className="treatment-grid">
              {TREATMENTS.map((item) => (
                <article key={item.id} className="treatment-card">
                  <div>
                    <span className="treatment-tag">{item.shortTag[lang]}</span>
                    <h3 className="treatment-name">{item.title[lang]}</h3>
                    <p className="treatment-desc">{item.summary[lang]}</p>
                  </div>
                  <div className="treatment-foot">
                    <span className="treatment-meta">{item.visits[lang]}</span>
                    <button
                      type="button"
                      className="link-action"
                      onClick={() => openBooking(item.recommendedBranch, item.id)}
                    >
                      {lang === 'en' ? 'Book' : 'बुक करें'}
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            Interactive Smile & Visit Planner
            ===================================================== */}
        <section id="planner" className="section-pad" style={{ paddingTop: '1rem' }}>
          <div className="container">
            <div className="planner-shell">
              <div>
                <span className="eyebrow" style={{ color: '#D6B681' }}>
                  {t.eyebrow}
                </span>
                <h2 className="section-title" style={{ color: '#FFFFFF' }}>
                  {t.title}
                </h2>
                <p className="section-lead" style={{ color: 'var(--ink-on-dark-muted)' }}>
                  {t.lead}
                </p>

                <div className="planner-options" role="group" aria-label="Treatment selector">
                  {TREATMENTS.slice(0, 5).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="planner-option"
                      aria-pressed={plannerTreatmentId === item.id}
                      onClick={() => setPlannerTreatmentId(item.id)}
                    >
                      <span>{item.title[lang]}</span>
                      <ArrowUpRight size={16} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="planner-result">
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.5rem',
                    fontWeight: 500,
                    color: '#fff',
                    lineHeight: 1.2,
                  }}
                >
                  {plannerTreatment.title[lang]}
                </div>
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'var(--ink-on-dark-muted)',
                    margin: '0.6rem 0 0',
                  }}
                >
                  {plannerTreatment.summary[lang]}
                </p>

                <div className="planner-kv-grid">
                  <div>
                    <div className="planner-k">{t.labelVisits}</div>
                    <div className="planner-v">{plannerTreatment.visits[lang]}</div>
                  </div>
                  <div>
                    <div className="planner-k">{t.labelComfort}</div>
                    <div className="planner-v">{plannerTreatment.comfort[lang]}</div>
                  </div>
                  <div>
                    <div className="planner-k">{t.labelBranch}</div>
                    <div className="planner-v">{plannerRecommendedBranch.name[lang]}</div>
                  </div>
                  <div>
                    <div className="planner-k">{t.labelFee}</div>
                    <div className="planner-v" style={{ fontSize: '0.9rem', opacity: 0.92 }}>
                      {t.feeText}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-whatsapp"
                  style={{ width: '100%' }}
                  onClick={() =>
                    openBooking(plannerTreatment.recommendedBranch, plannerTreatment.id)
                  }
                >
                  <MessageCircle size={18} />
                  {t.cta}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            Comfort & Trust Pillars Split
            ===================================================== */}
        <section className="section-pad">
          <div className="container comfort-grid">
            <div className="comfort-image">
              <img
                src={smilePortraitImg}
                alt="Happy patient with a healthy natural smile in soft daylight"
                loading="eager"
              />
            </div>

            <div>
              <span className="eyebrow">
                {lang === 'en' ? 'Why Families Stay With Us' : 'क्यों चुनें विनायक डेंटल'}
              </span>
              <h2 className="section-title">
                {lang === 'en'
                  ? 'Dentistry that respects your comfort and time'
                  : 'आपका समय और आराम — दोनों हमारी प्राथमिकता'}
              </h2>

              <div className="pillar-list">
                {[
                  {
                    n: '01',
                    enT: 'Calm, Pain-Minimized Approach',
                    hiT: 'दर्द-मुक्त व धैर्यपूर्ण इलाज',
                    enD: 'Patients who feel anxious about dental visits consistently praise the gentle pace and reassurance at every step.',
                    hiD: 'डेंटल इलाज से डरने वाले मरीज भी हमारे शांत और धैर्यपूर्ण तरीके से सहज महसूस करते हैं।',
                  },
                  {
                    n: '02',
                    enT: 'Clear Explanations Before Treatment',
                    hiT: 'इलाज से पहले पूरी पारदर्शिता',
                    enD: 'No confusing jargon or surprise costs — options, timelines, and expected fees are discussed upfront.',
                    hiD: 'कोई छुपा हुआ खर्च नहीं — इलाज के विकल्प, समय और अनुमानित फीस पहले ही समझा दी जाती है।',
                  },
                  {
                    n: '03',
                    enT: 'Strict Hygiene & Modern Equipment',
                    hiT: 'स्वच्छता व आधुनिक उपकरण',
                    enD: 'Spotless operatory rooms paired with sterilized instruments and contemporary orthodontic and laser systems.',
                    hiD: 'पूरी तरह स्टरलाइज़्ड उपकरण, साफ-सुथरे उपचार कक्ष और आधुनिक लेज़र एवं डिजिटल तकनीक।',
                  },
                  {
                    n: '04',
                    enT: 'Minimal Wait Times',
                    hiT: 'कम प्रतीक्षा समय',
                    enD: 'Three Bilaspur locations and organized scheduling help families get treated smoothly and back to their day.',
                    hiD: 'तीन शाखाओं और व्यवस्थित अपॉइंटमेंट सिस्टम की वजह से मरीजों को लंबा इंतजार नहीं करना पड़ता।',
                  },
                ].map((p) => (
                  <div key={p.n} className="pillar-item">
                    <span className="pillar-num">{p.n}</span>
                    <div>
                      <h3>{lang === 'en' ? p.enT : p.hiT}</h3>
                      <p>{lang === 'en' ? p.enD : p.hiD}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            Authentic Patient Review Highlights
            ===================================================== */}
        <section id="reviews" className="section-pad section-linen">
          <div className="container">
            <div className="section-head section-head-row">
              <div>
                <span className="eyebrow">
                  {lang === 'en' ? 'Patient Voices' : 'मरीजों का अनुभव'}
                </span>
                <h2 className="section-title">
                  {lang === 'en' ? (
                    <>
                      Rated 4.8<span style={{ color: '#B08952' }}>★</span> across 605+ Bilaspur reviews
                    </>
                  ) : (
                    <>
                      बिलासपुर के 605+ रिव्यूज़ में 4.8<span style={{ color: '#B08952' }}>★</span> रेटिंग
                    </>
                  )}
                </h2>
              </div>
              <span style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                {lang === 'en'
                  ? 'Highlights summarized from public patient feedback'
                  : 'सार्वजनिक रिव्यूज़ से संकलित मुख्य अनुभव'}
              </span>
            </div>

            <div className="reviews-grid">
              {REVIEWS.map((rev) => (
                <article key={rev.id} className="review-card">
                  <div>
                    <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} size={16} fill="#B08952" color="#B08952" />
                      ))}
                    </div>
                    <p className="review-quote">“{rev.quote[lang]}”</p>
                  </div>
                  <div className="review-meta">
                    <span>{rev.treatment[lang]}</span>
                    <span>{rev.branch[lang]}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            Native Accessible FAQ Accordion
            ===================================================== */}
        <section id="faq" className="section-pad">
          <div className="container faq-wrap">
            <div className="section-head" style={{ textAlign: 'center', alignItems: 'center' }}>
              <span className="eyebrow">
                {lang === 'en' ? 'Helpful Answers' : 'अक्सर पूछे जाने वाले सवाल'}
              </span>
              <h2 className="section-title">
                {lang === 'en' ? 'Questions before you visit' : 'आने से पहले जरूरी जानकारी'}
              </h2>
            </div>

            <div className="faq-list">
              {FAQS.map((item) => (
                <details key={item.id} className="faq-item">
                  <summary className="faq-summary">{item.q[lang]}</summary>
                  <p className="faq-body">{item.a[lang]}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================
          Calm Dark Footer
          ===================================================== */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.45rem',
                  fontWeight: 500,
                  marginBottom: '0.5rem',
                }}
              >
                Vinayak Dental Clinic
              </div>
              <p className="footer-text">
                {lang === 'en'
                  ? 'Dental Braces & Aligner Center serving Bilaspur, Chhattisgarh since 2011.'
                  : 'वर्ष 2011 से बिलासपुर, छत्तीसगढ़ में विश्वसनीय ब्रेसेस, अलाइनर्स व परिवारिक दंत चिकित्सा।'}
              </p>
              <div style={{ marginTop: '1.15rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-whatsapp btn-sm"
                  onClick={() => openBooking()}
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </button>
                <a href={`tel:+91${CLINIC_PHONE}`} className="btn btn-ghost-light btn-sm">
                  <Phone size={15} />
                  {CLINIC_PHONE_DISPLAY}
                </a>
              </div>
            </div>

            {BRANCHES.map((branch) => (
              <div key={branch.id}>
                <h3 className="footer-heading">{branch.name[lang]}</h3>
                <p className="footer-text">{branch.address[lang]}</p>
                <p className="footer-text" style={{ fontSize: '0.82rem', opacity: 0.78 }}>
                  {branch.landmark[lang]}
                </p>
                <p className="footer-text" style={{ marginTop: '0.5rem', fontWeight: 500 }}>
                  {branch.hours[lang]}
                </p>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <span>© 2026 Vinayak Dental Clinic, Bilaspur (C.G.). All rights reserved.</span>
            <span style={{ opacity: 0.78 }}>
              {lang === 'en'
                ? 'Modern Interactive Demo · Mobile & Desktop Optimized'
                : 'आधुनिक इंटरैक्टिव डेमो · मोबाइल व डेस्कटॉप अनुकूलित'}
            </span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Sticky Action Bar */}
      <div className="mobile-sticky-bar" aria-label="Quick contact bar">
        <a href={`tel:+91${CLINIC_PHONE}`} className="btn btn-secondary btn-sm">
          <Phone size={16} />
          {lang === 'en' ? 'Call Now' : 'कॉल करें'}
        </a>
        <button
          type="button"
          className="btn btn-whatsapp btn-sm"
          onClick={() => openBooking()}
        >
          <MessageCircle size={16} />
          {lang === 'en' ? 'Book WhatsApp' : 'WhatsApp बुक करें'}
        </button>
      </div>

      {/* Quick Help Desk Assistant */}
      <ClinicAssistant lang={lang} onOpenBooking={() => openBooking()} />

      {/* Native Modal Dialog */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        lang={lang}
        initialBranch={bookingBranch}
        initialTreatment={bookingTreatment}
      />
    </div>
  );
}
