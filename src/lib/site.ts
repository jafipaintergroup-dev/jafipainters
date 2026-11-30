import type {Metadata} from 'next';

export const SITE_NAME = 'Jafi Painters Group PTY LTD';
export const SITE_DESCRIPTION =
  'Interior and exterior painting, commercial painting, epoxy flooring, epoxy flake floors, and renovation painting. Request a free quote.';
export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    'https://www.jafipainters.com.au'
);
export const SOCIAL_IMAGE_PATH = '/images/hero/interior-painter.jpg';

export function createPageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const url = new URL(path, SITE_URL);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_AU',
      url,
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
      title,
      description,
      images: [SOCIAL_IMAGE_PATH],
    },
  };
}
