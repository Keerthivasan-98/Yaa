import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {Link, useRouter} from './Router';

const DESKTOP_NAV = [
  {label: 'About', to: '/about'},
  {label: 'Services', to: '/services'},
  {label: 'Products', to: '/products'},
  {label: 'Case Studies', to: '/case-studies'},
  {label: 'Insights', to: '/insights'},
  {label: 'Contact', to: '/contact'},
];

const MOBILE_NAV = [
  {label: 'Home', to: '/'},
  {label: 'About Us', to: '/about'},
  {label: 'Services', to: '/services'},
  {label: 'Industries', to: '/industries'},
  {label: 'Our Products', to: '/products'},
  {label: 'Case Studies', to: '/case-studies'},
  {label: 'Insights', to: '/insights'},
  {label: 'Contact', to: '/contact'},
];

export function Header() {
  const {pathname} = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#DFE2E9]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official Yaa Creations logo */}
        <Link
          to="/"
          className="inline-flex items-center shrink-0 whitespace-nowrap"
          aria-label="Yaa Creations Home"
        >
          <img
            src="/src/assets/images/official/yaa_logo.png"
            alt="Yaa Creations — We Make IT Happen"
            width={160}
            height={50}
            className="h-10 sm:h-11 w-auto object-contain block"
          />
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {DESKTOP_NAV.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`text-[14px] font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                  active
                    ? 'text-[#080131] border-[#FF8E01]'
                    : 'text-[#52596A] border-transparent hover:text-[#080131] hover:border-[#DFE2E9]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/consultation"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold text-[#080131] bg-[#FF8E01] hover:bg-[#FFB14D] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Book a Consultation
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#DFE2E9] text-[#080131] hover:bg-[#F6F7F9] transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" strokeWidth={1.75} /> : <Menu className="w-5 h-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-white border-t border-[#DFE2E9] px-5 sm:px-8 py-6"
        >
          <ul className="space-y-1">
            {MOBILE_NAV.map((item) => {
              const active = isActive(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between py-3 text-[16px] border-b border-[#ECEEF2] transition-colors ${
                      active ? 'font-semibold text-[#B85D00]' : 'font-medium text-[#080131]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="pt-5">
            <Link
              to="/consultation"
              className="w-full inline-flex items-center justify-center px-5 py-3 text-[14px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] transition-colors"
            >
              Book a Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
