import ServiceDetailLayout from '@/components/ui/ServiceDetailLayout';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bespoke Cover Design Services | Indie Global Publications',
  description: 'We create visual narratives that command attention. Custom book cover design tailored to your genre.',
  keywords: ['book cover design', 'custom book covers', 'cover art', 'Indie Global Publications'],
  alternates: { canonical: 'https://www.indieglobalpublications.com/services/design' },
};

export default function DesignServicePage() {
  return (
    <ServiceDetailLayout
      badge="Service Deep-Dive"
      category="Design"
      title="Bespoke"
      highlight="Cover Design"
      description="We create visual narratives that command attention. Our covers don't just protect your book; they sell your story."
      imageSrc="/img/igp_cover.png"
      imageAlt="Bespoke book cover design showcase"
      features={[
        { title: 'Custom Art Direction', desc: 'Unique visual concepts tailored to your genre and author brand.' },
        { title: 'Typography Design', desc: 'Hand-picked typefaces that set the mood and ensure readability across all formats.' },
        { title: '3D Mockups', desc: 'High-quality promotional renders for your website and social media marketing.' },
        { title: 'Full Jacket Design', desc: 'Complete front, back, and spine design for hardcover and paperback editions.' },
      ]}
    />
  );
}
