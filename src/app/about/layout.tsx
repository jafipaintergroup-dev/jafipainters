import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'About Jafi Painters Group',
  'Learn about Jafi Painters Group, its painting approach, surface preparation standards, and four-stage project workflow.',
  '/about'
);

export default function AboutLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
