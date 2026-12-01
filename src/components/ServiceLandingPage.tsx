import Link from 'next/link';
import Image from 'next/image';
import Navbar from './Navbar';
import Footer from './Footer';
import {SITE_NAME, SITE_URL} from '../lib/site';

export interface ServiceLandingPageProps {
  path: string;
  title: string;
  description: string;
  introduction: string;
  details: string[];
  serviceType: string;
  hero?: {
    src: string;
    alt: string;
  };
}

export default function ServiceLandingPage({
  path,
  title,
  description,
  introduction,
  details,
  serviceType,
  hero,
}: ServiceLandingPageProps) {
  const serviceUrl = new URL(path, SITE_URL).href;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    serviceType,
    description,
    url: serviceUrl,
    provider: {
      '@type': 'Organization',
      '@id': `${SITE_URL.href}#organization`,
      name: SITE_NAME,
      url: SITE_URL.href,
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <main className="flex-1">
        <section
          className={`bg-[#1B3B6F] text-white py-12 lg:py-16 border-b border-white/10 ${
            hero
              ? 'relative isolate flex min-h-[360px] items-center overflow-hidden lg:min-h-[420px]'
              : ''
          }`}
        >
          {hero && (
            <>
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                sizes="100vw"
                preload
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#141820]/90 via-[#141820]/75 to-[#141820]/60"
              />
            </>
          )}
          <div
            className={`max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 w-full ${
              hero ? 'relative z-10' : ''
            }`}
          >
            <nav aria-label="Breadcrumb" className="text-sm text-[#D4DFEF] mb-5">
              <Link href="/" className="hover:text-white hover:underline">
                Home
              </Link>
              <span aria-hidden="true"> / </span>
              <Link href="/services" className="hover:text-white hover:underline">
                Services
              </Link>
            </nav>
            <p className="text-xs font-semibold text-[#E69F00] mb-2">
              Jafi Painters Group · Free on-site quote
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance max-w-3xl">
              {title}
            </h1>
            <p className="mt-4 text-base text-[#D4DFEF] max-w-2xl leading-relaxed">
              {introduction}
            </p>
            <Link
              href={`/contact?note=${encodeURIComponent(
                `Service requested: ${serviceType}`
              )}`}
              className="mt-7 inline-flex items-center px-5 py-3 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors"
            >
              Request a Free Quote
            </Link>
          </div>
        </section>

        <section className="bg-[#F4F5F7] text-[#141820] py-12 lg:py-16">
          <div className="max-w-[920px] mx-auto px-3 sm:px-4 lg:px-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              Discuss the right approach for your property
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#141820]/80">
              {description}
            </p>
            <ul className="mt-6 divide-y divide-[#141820]/10 border-y border-[#141820]/10">
              {details.map((detail) => (
                <li key={detail} className="py-4 text-sm sm:text-base leading-relaxed">
                  {detail}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-[#141820]/75">
              The recommended scope, preparation and coating system depend on
              the site inspection and the agreed quote.
            </p>
            <Link
              href="/services"
              className="mt-6 inline-flex text-sm font-semibold text-[#1B3B6F] underline underline-offset-4 hover:text-[#141820]"
            >
              View all painting and flooring services
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
