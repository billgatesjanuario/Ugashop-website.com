import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS } from '../data/ugashopData';

interface NavbarProps {
  onDownloadApk: () => void;
}

const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'How It Works', href: '#compare' },
  { label: 'Features', href: '#features' },
  { label: 'App Screens', href: '#screens' },
  { label: 'For Sellers', href: '#sellers' },
];

export default function Navbar({ onDownloadApk }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ugashop-border/70 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ugashop-orange"
        >
          <span className="relative flex h-11 w-11 shrink-0 overflow-hidden rounded-xl sm:h-12 sm:w-12">
            <img
              src={ASSETS.logo}
              alt="Ugashop logo"
              referrerPolicy="no-referrer"
              className="absolute top-1/2 left-1/2 h-[192%] w-[192%] max-w-none -translate-x-1/2 -translate-y-[36%] mix-blend-multiply select-none"
            />
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight text-ugashop-ink whitespace-nowrap">
            Ugashop
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-ugashop-muted underline-offset-8 transition-colors duration-150 hover:text-ugashop-ink hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onDownloadApk}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-ugashop-orange px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-ugashop-orange-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugashop-orange md:inline-flex"
          >
            Get the App
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-ugashop-border text-ugashop-ink transition-colors hover:bg-ugashop-variant md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-ugashop-border bg-ugashop-cream px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex h-11 items-center text-base font-medium text-ugashop-ink"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onDownloadApk();
              }}
              className="mt-3 flex h-11 w-full items-center justify-center rounded-lg bg-ugashop-orange px-5 text-sm font-semibold text-white transition-colors hover:bg-ugashop-orange-dark"
            >
              Get the App
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
