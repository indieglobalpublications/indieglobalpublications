import ServiceDetailLayout from '@/components/ui/ServiceDetailLayout';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Manuscript Critique Services | Structural Book Analysis | Indie Global Publications',
  description: 'A professional high-level evaluation of your manuscript\'s strengths, weaknesses, and market potential.',
  keywords: ['manuscript critique', 'structural book analysis', 'developmental feedback', 'Indie Global Publications'],
  alternates: { canonical: 'https://www.indieglobalpublications.com/services/critique' },
};

export default function CritiqueServicePage() {
  return (
    <ServiceDetailLayout
      badge="Service Deep-Dive"
      category="Editorial"
      title="Manuscript"
      highlight="Critique"
      description="A professional high-level evaluation of your manuscript's strengths, weaknesses, and market potential."
      imageSrc="/img/book_editing_design_illustration.png"
      imageAlt="Manuscript critique and structural analysis illustration"
      features={[
        { title: 'Structural Analysis', desc: 'Evaluating the core architecture of your story, from pacing to plot points.' },
        { title: 'Character Arc Review', desc: 'Ensuring your protagonists and antagonists have depth, growth, and compelling motivations.' },
        { title: 'Market Positioning', desc: 'Analyzing how your work fits within current industry trends and reader expectations.' },
        { title: 'Actionable Roadmap', desc: 'A clear, step-by-step guide on how to proceed with your revisions.' },
      ]}
    />
  );
}
