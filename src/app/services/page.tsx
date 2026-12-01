import ServicesPageClient from './ServicesPageClient';

interface ServicesPageProps {
  searchParams: Promise<{tab?: string | string[]}>;
}

export default async function ServicesPage({
  searchParams,
}: ServicesPageProps) {
  const {tab} = await searchParams;
  return <ServicesPageClient initialTab={Array.isArray(tab) ? tab[0] : tab} />;
}
