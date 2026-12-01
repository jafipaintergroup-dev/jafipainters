'use client';

import {useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {ArrowRight, Check} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectModal from '../components/ProjectModal';
import {
  ARCHITECTURAL_SWATCHES,
  ArchitecturalSwatch,
  BUSINESS_INFO,
  PROCESS_STEPS,
  PROJECTS,
  ProjectItem,
  SERVICES,
} from '../data/businessInfo';

function getContrastingTextColor(hexColor: string) {
  const red = parseInt(hexColor.slice(1, 3), 16) / 255;
  const green = parseInt(hexColor.slice(3, 5), 16) / 255;
  const blue = parseInt(hexColor.slice(5, 7), 16) / 255;
  const linearize = (channel: number) =>
    channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  const luminance =
    0.2126 * linearize(red) +
    0.7152 * linearize(green) +
    0.0722 * linearize(blue);

  return (luminance + 0.05) / 0.05 > 1.05 / (luminance + 0.05)
    ? '#141820'
    : '#FFFFFF';
}

export default function HomePage() {
  const [selectedSwatch, setSelectedSwatch] = useState<ArchitecturalSwatch>(
    ARCHITECTURAL_SWATCHES[1]
  );
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const activeStage = PROCESS_STEPS[activeStageIndex];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Band 1: Full-Bleed Candid Documentary Hero (Deep Slate #141820) */}
        <section className="relative bg-[#141820] text-white min-h-[540px] lg:min-h-[620px] flex items-end">
          <Image
            src={BUSINESS_INFO.heroImage}
            alt={BUSINESS_INFO.heroAlt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141820] via-[#141820]/70 to-[#141820]/30"
          />

          <div className="relative z-10 w-full max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 py-12 sm:py-16 lg:py-20">
            <div className="max-w-2xl">
              <h1 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[1.06] tracking-tight text-white text-balance">
                Craft-Focused House &amp; Commercial Painters.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#DCE2EC] max-w-xl leading-relaxed">
                Experienced tradespeople delivering thorough plaster prep,
                exterior restoration, and clean interior finishes across
                Australia.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors whitespace-nowrap"
                >
                  <span>Book a Free Site Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold bg-white/10 text-white border border-white/25 rounded-lg hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Band 2: Cool Crisp Concrete (#F4F5F7) — Sticky Left / Scrolling Right Service Dossier */}
        <section className="bg-[#F4F5F7] text-[#141820] py-16 lg:py-24">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
                  Service Dossier
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141820] text-balance">
                  Every wall, timber frame &amp; exterior surface handled properly.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#141820]/75 leading-relaxed">
                  Explore our four core painting divisions. Click any division
                  to inspect prep steps or start a tailored free quote.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/services"
                    className="px-5 py-3 text-sm font-semibold bg-[#141820] text-white rounded-lg hover:bg-[#1B3B6F] transition-colors whitespace-nowrap"
                  >
                    Full Services Guide
                  </Link>
                  <Link
                    href="/projects"
                    className="px-5 py-3 text-sm font-semibold border border-[#141820]/20 text-[#141820] rounded-lg hover:border-[#1B3B6F] transition-colors whitespace-nowrap"
                  >
                    Before / After
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-6">
                {SERVICES.map((service) => (
                  <article
                    key={service.id}
                    className="bg-white border border-[#141820]/12 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                  >
                    <div className="relative sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#E4E7EC]">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(min-width: 640px) 42vw, 100vw"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#1B3B6F]">
                          {service.number} · {service.sectorLabel}
                        </p>
                        <h3 className="font-display text-xl font-semibold text-[#141820] mt-1">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#141820]/75">
                          {service.summary}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#141820]/10 flex items-center justify-between gap-3">
                        <Link
                          href={`/services?tab=${service.id}`}
                          className="text-xs font-semibold text-[#141820] underline underline-offset-4 hover:text-[#1B3B6F]"
                        >
                          Read Prep Specs
                        </Link>
                        <Link
                          href={`/contact?note=${encodeURIComponent(
                            `Inquiry for: ${service.title}`
                          )}`}
                          className="px-3.5 py-2 text-xs font-semibold bg-[#1B3B6F] text-white rounded-md hover:bg-[#152E58] transition-colors whitespace-nowrap"
                        >
                          Request Quote
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: Architectural Cobalt (#1B3B6F) — Interactive Colour & Finish Studio */}
        <section className="bg-[#1B3B6F] text-white py-16 lg:py-24">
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
              <p className="text-sm text-[#D4DFEF] max-w-sm">
                Choose a colour swatch to see the room transform. This
                illustrative preview may look different under your lighting
                and on your surfaces.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 bg-[#0D1016] border border-white/15 rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3.5">
                  <div>
                    <p className="text-xs text-[#B8C2D1]">Selected Colour</p>
                    <p className="font-display text-lg font-semibold text-white">
                      {selectedSwatch.name}
                    </p>
                  </div>
                </div>

                <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden border border-white/15 bg-black/25">
                  <Image
                    src={selectedSwatch.previewImage}
                    alt={selectedSwatch.previewAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div
                  role="group"
                  aria-label="Choose a colour"
                  className="grid grid-cols-3 gap-1.5 lg:hidden"
                >
                  {ARCHITECTURAL_SWATCHES.map((swatch) => {
                    const active = swatch.id === selectedSwatch.id;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setSelectedSwatch(swatch)}
                        aria-label={`Use ${swatch.name}`}
                        aria-pressed={active}
                        className={`flex min-h-16 items-center justify-center rounded-sm border-2 px-1.5 py-2 text-center transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'border-[#E69F00] ring-1 ring-[#E69F00]/50'
                            : 'border-white/30 hover:border-white/70'
                        }`}
                        style={{
                          backgroundColor: swatch.hex,
                          color: getContrastingTextColor(swatch.hex),
                        }}
                      >
                        <span className="flex flex-col items-center gap-0.5 leading-tight">
                          <span className="text-[9px] font-semibold uppercase tracking-wide">
                            Use
                          </span>
                          <span className="text-[11px] font-bold">
                            {swatch.name}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-end">
                  <Link
                    href={`/contact?note=${encodeURIComponent(
                      `Preferred colour: ${selectedSwatch.name}`
                    )}`}
                    className="px-4 py-2.5 text-xs font-semibold bg-[#E69F00] text-[#141820] rounded-md hover:bg-[#CF8F00] transition-colors whitespace-nowrap"
                  >
                    Use Colour in Quote
                  </Link>
                </div>
              </div>

              <div
                role="group"
                aria-label="Choose a colour"
                className="hidden lg:grid lg:col-span-6 grid-cols-2 gap-3.5 content-start"
              >
                {ARCHITECTURAL_SWATCHES.map((swatch) => {
                  const active = swatch.id === selectedSwatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setSelectedSwatch(swatch)}
                      aria-label={swatch.name}
                      aria-pressed={active}
                      className={`text-left rounded-md border p-3.5 transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-[#E69F00] bg-[#0D1016]'
                          : 'border-white/15 bg-[#1C2330] hover:border-white/35'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          aria-hidden="true"
                          className="w-10 h-10 rounded-sm border border-white/20 shrink-0"
                          style={{backgroundColor: swatch.hex}}
                        />
                        <span className="font-display text-sm font-semibold text-white">
                          {swatch.name}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Band 4: Cool Concrete Mist (#E4E7EC) — Interactive Process Tabs & Project Inspection */}
        <section className="bg-[#E4E7EC] text-[#141820] py-16 lg:py-24">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <div className="mb-14">
              <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
                4-Stage Workflow
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141820] mb-6">
                Click any stage to inspect our on-site standards
              </h2>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-5">
                {PROCESS_STEPS.map((step, idx) => {
                  const active = idx === activeStageIndex;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveStageIndex(idx)}
                      className={`p-3.5 text-left rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1B3B6F] text-white border-[#1B3B6F]'
                          : 'bg-[#F4F5F7] text-[#141820] border-[#141820]/12 hover:bg-white'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs ${
                          active ? 'text-[#E69F00]' : 'text-[#1B3B6F]'
                        }`}
                      >
                        Stage {step.number}
                      </span>
                      <p className="font-display text-sm font-semibold mt-0.5">
                        {step.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="bg-white border border-[#141820]/12 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <h3 className="font-display text-xl font-semibold text-[#141820]">
                    {activeStage.number}. {activeStage.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#141820]/80">
                    {activeStage.description}
                  </p>
                </div>
                <ul className="space-y-2 text-sm font-medium text-[#141820] shrink-0">
                  {activeStage.checklist.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#1B3B6F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-2xl font-semibold text-[#141820]">
                  Click a Project to Inspect
                </h2>
                <Link
                  href="/projects"
                  className="text-sm font-semibold text-[#141820] underline underline-offset-4 hover:text-[#1B3B6F]"
                >
                  All Projects →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PROJECTS.slice(0, 2).map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="group text-left bg-white border border-[#141820]/12 rounded-xl overflow-hidden hover:border-[#1B3B6F] transition-colors cursor-pointer"
                  >
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#D5DBE3]">
                      <Image
                        src={project.afterImage}
                        alt={project.afterAlt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                      />
                    </div>
                    <div className="p-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-[#1B3B6F]">
                          {project.category} · {project.duration}
                        </p>
                        <h3 className="font-display text-lg font-semibold text-[#141820] mt-1">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowRight className="w-5 h-5 text-[#141820] shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
