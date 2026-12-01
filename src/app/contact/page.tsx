import ContactPageClient from './ContactPageClient';

interface ContactPageProps {
  searchParams: Promise<{
    scope?: string | string[];
    sector?: string | string[];
    note?: string | string[];
  }>;
}

function firstValue(value?: string | string[]): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ContactPage({
  searchParams,
}: ContactPageProps) {
  const query = await searchParams;

  return (
    <ContactPageClient
      initialScope={firstValue(query.scope)}
      initialSector={firstValue(query.sector)}
      initialNote={firstValue(query.note)}
    />
  );
}
