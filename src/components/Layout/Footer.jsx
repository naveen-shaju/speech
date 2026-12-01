import { useState } from 'react';

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    body: 'Communica Speech & Development Care Center respects your family’s privacy. Information submitted through our appointment booking form is used solely to coordinate clinical consultations and intake preparation, and is never shared with third parties.',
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
        className="bg-surface-container border-t border-outline-variant w-full px-5 md:px-margin-desktop py-7 md:py-12"
      >
        <div className="max-w-container-max mx-auto grid grid-cols-2 md:grid-cols-12 gap-x-4 gap-y-5 md:gap-8 pb-5 md:pb-8 border-b border-outline-variant">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.jpeg"
                alt="Communica Speech & Development Care Center Logo"
                className="h-9 md:h-11 w-auto rounded-md object-contain bg-white p-0.5 border border-outline-variant"
              />
              <div>
                <div className="font-title-lg font-bold text-sm text-primary leading-tight">
                  Communica
                </div>
                <div className="text-[11px] text-on-surface-variant leading-tight">
                  Speech &amp; Development Care Center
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
              href="mailto:communicasdc@outlook.com"
              className="inline-flex items-center gap-2 py-1 text-xs text-on-background hover:text-primary hover:underline whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-accent text-[16px]">mail</span>
              <span>communicasdc@outlook.com</span>
            </a>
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
          <span>© 2026 Speech &amp; Development Care Center.</span>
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
