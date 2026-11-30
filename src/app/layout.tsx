import type {Metadata} from 'next';
import {DM_Sans, JetBrains_Mono, Outfit} from 'next/font/google';
import './globals.css';
import {BUSINESS_INFO} from '../data/businessInfo';
import {SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_IMAGE_PATH} from '../lib/site';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: 'Residential & Commercial Painting | Jafi Painters Group',
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Residential & Commercial Painting | Jafi Painters Group',
    description: SITE_DESCRIPTION,
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_AU',
    url: SITE_URL,
    images: [
      {
        url: SOCIAL_IMAGE_PATH,
        width: 1376,
        height: 768,
        alt: 'Interior painting work by Jafi Painters Group',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Residential & Commercial Painting | Jafi Painters Group',
    description: SITE_DESCRIPTION,
    images: [SOCIAL_IMAGE_PATH],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-[#E69F00] selection:text-[#141820]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${SITE_URL.href}#organization`,
                  name: BUSINESS_INFO.legalName,
                  url: SITE_URL.href,
                  email: BUSINESS_INFO.email,
                  telephone: BUSINESS_INFO.phones[0].display,
                },
                {
                  '@type': 'WebSite',
                  '@id': `${SITE_URL.href}#website`,
                  name: SITE_NAME,
                  url: SITE_URL.href,
                  description: SITE_DESCRIPTION,
                  publisher: {'@id': `${SITE_URL.href}#organization`},
                  inLanguage: 'en-AU',
                },
              ],
            }).replace(/</g, '\\u003c'),
          }}
        />
        {children}
      </body>
    </html>
  );
}
