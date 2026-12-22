import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Quote Builder', href: '#quote-builder' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const showFrostedBar = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        showFrostedBar
          ? 'border-b border-[#EAE4E0]/90 bg-[#F8F6F4]/88 shadow-[0_6px_24px_-16px_rgba(27,20,23,0.16)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="shrink-0 text-lg font-semibold tracking-tight text-[#1B1417] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E6B]"
        >
          Nola &amp; Bloom
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-medium text-[#5C5055] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 py-1 whitespace-nowrap decoration-[#C83E6B]/60 transition-colors duration-150 hover:text-[#1B1417] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E6B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Secondary outline CTA so the Hero's rose "Build a Quote" owns primary focus */}
        <div className="hidden shrink-0 items-center md:flex">
          <a
            href="#quote-builder"
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#D8CEC8] bg-white/75 px-5 py-2 text-sm font-medium text-[#1B1417] whitespace-nowrap backdrop-blur-md transition-all duration-150 hover:border-[#C83E6B] hover:bg-white hover:text-[#B02E58] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B]"
          >
            Build a Quote
          </a>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#quote-builder"
            onClick={handleNavClick}
            className="inline-flex min-h-[36px] shrink-0 items-center justify-center rounded-full border border-[#D8CEC8] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#1B1417] whitespace-nowrap backdrop-blur-md transition-colors hover:border-[#C83E6B] hover:text-[#B02E58]"
          >
            Quote
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1B1417] transition-colors hover:bg-[#EAE4E0]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#EAE4E0] bg-[#F8F6F4]/96 px-4 pt-3 pb-5 shadow-lg backdrop-blur-md md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#1B1417] transition-colors hover:bg-[#FBF0F3] hover:text-[#C83E6B]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#quote-builder"
                onClick={handleNavClick}
                className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#C83E6B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A93158]"
              >
                Build a Quote
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
