import { useState } from 'react';

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    body: 'Communica Speech & Development Care respects your family’s privacy. Information submitted through our appointment booking form is used solely to coordinate clinical consultations and intake preparation, and is never shared with third parties.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'Initial 15-minute discovery calls and scheduled therapy sessions are subject to clinician availability across IST and GST time zones. Please provide at least 24 hours notice for rescheduling.',
  },
};

export default function Footer({ onNavigateSection }) {
  const [legalModal, setLegalModal] = useState(null);

  const handleSectionLink = (e, sectionId) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(sectionId);
    }
  };

  return (
    <>
      <footer
        id="contact"
        className="bg-surface-container border-t border-outline-variant w-full px-5 md:px-margin-desktop pt-7 pb-24 md:py-12"
      >
        <div className="max-w-container-max mx-auto grid grid-cols-2 md:grid-cols-12 gap-x-4 gap-y-5 md:gap-8 pb-5 md:pb-8 border-b border-outline-variant">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.jpeg"
                alt="Communica Speech & Development Care Logo"
                className="h-9 md:h-11 w-auto rounded-md object-contain bg-white p-0.5 border border-outline-variant"
              />
              <div>
                <div className="font-title-lg font-bold text-sm text-primary leading-tight">
                  Communica
                </div>
                <div className="text-[11px] text-on-surface-variant leading-tight">
                  Speech &amp; Development Care
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-on-surface-variant max-w-xs">
              Compassionate expertise for speech and developmental milestones.
            </p>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-4 space-y-2.5">
            <h4 className="font-bold text-[11px] md:text-xs uppercase tracking-wider text-primary">
              Contact
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-2 text-[11px] md:text-xs">
              <a
                href="tel:+919591443225"
                className="flex items-center justify-center md:justify-start gap-1.5 py-2 md:py-1 px-2.5 md:px-0 rounded-lg md:rounded-none border md:border-0 border-outline-variant bg-surface-container-lowest md:bg-transparent font-medium text-on-background hover:text-primary transition-colors whitespace-nowrap"
              >
                <span className="text-accent font-bold">IN</span>
                <span>+91 95914 43225</span>
              </a>
              <a
                href="tel:+971545957404"
                className="flex items-center justify-center md:justify-start gap-1.5 py-2 md:py-1 px-2.5 md:px-0 rounded-lg md:rounded-none border md:border-0 border-outline-variant bg-surface-container-lowest md:bg-transparent font-medium text-on-background hover:text-primary transition-colors whitespace-nowrap"
              >
                <span className="text-accent font-bold">UAE</span>
                <span>+971 54 595 7404</span>
              </a>
            </div>
            <a
              href="mailto:communicasdc@gmail.com"
              className="inline-flex items-center gap-2 py-1 text-xs text-on-background hover:text-primary hover:underline whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-accent text-[16px]">mail</span>
              <span>communicasdc@gmail.com</span>
            </a>

            {/* Social Profiles */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://www.linkedin.com/in/divya-nikhil-a5091220b?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Divyashree on LinkedIn"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-background hover:text-primary hover:border-primary/40 transition-colors"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="text-[#0A66C2] shrink-0"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.instagram.com/divyanikhilspeaks?cnvx=MXN6aG51eTVpajVueg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Divyashree on Instagram"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-background hover:text-primary hover:border-primary/40 transition-colors"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="text-[#E4405F] shrink-0"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Practice */}
          <div className="col-span-1 md:col-span-2 space-y-2.5">
            <h4 className="font-bold text-[11px] md:text-xs uppercase tracking-wider text-primary">
              Practice
            </h4>
            <ul className="space-y-1.5 md:space-y-2 text-xs text-on-surface-variant">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleSectionLink(e, 'about')}
                  className="hover:text-primary hover:underline transition-colors"
                >
                  About Divyashree
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleSectionLink(e, 'services')}
                  className="hover:text-primary hover:underline transition-colors"
                >
                  Pathways
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => handleSectionLink(e, 'how-it-works')}
                  className="hover:text-primary hover:underline transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleSectionLink(e, 'faq')}
                  className="hover:text-primary hover:underline transition-colors"
                >
                  Parent FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="col-span-1 md:col-span-2 space-y-2.5">
            <h4 className="font-bold text-[11px] md:text-xs uppercase tracking-wider text-primary">
              Hours
            </h4>
            <ul className="space-y-1.5 md:space-y-2 text-xs text-on-surface-variant">
              <li className="flex justify-between gap-2">
                <span>Mon–Fri</span>
                <span className="font-medium text-on-background">8:00–18:00</span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Saturday</span>
                <span className="font-medium text-on-background">9:00–14:00</span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Sunday</span>
                <span className="font-medium text-warm">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-container-max mx-auto pt-4 md:pt-6 flex flex-wrap justify-between items-center gap-2 text-[11px] md:text-xs text-on-surface-variant">
          <span>© 2026 Speech &amp; Development Care.</span>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-primary hover:underline cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-primary hover:underline cursor-pointer"
            >
              Terms
            </button>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-title-lg text-lg font-bold text-primary">
                {LEGAL_COPY[legalModal].title}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-lg border border-outline-variant text-on-surface-variant hover:text-primary cursor-pointer"
                aria-label="Close"
              >
                <span className="material-symbols-outlined text-[18px] block">close</span>
              </button>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {LEGAL_COPY[legalModal].body}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-primary text-on-primary cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
