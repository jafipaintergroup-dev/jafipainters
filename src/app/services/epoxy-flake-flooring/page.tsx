import type {Metadata} from 'next';
import ServiceLandingPage from '../../../components/ServiceLandingPage';
import {createPageMetadata} from '../../../lib/site';

const path = '/services/epoxy-flake-flooring';
const title = 'Epoxy Flake Flooring';
const description =
  'Explore epoxy flake flooring options for suitable concrete floors. Flake colour, texture, preparation and coating details are discussed after assessing the site.';

export const metadata: Metadata = createPageMetadata(
  'Epoxy Flake Flooring | Jafi Painters Group PTY LTD',
  'Epoxy flake flooring options for suitable concrete surfaces. Discuss colours, preparation and coating details with Jafi Painters Group.',
  path
);

export default function EpoxyFlakeFlooringPage() {
  return (
    <ServiceLandingPage
      path={path}
      title={title}
      serviceType="Epoxy flake flooring"
      description={description}
      introduction="Compare flake colour and finish options for your floor. We can assess the concrete and discuss a suitable system before preparing a quote."
      hero={{
        src: '/images/services/epoxy-flake-flooring-hero.jpg',
        alt: 'Installers broadcasting decorative flakes into a fresh epoxy floor coating in a garage',
      }}
      details={[
        'Discuss flake blends and appearance options for the space.',
        'Assess the slab and confirm preparation and coating requirements.',
        'Review the proposed finish and scope before work is scheduled.',
      ]}
    />
  );
}
