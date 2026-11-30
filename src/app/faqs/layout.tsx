import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Painting Quotes, Preparation & Scheduling FAQs',
  'Answers about painting quotes, preparation, coating systems, occupied homes, and commercial painting schedules.',
  '/faqs'
);

export default function FaqsLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
