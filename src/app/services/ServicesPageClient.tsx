'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {ArrowRight, Check} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import {
  ARCHITECTURAL_SWATCHES,
  ArchitecturalSwatch,
  SERVICES,
} from '../../data/businessInfo';

function ServicesPageContent({initialTab}: {initialTab?: string}) {
  const tabParam = initialTab;
  const [activeServiceId, setActiveServiceId] = useState<string>(() => {
    const match = SERVICES.find(
      (service) => service.id === tabParam || service.category === tabParam
    );
    return match?.id ?? SERVICES[0].id;
  });
  const [selectedSwatch, setSelectedSwatch] = useState<ArchitecturalSwatch>(
    ARCHITECTURAL_SWATCHES[0]
  );

  useEffect(() => {
    if (!tabParam) return;
    const match = SERVICES.find(
      (s) => s.id === tabParam || s.category === tabParam
    );
    if (match) {
      setActiveServiceId(match.id);
    }
  }, [tabParam]);

  const activeService =
    SERVICES.find((s) => s.id === activeServiceId) ?? SERVICES[0];

  return (
    <main className="flex-1">
      <section className="bg-[#1B3B6F] text-white py-12 lg:py-16 border-b border-white/10">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
          <p className="text-xs font-semibold text-[#E69F00] mb-2">
            Painting · Flooring · Renovation
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance max-w-2xl">
            Painting, Epoxy Flooring &amp; Renovation Services
          </h1>
          <p className="mt-4 text-base text-[#D4DFEF] max-w-2xl leading-relaxed">
            Explore domestic and commercial painting, epoxy flooring, and
            renovation painting. Select a service to review the scope and
            request a free on-site quote.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F5F7] text-[#141820] py-14 lg:py-20">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
          <div
            role="tablist"
            aria-label="Choose painting service"
            className="flex flex-wrap gap-2 mb-8"
          >
            {SERVICES.map((service) => {
              const active = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1B3B6F] text-white border-[#1B3B6F]'
                      : 'bg-white text-[#141820] border-[#141820]/15 hover:border-[#1B3B6F]'
                  }`}
                >
                  {service.number}. {service.title}
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#141820]/10 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="relative lg:col-span-6 aspect-[16/11] lg:aspect-auto bg-[#E4E7EC]">
              <Image
                src={activeService.image}
                alt={activeService.imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold text-[#1B3B6F]">
                  {activeService.sectorLabel} · {activeService.meta}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141820] mt-1.5">
                  {activeService.title}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#141820]/80">
                  {activeService.summary}
                </p>
                <p className="mt-3 text-sm leading-[1.65] text-[#141820]/70">
                  {activeService.details}
                </p>

                <ul className="mt-6 border-t border-[#141820]/10 divide-y divide-[#141820]/10">
                  {activeService.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="py-3 flex items-start gap-2.5 text-sm text-[#141820]/85"
                    >
                      <Check className="w-4 h-4 text-[#1B3B6F] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#141820]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#141820]/55">Recommended System</p>
                  <p className="text-sm font-medium text-[#141820]">
                    {activeService.recommendedSheen}
                  </p>
                </div>

                <Link
                  href={`/contact?scope=${encodeURIComponent(
                    activeService.category === 'exterior'
                      ? 'Exterior'
                      : activeService.category === 'commercial'
                        ? 'Interior & Exterior'
                        : 'Interior'
                  )}&sector=${encodeURIComponent(
                    activeService.category === 'commercial'
                      ? 'Commercial'
                      : 'Domestic'
                  )}&note=${encodeURIComponent(
                    `Service requested: ${activeService.title}`
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Quote This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white text-[#141820] py-14 lg:py-18">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
          <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
            Flooring &amp; Renovation Painting
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
            More services for your property
          </h2>
          <ul className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-x-8">
            <li className="border-t border-[#141820]/15">
              <Link
                href="/services/epoxy-flooring"
                className="flex items-center justify-between gap-4 py-4 font-semibold hover:text-[#1B3B6F]"
              >
                <span>Epoxy Flooring</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </li>
            <li className="border-t border-[#141820]/15">
              <Link
                href="/services/epoxy-flake-flooring"
                className="flex items-center justify-between gap-4 py-4 font-semibold hover:text-[#1B3B6F]"
              >
                <span>Epoxy Flake Flooring</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </li>
            <li className="border-t border-[#141820]/15">
              <Link
                href="/services/renovation-painting"
                className="flex items-center justify-between gap-4 py-4 font-semibold hover:text-[#1B3B6F]"
              >
                <span>Renovation Painting</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-[#141820] text-white py-16 lg:py-24">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#E69F00] mb-2">
                Colour &amp; Finish Studio
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                Test architectural colours before requesting your quote.
              </h2>
            </div>
            <p className="text-sm text-[#B8C2D1] max-w-sm">
              Click any swatch to preview how it pairs with ceilings, doors,
              and trim. We match all major Australian paint brands.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 bg-[#0D1016] border border-white/15 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3.5">
                <div>
                  <p className="text-xs text-[#B8C2D1]">Selected Tone</p>
                  <p className="font-display text-lg font-semibold text-white">
                    {selectedSwatch.name}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#E69F00]">
                  {selectedSwatch.code} · {selectedSwatch.hex}
                </span>
              </div>

              <div className="w-full aspect-[16/10] rounded-lg overflow-hidden border border-white/15 bg-black/25">
                <svg
                  viewBox="0 0 640 400"
                  role="img"
                  aria-label={`Room preview in ${selectedSwatch.name}`}
                  className="w-full h-full block"
                >
                  <rect x="0" y="0" width="640" height="58" fill={selectedSwatch.trimHex} />
                  <rect
                    x="0"
                    y="58"
                    width="440"
                    height="276"
                    fill={selectedSwatch.hex}
                    style={{transition: 'fill 180ms cubic-bezier(0.16, 1, 0.3, 1)'}}
                  />
                  <polygon
                    points="440,58 640,36 640,350 440,334"
                    fill={selectedSwatch.accentHex}
                    style={{transition: 'fill 180ms cubic-bezier(0.16, 1, 0.3, 1)'}}
                  />
                  <rect x="76" y="106" width="144" height="168" fill="#DCE4EC" stroke={selectedSwatch.trimHex} strokeWidth="10" />
                  <line x1="148" y1="106" x2="148" y2="274" stroke={selectedSwatch.trimHex} strokeWidth="5" />
                  <rect x="284" y="114" width="102" height="220" fill={selectedSwatch.trimHex} />
                  <rect
                    x="295"
                    y="125"
                    width="80"
                    height="209"
                    fill={selectedSwatch.id === 'studio-ochre' ? '#1E1E1C' : selectedSwatch.accentHex}
                  />
                  <rect x="0" y="316" width="440" height="18" fill={selectedSwatch.trimHex} />
                  <rect x="0" y="334" width="440" height="66" fill="#C9B9A3" />
                  <polygon points="440,334 640,350 640,400 440,400" fill="#B5A48D" />
                </svg>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-sm text-[#DCE2EC]">
                  <p className="font-semibold text-white">
                    {selectedSwatch.sheen} · {selectedSwatch.coats}
                  </p>
                  <p className="text-xs text-[#B8C2D1] mt-0.5">
                    {selectedSwatch.notes}
                  </p>
                </div>
                <Link
                  href={`/contact?note=${encodeURIComponent(
                    `Preferred colour: ${selectedSwatch.name} (${selectedSwatch.code}, ${selectedSwatch.sheen})`
                  )}`}
                  className="px-4 py-2.5 text-xs font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  Use Colour in Quote
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 content-start">
              {ARCHITECTURAL_SWATCHES.map((swatch) => {
                const active = swatch.id === selectedSwatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setSelectedSwatch(swatch)}
                    aria-pressed={active}
                    className={`text-left rounded-xl border p-4 transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'border-[#E69F00] bg-[#0D1016]'
                        : 'border-white/15 bg-[#1C2330] hover:border-white/35'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-12 h-12 rounded-lg border border-white/20 shrink-0"
                        style={{backgroundColor: swatch.hex}}
                      />
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-sm font-semibold text-white truncate">
                            {swatch.name}
                          </span>
                          <span className="font-mono text-[11px] tabular-nums text-[#B8C2D1]">
                            {swatch.code}
                          </span>
                        </div>
                        <p className="text-xs text-[#B8C2D1] mt-0.5 truncate">
                          {swatch.surface}
                        </p>
                        <p className="text-[11px] text-[#8E9BB0] mt-1">
                          {swatch.sheen}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ServicesPageClient({
  initialTab,
}: {
  initialTab?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <ServicesPageContent initialTab={initialTab} />
      <Footer />
    </div>
  );
}
