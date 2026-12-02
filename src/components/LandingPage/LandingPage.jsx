import { useState, useEffect, useRef } from 'react';
import Navbar from '../Layout/Navbar';
import Footer from '../Layout/Footer';
import { PATHWAYS, GUIDANCE_PATHWAY, FAQS, TESTIMONIALS } from '../../data/services';

const CREDENTIALS = [
  { label: 'MSc Speech-Language Pathology', dotClass: 'bg-primary' },
  { label: 'RCI Registered Speech-Language Pathologist', dotClass: 'bg-accent' },
  { label: 'OPT Level 1 Certified Practitioner', dotClass: 'bg-warm' },
  { label: 'Natural Language Acquisition (GLP Practitioner)', dotClass: 'bg-primary' },
  { label: '5 Years Clinical Experience (India)', dotClass: 'bg-accent' },
  { label: 'Parent-Led Home Coaching Specialist', dotClass: 'bg-warm' },
];

const JOURNEY_STEPS = [
  {
    num: '1',
    title: 'Free 15-Min Discovery',
    desc: 'Share your concerns with Divyashree and get clarity on next steps.',
    badgeClass: 'bg-primary',
  },
  {
    num: '2',
    title: 'Personalized Assessment',
    desc: 'A tailored milestone evaluation and practical home-practice plan.',
    badgeClass: 'bg-accent',
  },
  {
    num: '3',
    title: 'Guided Sessions & Progress Check-Ins',
    desc: 'Live online therapy, caregiver coaching, and regular milestone reviews.',
    badgeClass: 'bg-warm',
  },
];

export default function LandingPage({ onBookAppointment, initialSection }) {
  const [activeTab, setActiveTab] = useState('about');
  const [selectedPathway, setSelectedPathway] = useState(null);
  const [expertModalOpen, setExpertModalOpen] = useState(false);
  const [audienceFilter, setAudienceFilter] = useState('all');
  const isManualScroll = useRef(false);
  const scrollTimeout = useRef(null);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    isManualScroll.current = true;
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      isManualScroll.current = false;
    }, 1000);
  };

  useEffect(() => {
    if (initialSection) {
      const target = document.getElementById(initialSection);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }

    const sections = ['hero', 'about', 'how-it-works', 'services', 'faq', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScroll.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveTab(id === 'hero' ? 'about' : id);
          }
        });
      },
      { root: null, rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, [initialSection]);

  return (
    <div className="bg-background text-on-background font-body-md selection:bg-primary-fixed selection:text-on-primary-fixed min-h-screen flex flex-col">
      <Navbar
        mode="landing"
        activeTab={activeTab}
        onTabClick={handleTabClick}
        onBookAppointment={() => onBookAppointment()}
      />

      <main className="pt-14 md:pt-16 flex-grow overflow-x-hidden">
        {/* Hero Section */}
        <section id="hero" className="px-5 md:px-margin-desktop py-6 md:py-10">
          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
            <div className="md:col-span-6 space-y-4 md:space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent-soft text-accent">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                Compassionate Clinical Care
              </span>

              <h1 className="font-display-lg text-[28px] sm:text-4xl lg:text-[42px] font-extrabold leading-[1.13] tracking-tight text-primary">
                Empowering Voice,{' '}
                <span className="text-accent">Connecting Minds,</span> Nurturing Growth
              </h1>

              <p className="text-sm md:text-base leading-relaxed text-on-surface-variant max-w-lg">
                Led by <strong className="text-on-background">Divyashree (MSc SLP)</strong>, offering
                specialized support for speech, communication, and developmental milestones at every
                stage of life.
              </p>

              {/* Single-Row CTAs */}
              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-nowrap sm:gap-3 pt-1 max-w-md">
                <button
                  type="button"
                  onClick={() => onBookAppointment()}
                  className="min-h-11 w-full sm:w-auto px-4 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-bold bg-primary text-on-primary shadow-sm hover:opacity-95 active:scale-95 transition-all cursor-pointer whitespace-nowrap text-center"
                >
                  Book Appointment
                </button>
                <a
                  href="#how-it-works"
                  onClick={() => handleTabClick('how-it-works')}
                  className="min-h-11 w-full sm:w-auto px-4 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-bold border border-outline-variant bg-surface-container-lowest text-primary inline-flex items-center justify-center gap-1.5 hover:bg-surface-container-low transition-colors whitespace-nowrap text-center"
                >
                  <span className="material-symbols-outlined text-[18px]">play_circle</span>
                  How It Works
                </a>
              </div>

              {/* Clean 3-Stat Trust Row */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-outline-variant text-xs">
                <div>
                  <div className="font-bold text-sm text-primary">RCI</div>
                  <div className="text-on-surface-variant">Registered SLP</div>
                </div>
                <div>
                  <div className="font-bold text-sm text-primary">5+ Yrs</div>
                  <div className="text-on-surface-variant">Clinical Exp.</div>
                </div>
                <div>
                  <div className="font-bold text-sm text-primary">1,200+</div>
                  <div className="text-on-surface-variant">Families</div>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="md:col-span-6">
              <img
                src="/hero.jpg"
                alt="Communica Speech & Development Care"
                className="w-full h-auto rounded-2xl block"
              />
            </div>
          </div>
        </section>

        {/* Our Expert (Compact Summary -> Expand for Full Bio & Credentials) */}
        <section
          id="about"
          className="px-5 md:px-margin-desktop py-6 md:py-12 bg-surface-container-lowest border-t border-b border-outline-variant"
        >
          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-center">
            {/* Clickable Compact Portrait */}
            <div className="md:col-span-5">
              <button
                type="button"
                onClick={() => setExpertModalOpen(true)}
                className="group relative rounded-2xl overflow-hidden shadow-md bg-white w-full aspect-square md:max-w-sm mx-auto border border-outline-variant block text-left cursor-pointer"
              >
                <img
                  src="/therapist.jpg"
                  alt="Divyashree — Speech-Language Pathologist"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
                  <p className="text-white font-bold text-base sm:text-lg leading-tight">Divyashree</p>
                  <p className="text-white/85 text-[11px] sm:text-xs font-medium mt-0.5">
                    Founder &amp; Speech-Language Pathologist
                  </p>
                </div>
              </button>
            </div>

            {/* Mobile Compact Summary + Desktop Full Details */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent">
                  Our Expert
                </span>
                <h2 className="font-headline-md text-2xl md:text-3xl font-bold mt-1 text-primary">
                  <span className="md:hidden">Divyashree, MSc SLP</span>
                  <span className="hidden md:inline">A Legacy of Care</span>
                </h2>
                <p className="md:hidden text-xs sm:text-sm font-semibold text-on-surface-variant mt-1">
                  RCI Registered • OPT Level 1 &amp; GLP Practitioner • 5 Years Experience (India)
                </p>
              </div>

              <blockquote className="border-l-4 border-primary pl-4 py-1 italic text-sm md:text-base leading-relaxed text-on-background">
                &ldquo;Every child’s voice deserves to be heard. My mission is to make sure no parent
                walks alone in that journey.&rdquo;
              </blockquote>

              {/* Mobile: Expand Trigger */}
              <div className="pt-1 md:hidden">
                <button
                  type="button"
                  onClick={() => setExpertModalOpen(true)}
                  className="min-h-11 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-primary text-primary bg-background hover:bg-surface-container-low transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>View Full Profile &amp; Credentials</span>
                  <span>→</span>
                </button>
              </div>

              {/* Desktop: Full Bio & Credentials */}
              <div className="hidden md:block space-y-4">
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  With 5 years of dedicated clinical experience, I am Divyashree, a passionate
                  Speech-Language Pathologist committed to making a real difference in every child’s
                  communication journey. Too many families navigate this path without proper advice or
                  therapy, and that is exactly the gap I built{' '}
                  <strong className="text-on-background">Communica</strong> to fill. Here, parents and
                  caregivers are trained, counselled, and empowered to actively support their child’s
                  growth at home every single day.
                </p>

                <div className="pt-3 border-t border-outline-variant space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-primary">
                    Credentials &amp; Experience
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    {CREDENTIALS.map((cred) => (
                      <div key={cred.label} className="flex items-center gap-2.5">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${cred.dotClass}`} />
                        <span className="font-semibold text-on-background">{cred.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="px-5 md:px-margin-desktop py-7 md:py-12">
          <div className="max-w-container-max mx-auto">
            <div className="mb-5 md:mb-7">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Parent Journey
              </span>
              <h2 className="font-headline-md text-xl md:text-2xl font-bold mt-1 text-primary">
                How We Work Together
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
              {JOURNEY_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="p-4 md:p-5 rounded-2xl border border-outline-variant bg-surface-container-lowest flex items-start gap-3.5"
                >
                  <div
                    className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-xs text-white ${step.badgeClass}`}
                  >
                    {step.num}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-primary">{step.title}</h3>
                    <p className="text-xs mt-1 leading-relaxed text-on-surface-variant">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specialized Pathways Grid */}
        <section
          id="services"
          className="px-5 md:px-margin-desktop py-7 md:py-12 bg-surface-container-lowest border-t border-outline-variant"
        >
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-5 md:mb-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent">
                  Tap Any Card for Details
                </span>
                <h2 className="font-headline-md text-xl md:text-2xl font-bold mt-1 text-primary">
                  Specialized Pathways
                </h2>
              </div>

              {/* Audience Filter */}
              <div className="inline-flex rounded-xl p-1 border border-outline-variant bg-background text-xs font-semibold">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'kids', label: 'Kids & Toddlers' },
                  { id: 'adults', label: 'Adults' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAudienceFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      audienceFilter === tab.id
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 md:gap-4">
              {PATHWAYS.filter(
                (p) => audienceFilter === 'all' || p.audience.includes(audienceFilter)
              ).map((pathway) => (
                <button
                  key={pathway.id}
                  type="button"
                  onClick={() => setSelectedPathway(pathway)}
                  className="text-left p-3.5 md:p-5 rounded-xl md:rounded-2xl border border-outline-variant bg-background hover:shadow-md hover:border-primary/30 transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="font-bold text-xs md:text-sm leading-snug text-primary">
                      {pathway.title}
                    </div>
                    <div className="text-[11px] md:text-xs mt-0.5 text-on-surface-variant">
                      {pathway.shortTag}
                    </div>
                  </div>
                  <div className="text-[11px] md:text-xs font-semibold text-accent">
                    Details →
                  </div>
                </button>
              ))}
            </div>

            {/* Guidance Banner */}
            <div className="mt-5 p-5 md:p-7 rounded-2xl border border-outline-variant bg-accent-soft text-center space-y-2.5">
              <h3 className="font-title-lg text-base md:text-lg font-bold text-primary">
                Not Sure Which Pathway Fits?
              </h3>
              <p className="text-xs md:text-sm max-w-md mx-auto text-on-surface-variant">
                Schedule a 15-minute consultation with Divyashree to find the right starting point for
                your family.
              </p>
              <button
                type="button"
                onClick={() => onBookAppointment(GUIDANCE_PATHWAY)}
                className="min-h-11 mt-1 px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold bg-primary text-on-primary hover:opacity-95 transition-opacity cursor-pointer"
              >
                Request Clinical Guidance
              </button>
            </div>
          </div>
        </section>

        {/* Parent Stories */}
        <section id="stories" className="px-5 md:px-margin-desktop py-7 md:py-12 border-t border-outline-variant">
          <div className="max-w-container-max mx-auto">
            <div className="mb-5 md:mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Parent Stories
              </span>
              <h2 className="font-headline-md text-xl md:text-2xl font-bold mt-1 text-primary">
                What Parents Say
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-5">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.author}
                  className="p-4 md:p-5 rounded-2xl border border-outline-variant bg-surface-container-lowest space-y-2.5"
                >
                  <p className="text-xs sm:text-sm italic leading-relaxed text-on-background">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="text-xs font-bold text-accent">{item.author}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section id="faq" className="px-5 md:px-margin-desktop py-7 md:py-12 bg-surface-container-lowest border-t border-outline-variant">
          <div className="max-w-container-max mx-auto">
            <h2 className="font-headline-md text-xl md:text-2xl font-bold mb-4 md:mb-6 text-primary">
              Common Questions
            </h2>
            <div className="space-y-2.5 text-xs md:text-sm">
              {FAQS.map((item, idx) => (
                <details
                  key={item.question}
                  open={idx === 0}
                  className="p-4 rounded-xl border border-outline-variant bg-surface-container-lowest"
                >
                  <summary className="font-bold cursor-pointer text-primary">
                    {item.question}
                  </summary>
                  <p className="mt-2 leading-relaxed text-on-surface-variant">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Expert Full Profile Expand Modal */}
      {expertModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setExpertModalOpen(false)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-12 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:col-span-5 bg-white flex items-center justify-center border-b sm:border-b-0 sm:border-r border-outline-variant">
              <img
                src="/therapist.jpg"
                alt="Divyashree Full Portrait"
                className="w-full h-64 sm:h-full object-contain object-bottom"
              />
            </div>
            <div className="sm:col-span-7 p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">
                    Our Expert • Full Profile
                  </span>
                  <h3 className="font-title-lg text-xl font-bold text-primary mt-0.5">
                    A Legacy of Care
                  </h3>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    Divyashree • Founder &amp; Speech-Language Pathologist
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExpertModalOpen(false)}
                  className="p-1.5 rounded-lg border border-outline-variant text-on-surface-variant hover:text-primary cursor-pointer"
                  aria-label="Close"
                >
                  <span className="material-symbols-outlined text-[18px] block">close</span>
                </button>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-on-surface-variant">
                With 5 years of dedicated clinical experience, I am Divyashree, a passionate
                Speech-Language Pathologist committed to making a real difference in every child’s
                communication journey. Too many families navigate this path without proper advice or
                therapy, and that is exactly the gap I built{' '}
                <strong className="text-on-background">Communica</strong> to fill. Here, parents
                and caregivers are trained, counselled, and empowered to actively support their
                child’s growth at home every single day.
              </p>
              <div className="space-y-2 text-xs pt-2 border-t border-outline-variant">
                <div className="font-bold uppercase tracking-wider text-primary">
                  All Credentials &amp; Experience
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {CREDENTIALS.map((cred) => (
                    <div key={cred.label} className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${cred.dotClass}`} />
                      <span className="font-semibold text-on-background">{cred.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setExpertModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-outline-variant text-on-surface-variant cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExpertModalOpen(false);
                    onBookAppointment();
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-primary text-on-primary cursor-pointer"
                >
                  Book with Divyashree →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Service Detail Modal */}
      {selectedPathway && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedPathway(null)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-accent">{selectedPathway.badge}</span>
                <h3 className="font-title-lg text-lg font-bold text-primary mt-0.5">
                  {selectedPathway.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPathway(null)}
                className="p-1.5 rounded-lg border border-outline-variant text-on-surface-variant hover:text-primary cursor-pointer"
                aria-label="Close"
              >
                <span className="material-symbols-outlined text-[18px] block">close</span>
              </button>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {selectedPathway.description}
            </p>
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedPathway(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-outline-variant text-on-surface-variant cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = selectedPathway.id;
                  setSelectedPathway(null);
                  onBookAppointment(id);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-primary text-on-primary cursor-pointer"
              >
                Book This Pathway →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
