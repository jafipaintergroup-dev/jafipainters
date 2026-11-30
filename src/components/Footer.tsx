'use client';

import Link from 'next/link';
import {BUSINESS_INFO} from '../data/businessInfo';

export default function Footer() {
  return (
    <footer className="bg-[#0D1016] text-[#B8C2D1] border-t border-white/10">
      <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-4">
            <p className="font-display text-lg font-semibold text-white">
              {BUSINESS_INFO.legalName}
            </p>
            <p className="text-sm opacity-80 mt-2.5 max-w-sm leading-relaxed">
              {BUSINESS_INFO.tagline}. Providing clean surface preparation,
              durable coatings, and free quotes across Australia.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold bg-[#E69F00] hover:bg-[#CF8F00] text-[#141820] rounded-lg transition-colors duration-150 whitespace-nowrap"
            >
              Request a Free Quote
            </Link>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-medium mb-3 text-white">Services</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services?tab=interior"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Interior Painting
                </Link>
              </li>
              <li>
                <Link
                  href="/services?tab=exterior"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Exterior Painting
                </Link>
              </li>
              <li>
                <Link
                  href="/services?tab=domestic"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Domestic & Residential
                </Link>
              </li>
              <li>
                <Link
                  href="/services?tab=commercial"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Commercial & Strata
                </Link>
              </li>
              <li>
                <Link
                  href="/services/epoxy-flooring"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Epoxy Flooring
                </Link>
              </li>
              <li>
                <Link
                  href="/services/epoxy-flake-flooring"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Epoxy Flake Flooring
                </Link>
              </li>
              <li>
                <Link
                  href="/services/renovation-painting"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Renovation Painting
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-medium mb-3 text-white">Company</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/projects"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-medium mb-3 text-white">Contact</p>
            <ul className="space-y-2 text-sm">
              {BUSINESS_INFO.phones.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.href}
                    className="font-mono tabular-nums hover:text-white hover:underline underline-offset-4"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={BUSINESS_INFO.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E69F00] hover:text-white hover:underline underline-offset-4"
                >
                  WhatsApp Business
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.legalName}
          </p>
          <p>Australia · {BUSINESS_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
