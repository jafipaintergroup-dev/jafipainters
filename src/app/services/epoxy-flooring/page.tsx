import type {Metadata} from 'next';
import ServiceLandingPage from '../../../components/ServiceLandingPage';
import {createPageMetadata} from '../../../lib/site';

const path = '/services/epoxy-flooring';
const title = 'Epoxy Flooring';
const description =
  'Ask about epoxy floor coating for suitable concrete floors. The surface condition, preparation, coating system and finish are assessed before a quote is provided.';

export const metadata: Metadata = createPageMetadata(
  'Epoxy Flooring | Jafi Painters Group PTY LTD',
  'Epoxy flooring for suitable concrete surfaces. Discuss floor preparation, coating options and finish with Jafi Painters Group.',
  path
);

export default function EpoxyFlooringPage() {
  return (
    <ServiceLandingPage
      path={path}
      title={title}
      serviceType="Epoxy floor coating"
      description={description}
      introduction="Considering an epoxy floor coating? Request an on-site assessment to discuss your concrete floor, intended use and finish options."
      hero={{
        src: '/images/services/epoxy-flooring-hero.jpg',
        alt: 'Applicators spreading a smooth grey epoxy coating across a garage concrete floor',
      }}
      details={[
        'Review the existing concrete condition and any visible surface damage.',
        'Discuss preparation requirements and suitable coating choices for the space.',
        'Confirm colour, finish and project scope as part of a written quote.',
      ]}
    />
  );
}
