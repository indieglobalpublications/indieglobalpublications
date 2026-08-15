import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Indie Global Publications',
  description: 'Review the Terms & Conditions governing the use of our website and services at Indie Global Publications.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/terms-and-condition',
  },
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6 max-w-4xl">
          <header className="mb-16">
            <span className="section-tag mb-8">Legal</span>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-semibold mb-8 leading-tight">
              Terms & <br />
              <span className="gold-gradient-text italic">Conditions</span>
            </h1>
            <p className="text-xl text-slate font-light leading-relaxed">
              Welcome to the official website of Indie Global Publications (the "Site"). By accessing and using this Site, you (the "User") agree to comply with and be bound by the following Terms and Conditions (the "Terms"). If you do not agree to these Terms, please refrain from using this Site.
            </p>
          </header>

          <div className="prose prose-lg text-slate font-light space-y-12 mb-32 font-sans">
            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Ownership of Content</h2>
              <p className="leading-relaxed">
                All content, including text, images, graphics, logos, and software, displayed on this Site is the property of Indie Global Publications or used with permission. The content is protected by copyright, trademark, and other intellectual property laws. You are permitted to access and print material from this Site for personal, non-commercial use only. Any unauthorized reproduction, redistribution, or modification of the content is prohibited.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">No Warranty</h2>
              <p className="leading-relaxed">
                This Site is provided "as is" without warranty of any kind, either express or implied. Indie Global Publications does not guarantee that:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The Site is free of errors, viruses, or other harmful components.</li>
                <li>The materials on the Site are accurate, complete, or up-to-date.</li>
                <li>The Site will operate without interruption or be error-free.</li>
              </ul>
              <p className="leading-relaxed">
                You use this Site at your own risk, and we make no representations or warranties regarding its availability or suitability for your use.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Limitation of Liability</h2>
              <p className="leading-relaxed">
                To the fullest extent permitted by applicable law, Indie Global Publications shall not be liable for any loss, damage, or injury (including but not limited to direct, indirect, consequential, or punitive damages) arising from your use of the Site, downloading materials, or your inability to access the Site. This includes any loss or damage caused by errors or viruses present on the Site, whether or not we were advised of the possibility of such damages.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Refund Policy</h2>
              <p className="leading-relaxed">
                At Indie Global Publications, we offer a straightforward refund policy under the following conditions:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Full Refund:</strong> If you cancel your order before the commencement of the project, you will be entitled to a full refund (excluding transaction fees).</li>
                <li><strong>Partial Refund:</strong> If you decide to cancel after the project has commenced but before its completion, you will receive a refund for the unused portion of your payment. However, any completed work will be retained and no refund will be issued for that work.</li>
                <li><strong>No Refunds After 90 Days:</strong> No partial or full refund will be issued for any project payment made 90 days or more after the payment was received.</li>
                <li>No partial or full refund will be issued for any project payment made 90 days or more after the payment was received, unless approved by compliance under special circumstances.</li>
                <li><strong>Change of Mind:</strong> No refund will be granted for a change of mind after the project has commenced.</li>
                <li><strong>Refund Requests:</strong> If you have any concerns regarding a refund, please submit a formal request. Each request will be reviewed, and a decision will be made based on the specifics of the case.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Links to Third-Party Websites</h2>
              <p className="leading-relaxed">
                This Site may contain links to third-party websites. These links are provided for your convenience and do not imply endorsement by Indie Global Publications. We are not responsible for the content or availability of these external sites and do not guarantee the results you may obtain from using them. Accessing third-party websites is at your own risk.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Links to Our Site</h2>
              <p className="leading-relaxed">
                You may link to the home page of our Site under the following conditions:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>You may not replicate the content of our Site or remove any images.</li>
                <li>You may not create a frame around our Site or otherwise manipulate the presentation of the Site.</li>
                <li>Your link must not imply any affiliation or endorsement by Indie Global Publications unless explicitly authorized in writing.</li>
                <li>The website from which you link must comply with all applicable laws and must not contain content that is defamatory, offensive, or violates the intellectual property rights of others.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Other Legal Notices</h2>
              <p className="leading-relaxed">
                Certain areas of this Site may contain additional legal notices relevant to your use of those areas. These notices should be reviewed and understood before using the respective areas of the Site.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Changes to These Terms</h2>
              <p className="leading-relaxed">
                Indie Global Publications reserves the right to modify these Terms at any time. Any changes will be posted on this page, and your continued use of the Site after any such changes constitutes your acceptance of the new Terms.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">No Affiliation with Amazon or Kindle</h2>
              <p className="leading-relaxed">
                Indie Global Publications is an independent entity and is not affiliated with or endorsed by Amazon, Kindle Direct Publishing (KDP), or any other related entities. While we utilize the Indie Global Publications platform for publishing, marketing, and promoting books, we are not a subsidiary or official partner of Amazon or KDP.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Privacy Policy</h2>
              <p className="leading-relaxed">
                Your privacy is important to us. For detailed information on how we collect, use, and protect your personal data, please refer to our Privacy Policy, which is available on this Site.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Contact Us</h2>
              <p className="leading-relaxed">
                If you have any questions or concerns regarding these Terms or any aspect of our services, please contact us at:
              </p>
              <p className="text-lg font-medium text-navy">
                Email: <a href="mailto:info@indieglobalpublications.com" className="text-gold hover:underline">info@indieglobalpublications.com</a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
