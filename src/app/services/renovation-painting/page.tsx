import type {Metadata} from 'next';
import ServiceLandingPage from '../../../components/ServiceLandingPage';
import {createPageMetadata} from '../../../lib/site';

const path = '/services/renovation-painting';
const title = 'Renovation Painting';
const description =
  'Painting for renovation projects, including interior and exterior repainting. Surface repairs, preparation and the work schedule are confirmed in the project quote.';

export const metadata: Metadata = createPageMetadata(
  'Renovation Painting | Jafi Painters Group PTY LTD',
  'Renovation painting for interior and exterior spaces. Discuss repainting, surface preparation and project timing with Jafi Painters Group.',
  path
);

export default function RenovationPaintingPage() {
  return (
    <ServiceLandingPage
      path={path}
      title={title}
      serviceType="Renovation painting"
      description={description}
      introduction="Refresh interior or exterior paintwork as part of your renovation. Request a site visit to discuss surfaces, preparation and timing."
      hero={{
        src: '/images/services/renovation-painting-hero.jpg',
        alt: 'Painters preparing walls and applying fresh paint in a bright residential renovation',
      }}
      details={[
        'Plan repainting work around the renovation scope and site access.',
        'Discuss patching, sanding, priming and other preparation for the agreed surfaces.',
        'Confirm the selected finishes and work sequence in the written quote.',
      ]}
    />
  );
}
