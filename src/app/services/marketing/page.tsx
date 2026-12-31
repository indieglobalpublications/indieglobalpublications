import ServiceDetailLayout from '@/components/ui/ServiceDetailLayout';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Author Marketing & Branding Services | Indie Global Publications',
  description: 'We help you build an author brand that resonates. Visual identity, launch strategy, and social media promotion tools.',
  keywords: ['author marketing', 'book promotion', 'book launch strategy', 'author branding', 'Indie Global Publications'],
  alternates: { canonical: 'https://www.indieglobalpublications.com/services/marketing' },
};

export default function MarketingServicePage() {
  return (
    <ServiceDetailLayout
      badge="Service Deep-Dive"
      category="Marketing"
      title="Author"
      highlight="Marketing"
      description="We help you build an author brand that resonates. From visual identity to launch strategy, we prepare you for the spotlight."
      imageSrc="/img/author_reviews_illustration.png"
      imageAlt="Author marketing and book launch illustration"
      features={[
        { title: 'Brand Identity', desc: 'Crafting a unique visual and verbal voice that sets you apart as a professional author.' },
        { title: 'Social Media Kit', desc: 'Bespoke graphics and templates for Instagram, Twitter, and TikTok to fuel your promotion.' },
        { title: 'Launch Strategy', desc: 'A data-driven roadmap to ensure your book makes the biggest impact possible upon release.' },
        { title: 'Web Presence', desc: 'Designing minimalist, high-conversion author websites that act as your digital home.' },
      ]}
    />
  );
}
