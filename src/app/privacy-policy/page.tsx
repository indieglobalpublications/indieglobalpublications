import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Indie Global Publications',
  description: 'Learn how Indie Global Publications collects, uses, and safeguards your personal information and project details.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6 max-w-4xl">
          <header className="mb-16">
            <span className="section-tag mb-8">Legal</span>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-semibold mb-8 leading-tight">
              Privacy <br />
              <span className="gold-gradient-text italic">Policy</span>
            </h1>
            <p className="text-xl text-slate font-light leading-relaxed">
              This website is hosted by Indie Global Publications, a company dedicated to safeguarding the privacy of its clients. The following statement provides a summary of how Indie Global Publications collects and utilizes information from clients and visitors to this website.
            </p>
          </header>

          <div className="prose prose-lg text-slate font-light space-y-12 mb-32 font-sans">
            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Data Policy at Indie Global Publications</h2>
              <p className="leading-relaxed">
                Our data policy outlines the types of information collected by Indie Global Publications and how this information is utilized to enhance the user experience and provide quality services to our clients.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Information We Collect</h2>
              <p className="leading-relaxed">
                At Indie Global Publications, we collect only the essential information required for project development and service implementation. This may include the client's name, email address, project requirement details, IP address, general location, and contact number.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Use of Collected Information</h2>
              <p className="leading-relaxed">
                The information we collect is strictly used for communication, interaction, and improving the overall experience for our clients based on their specific project requirements.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Sharing of Collected Information</h2>
              <p className="leading-relaxed">
                The information is shared among employees solely for the purpose of project development. However, we utilize the collected information as a reference only after receiving written or virtual confirmation and approval from the respective client.
              </p>
              <p className="leading-relaxed">
                We never share or sell our clients' information collected for project development purposes.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">SMS/MMS Messaging Policy</h2>
              <p className="leading-relaxed">
                In compliance with the Telephone Consumer Protection Act (TCPA) and other applicable regulations, clients who provide their contact numbers may receive SMS or MMS messages from Indie Global Publications regarding project updates, service notifications, promotional offers, or other relevant information. Clients may opt out of marketing messages at any time by contacting us directly.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Management and Deletion of Collected Information</h2>
              <p className="leading-relaxed">
                Our data team manages the collected information using our in-house secure CRM system. Clients have the discretion to change, modify, or delete their data with the assistance of our help desk.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Responses to Legal Requests and Prevention of Harm</h2>
              <p className="leading-relaxed">
                Collected information may also be used for account verification, fraud prevention, and protection against malicious activities to ensure the integrity and security of our services. In compliance with lawful requests from government authorities or law enforcement agencies, we may disclose information as required by applicable laws.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Use, Operation, and Transfer of Collected Data</h2>
              <p className="leading-relaxed">
                The use, operation, and transfer of collected data are strictly limited to internal company operations related to project development and service fulfillment. Client data is not transferred or shared outside the company except where legally required.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Notification of Policy Updates or Changes</h2>
              <p className="leading-relaxed">
                In the event of significant updates or modifications to this Privacy Policy, we will notify clients via email or through notifications posted on our website.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Terms and Conditions</h2>
              <p className="leading-relaxed">
                For further details regarding disclaimers, limitations of liability, and terms governing the use of our website, please refer to our Terms and Conditions section.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Contact Us</h2>
              <p className="leading-relaxed">
                If you have any inquiries regarding this Privacy Policy, please contact us at:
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
