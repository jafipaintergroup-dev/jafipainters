import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Illustrative Painting Before & After Examples',
  'Compare six illustrative interior and exterior painting examples. Locations, timelines, specifications, and AI-generated images are samples, not verified client work.',
  '/projects'
);

export default function ProjectsLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
