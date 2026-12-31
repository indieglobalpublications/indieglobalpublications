import ServiceDetailLayout from '@/components/ui/ServiceDetailLayout';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ISBN & Metadata Registration Services | Indie Global Publications',
  description: 'The technical backbone of your book. We handle the registrations, barcodes, and metadata data optimization for global discoverability.',
  keywords: ['ISBN registration', 'book metadata', 'BISAC codes', 'copyright registration', 'Indie Global Publications'],
  alternates: { canonical: 'https://www.indieglobalpublications.com/services/metadata' },
};

export default function MetadataServicePage() {
  return (
    <ServiceDetailLayout
      badge="Service Deep-Dive"
      category="Publishing"
      title="ISBN &"
      highlight="Metadata"
      description="The technical backbone of your book. We handle the registrations and data optimization needed for global discoverability."
      imageSrc="/img/igp_distribution.png"
      imageAlt="ISBN, metadata, and publishing registration overview"
      features={[
        { title: 'ISBN Registration', desc: 'Secure unique identifiers for every format of your book (Print, Ebook, Audio).' },
        { title: 'Barcode Generation', desc: 'High-resolution barcodes compliant with global retail standards.' },
        { title: 'BISAC Optimization', desc: 'Strategic categorization to ensure your book appears in the right store sections.' },
        { title: 'Copyright Guidance', desc: 'Assistance in navigating the legal requirements to protect your intellectual property.' },
      ]}
    />
  );
}
