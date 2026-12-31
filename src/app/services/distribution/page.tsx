import ServiceDetailLayout from '@/components/ui/ServiceDetailLayout';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Global Book Distribution Services | Indie Global Publications',
  description: 'Reach readers in over 150 countries through our massive retail network including Amazon, Barnes & Noble, and libraries.',
  keywords: ['global book distribution', 'Amazon KDP', 'IngramSpark', 'bookstores', 'Indie Global Publications'],
  alternates: { canonical: 'https://www.indieglobalpublications.com/services/distribution' },
};

export default function DistributionServicePage() {
  return (
    <ServiceDetailLayout
      badge="Service Deep-Dive"
      category="Distribution"
      title="Global"
      highlight="Distribution"
      description="We eliminate the borders of publishing. Reach readers in over 150 countries through our massive retail network."
      imageSrc="/img/global_distribution_illustration.png"
      imageAlt="Global book distribution network illustration"
      features={[
        { title: '40,000+ Retailers', desc: 'Direct access to Amazon, Barnes & Noble, Indigo, and local retailers worldwide.' },
        { title: 'Global Library Hub', desc: 'Your book in libraries from London to New York via OverDrive and Libby.' },
        { title: 'Print on Demand', desc: 'Global fulfillment ensuring readers receive fresh copies in days, not weeks.' },
        { title: 'Rights Management', desc: 'Expert guidance on ISBNs, copyright, and international royalty structures.' },
      ]}
    />
  );
}
