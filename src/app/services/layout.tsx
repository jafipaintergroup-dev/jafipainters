import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Interior & Exterior Painting Services',
  'Explore domestic and commercial interior, exterior, residential, and strata painting services, preparation details, and coating recommendations.',
  '/services'
);

export default function ServicesLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
