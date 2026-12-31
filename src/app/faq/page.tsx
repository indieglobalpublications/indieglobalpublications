import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiloNav from '@/components/layout/SiloNav';
import ServiceFAQ from '@/components/ui/ServiceFAQ';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Indie Global Publications',
  description: 'Find answers to common questions about editorial, design, distribution, and marketing for independent authors.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/faq',
  },
};

const allFaqs = [
  {
    question: 'How do I get started?',
    answer: 'Simply choose a service and click "Get Started" to submit your specifications, or contact us for a custom quote and manuscript consultation.',
  },
  {
    question: 'What are your average turnaround times?',
    answer: 'Turnaround times vary by service. Most editorial services take 10-21 days, while cover design typically takes 7-14 days depending on complexity.',
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes, for larger projects and full-service publishing packages, we offer flexible payment plans to spread the cost over the duration of the project.',
  },
  {
    question: 'Can I keep my existing ISBN?',
    answer: 'Absolutely. While we can provide ISBNs as part of our distribution service, you are welcome to use your own and remain the publisher of record.',
  },
  {
    question: 'What formats do you distribute to?',
    answer: 'We distribute to all major print-on-demand platforms (IngramSpark, KDP) and all global digital retailers (Amazon, Apple, Kobo, etc.), plus library wholesalers.',
  },
];

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SiloNav items={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <h1 className="type-h1 font-bold mb-4">
                  Knowledge <span className="emerald-gradient-text">Base</span>
                </h1>
                <p className="type-body text-silver max-w-2xl">
                  Everything you need to know about publishing with Indie Global Publications.
                </p>
              </div>
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-sm">
                  <Image
                    src="/img/igp_layout.png"
                    alt="Publishing Knowledge Base & Formatting Guide"
                    width={300}
                    height={200}
                    className="w-full max-w-[240px] h-40 object-contain rounded-xl"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <ServiceFAQ items={allFaqs} />
      </main>
      <Footer />
    </>
  );
}
