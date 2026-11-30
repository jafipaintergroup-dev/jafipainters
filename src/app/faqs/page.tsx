import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FaqAccordion from '../../components/FaqAccordion';
import {BUSINESS_INFO, FAQS} from '../../data/businessInfo';

export default function FaqsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="bg-[#1B3B6F] text-white py-12 lg:py-16 border-b border-white/10">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <p className="text-xs font-semibold text-[#E69F00] mb-2">
              Frequently Asked Questions
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance max-w-2xl">
              Quotes, Preparation &amp; Scheduling Answers
            </h1>
            <p className="mt-4 text-base text-[#D4DFEF] max-w-2xl">
              Click any question below to read how {BUSINESS_INFO.legalName}{' '}
              manages residential and commercial painting projects.
            </p>
          </div>
        </section>

        <section className="bg-[#F4F5F7] text-[#141820] py-14 lg:py-20">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <FaqAccordion items={FAQS} />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
