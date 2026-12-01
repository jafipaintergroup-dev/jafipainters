'use client';

import {useState} from 'react';
import Image from 'next/image';
import {Check} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import {BUSINESS_INFO, PROCESS_STEPS} from '../../data/businessInfo';

export default function AboutPage() {
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);
  const activeStage = PROCESS_STEPS[selectedStageIndex];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-[#1B3B6F] text-white py-12 lg:min-h-[420px] lg:py-16 border-b border-white/10">
          <Image
            src={BUSINESS_INFO.aboutHeroImage}
            alt={BUSINESS_INFO.aboutHeroAlt}
            fill
            sizes="100vw"
            preload
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#141820]/90 via-[#141820]/75 to-[#141820]/60"
          />
          <div className="relative z-10 max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 w-full">
            <p className="text-xs font-semibold text-[#E69F00] mb-2">
              Our Company · {BUSINESS_INFO.country}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance max-w-2xl">
              {BUSINESS_INFO.legalName}
            </h1>
            <p className="mt-4 text-base text-[#D4DFEF] max-w-2xl leading-relaxed">
              {BUSINESS_INFO.tagline}. Dedicated to clean surface preparation,
              reliable scheduling, and durable finishes across residential and
              commercial properties.
            </p>
          </div>
        </section>

        <section className="bg-[#F4F5F7] text-[#141820] py-16 lg:py-24">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
                Our Approach
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141820] text-balance">
                Thorough prep work is what separates a 2-year paint job from a
                10-year finish.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#141820]/80">
                Before opening a tin of topcoat, our painters inspect every
                wall, cornice, window frame, and exterior board. We mask
                adjacent surfaces cleanly, repair cracks, sand between coats,
                and prime bare substrates properly.
              </p>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#141820]/80">
                Whether working inside an occupied family home or scheduling
                after-hours commercial spaces, we communicate clearly from free
                site measure to final walk-through.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#141820]/12 bg-white">
                <Image
                  src={BUSINESS_INFO.craftImage}
                  alt={BUSINESS_INFO.craftAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#E4E7EC] text-[#141820] py-16 lg:py-24">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <div className="max-w-xl mb-8">
              <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
                Interactive Workflow
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#141820]">
                Click any stage to view our on-site checklist.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 flex flex-col gap-2.5">
                {PROCESS_STEPS.map((step, idx) => {
                  const active = idx === selectedStageIndex;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setSelectedStageIndex(idx)}
                      aria-pressed={active}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1B3B6F] text-white border-[#1B3B6F]'
                          : 'bg-[#F4F5F7] text-[#141820] border-[#141820]/12 hover:bg-white'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          active ? 'text-[#E69F00]' : 'text-[#1B3B6F]'
                        }`}
                      >
                        Stage {step.number}
                      </span>
                      <p className="font-display text-base font-semibold mt-1">
                        {step.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 bg-white text-[#141820] rounded-xl p-6 sm:p-8 border border-[#141820]/12">
                <p className="font-mono text-xs font-semibold text-[#1B3B6F]">
                  Stage {activeStage.number} Details
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#141820] mt-1.5">
                  {activeStage.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#141820]/80">
                  {activeStage.description}
                </p>

                <ul className="mt-6 border-t border-[#141820]/10 divide-y divide-[#141820]/10">
                  {activeStage.checklist.map((item) => (
                    <li
                      key={item}
                      className="py-3 flex items-center gap-2.5 text-sm font-medium text-[#141820]"
                    >
                      <Check className="w-4 h-4 text-[#1B3B6F] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
