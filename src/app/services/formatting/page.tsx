import ServiceDetailLayout from '@/components/ui/ServiceDetailLayout';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Interior Book Formatting & Typesetting | Indie Global Publications',
  description: 'Precision engineering for your text. We ensure your book looks flawless on every device and in print.',
  keywords: ['book formatting', 'interior typesetting', 'EPUB conversion', 'print layout', 'Indie Global Publications'],
  alternates: { canonical: 'https://www.indieglobalpublications.com/services/formatting' },
};

export default function FormattingServicePage() {
  return (
    <ServiceDetailLayout
      badge="Service Deep-Dive"
      category="Production"
      title="Interior"
      highlight="Formatting"
      description="Precision engineering for your text. We ensure your book looks flawless on every device and in every printed format."
      imageSrc="/img/igp_layout.png"
      imageAlt="Interior book formatting and typesetting layout"
      features={[
        { title: 'Ebook Reflow', desc: 'Dynamic layouts optimized for Kindle, Apple Books, and Kobo devices.' },
        { title: 'Print Typesetting', desc: 'Elegant typography and spacing for high-quality physical editions.' },
        { title: 'Complex Layouts', desc: 'Expert handling of images, charts, and specialized formatting for non-fiction.' },
        { title: 'Accessibility Compliance', desc: 'Ensuring your content is accessible to all readers through clean digital structure.' },
      ]}
    />
  );
}
