'use client';

import {useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Menu, X} from 'lucide-react';
import {BUSINESS_INFO} from '../data/businessInfo';
import WhatsAppIcon from './WhatsAppIcon';

const NAV_LINKS = [
  {label: 'Home', href: '/'},
  {label: 'Services', href: '/services'},
  {label: 'Projects', href: '/projects'},
  {label: 'About', href: '/about'},
  {label: 'Contact', href: '/contact'},
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#141820]/95 backdrop-blur-sm border-b border-white/12">
      <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 h-16 flex items-center justify-between gap-8">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E69F00]"
        >
          {BUSINESS_INFO.shortName}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8C2D1]"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-1 transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 ${
                  isActive ? 'text-[#E69F00] underline underline-offset-4' : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold bg-[#25D366] hover:bg-[#1FB858] text-[#0D1016] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white rounded-lg hover:bg-white/10 transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/12 bg-[#141820]">
          <nav
            aria-label="Mobile navigation"
            className="max-w-[1480px] mx-auto px-3 py-4 flex flex-col gap-1"
          >
            {[...NAV_LINKS, {label: 'FAQs', href: '/faqs'}].map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-3 text-base font-medium rounded-lg transition-colors duration-150 ${
                    isActive
                      ? 'bg-white/10 text-[#E69F00]'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={BUSINESS_INFO.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#25D366] hover:bg-[#1FB858] text-[#0D1016] rounded-lg transition-colors duration-150"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
