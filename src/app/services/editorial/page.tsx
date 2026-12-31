import ServiceDetailLayout from '@/components/ui/ServiceDetailLayout';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Editing & Proofreading Services | Indie Global Publications',
  description: 'Elevate your writing style with our expert editorial tiers: critique, line editing, copyediting, and proofreading.',
  keywords: ['book editing', 'proofreading', 'line editing', 'copyediting', 'Indie Global Publications'],
  alternates: { canonical: 'https://www.indieglobalpublications.com/services/editorial' },
};

export default function EditorialServicePage() {
  return (
    <ServiceDetailLayout
      badge="Service Deep-Dive"
      category="Editorial"
      title="Editing &"
      highlight="Proofreading"
      description="We provide a critical, empathetic eye to your manuscript, ensuring every word serves your vision and meets the highest industry standards."
      imageSrc="/img/book_editing_design_illustration.png"
      imageAlt="Professional book editing and proofreading illustration"
      features={[
        { title: 'Line Editing', desc: 'Detailed focus on the creative use of language, ensuring clarity and impact at every line.' },
        { title: 'Copyediting', desc: 'Technical refinement including grammar, punctuation, and consistency throughout the work.' },
        { title: 'Proofreading', desc: 'The final polish. Eliminating errors and ensuring absolute perfection before publication.' },
        { title: 'Developmental Editing', desc: 'A deep dive into your story’s soul, focusing on big-picture elements like theme and arc.' },
      ]}
    />
  );
}
