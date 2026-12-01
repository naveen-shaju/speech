import { useState } from 'react';

export default function Navbar({
  mode = 'landing',
  activeTab = 'about',
  onTabClick,
  onBookAppointment,
  onExit,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'about', label: 'Expertise', href: '#about' },
    { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'faq', label: 'FAQ', href: '#faq' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (id) => {
    setMenuOpen(false);
    if (onTabClick) onTabClick(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-2.5 md:py-3 flex items-center justify-between gap-3">
        {/* Brand */}
        <a
          href={mode === 'landing' ? '#hero' : undefined}
          onClick={
            mode === 'booking'
              ? (e) => {
                  e.preventDefault();
                  onExit?.();
                }
              : undefined
          }
          className="flex items-center gap-2.5 min-w-0 cursor-pointer"
        >
          <img
            src="/logo.jpeg"
            alt="Communica Speech & Development Care Center Logo"
            className="h-9 md:h-11 w-auto rounded-md object-contain shrink-0 bg-white p-0.5 border border-outline-variant"
          />
          <div className="min-w-0">
            <div className="font-title-lg font-bold text-sm md:text-base text-primary leading-tight truncate">
              Communica
            </div>
            <div className="text-[11px] text-on-surface-variant leading-tight truncate">
              Speech &amp; Development Care
            </div>
          </div>
        </a>

        {mode === 'landing' ? (
          <>
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  className={`transition-colors py-1 ${
                    activeTab === item.id
                      ? 'text-primary font-semibold border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onBookAppointment}
                className="min-h-10 inline-flex items-center bg-primary text-on-primary px-3.5 md:px-5 py-2 rounded-full text-xs md:text-sm font-semibold shadow-sm hover:opacity-95 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="md:hidden">Book Appointment</span>
                <span className="hidden md:inline">Book an Appointment</span>
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="md:hidden p-2 rounded-lg border border-outline-variant text-primary cursor-pointer"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                <span className="material-symbols-outlined text-[20px] block">
                  {menuOpen ? 'close' : 'menu'}
                </span>
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={onExit}
            className="min-h-10 inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-on-surface-variant hover:text-primary px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>Back to Home</span>
          </button>
        )}
      </div>

      {/* Mobile Drawer */}
      {mode === 'landing' && menuOpen && (
        <nav className="md:hidden border-t border-outline-variant bg-surface-container-lowest px-5 py-3 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => handleLinkClick(item.id)}
              className={`block py-2.5 text-sm font-medium border-b border-outline-variant/50 last:border-b-0 ${
                activeTab === item.id ? 'text-primary font-semibold' : 'text-on-background'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
