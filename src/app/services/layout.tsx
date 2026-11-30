import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Painting, Epoxy Flooring & Renovation Services',
  'Explore residential and commercial painting, epoxy and epoxy flake flooring, and renovation painting services. Request a free on-site quote.',
  '/services'
);

export default function ServicesLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
