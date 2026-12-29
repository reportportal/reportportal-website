import React, { FC } from 'react';
import { PageProps } from 'gatsby';
import { Layout, Seo } from '@app/components/Layout';
import { BREADCRUMBS } from '@app/components/StructuredData';
import { PricingPage } from '@app/containers/PricingPage';
import { PRICING_LAUNCH } from '@app/data/pricing';
import { SEO_DATA } from '@app/utils';

const Pricing: FC<PageProps> = ({ location }) => (
  <Layout className="pricing-page-wrapper">
    <PricingPage hash={location.hash} />
  </Layout>
);

export default Pricing;

// Until launch (`src/data/pricing/launch.json`), the page is not indexed, is left
// out of the sitemap and llms.txt, and publishes no Product/Offer JSON-LD.
export const Head = () => {
  const { title, description } = SEO_DATA.pricing;

  return (
    <Seo
      title={title}
      description={description}
      noIndex={!PRICING_LAUNCH.isPublic}
      breadcrumbs={[BREADCRUMBS.home, BREADCRUMBS.pricing]}
    />
  );
};
