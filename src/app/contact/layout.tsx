import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Contact & Request a Free Painting Quote',
  'Contact Jafi Painters Group by phone, WhatsApp, or email, and prepare a free painting quote request for your property.',
  '/contact'
);

export default function ContactLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
