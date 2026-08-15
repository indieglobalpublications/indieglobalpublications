import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy | Indie Global Publications',
  description: 'Understand the terms and conditions governing refund requests and client cancellations at Indie Global Publications.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/refund-policy',
  },
};

export default function RefundPolicyPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-parchment min-h-screen text-navy pt-40 bg-noise">
        <div className="container mx-auto px-6 max-w-4xl">
          <header className="mb-16">
            <span className="section-tag mb-8">Legal</span>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-semibold mb-8 leading-tight">
              Refund <br />
              <span className="gold-gradient-text italic">Policy</span>
            </h1>
            <p className="text-xl text-slate font-light leading-relaxed">
              Indie Global Publications strives to provide transparent and fair policies for all clients. This Refund Policy outlines the conditions under which refunds may be granted for services purchased through our company. By engaging our services, you agree to the terms outlined below.
            </p>
          </header>

          <div className="prose prose-lg text-slate font-light space-y-12 mb-32 font-sans">
            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Full Refund</h2>
              <p className="leading-relaxed">
                Clients are eligible for a full refund (excluding payment processing or transaction fees) if a written cancellation request is submitted before the commencement of the project.
              </p>
              <p className="leading-relaxed">
                A project is considered &ldquo;commenced&rdquo; once any of the following occurs:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Initial consultation or strategy session has been conducted</li>
                <li>Project planning or research has begun</li>
                <li>Editing, formatting, design, or development work has started</li>
                <li>A project team has been assigned and internal resources have been allocated</li>
              </ul>
              <p className="leading-relaxed">
                Once the project has officially commenced, the order will no longer qualify for a full refund.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Partial Refund</h2>
              <p className="leading-relaxed">
                If a client chooses to cancel after the project has commenced but before completion, a partial refund may be issued for the unused portion of the payment.
              </p>
              <p className="leading-relaxed">
                The following conditions apply:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Refunds will only cover services that have not yet been delivered or initiated.</li>
                <li>Any completed work, drafts, concepts, editing, formatting, design, publishing setup, or marketing services already performed are non-refundable.</li>
                <li>The company retains the right to calculate the value of completed work and deduct those charges from the total amount paid.</li>
              </ul>
              <p className="leading-relaxed">
                All completed materials up to the cancellation date may be provided to the client.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">No Refunds After 90 Days</h2>
              <p className="leading-relaxed">
                No partial or full refund will be issued for any project payment made 90 days or more after the original payment date.
              </p>
              <p className="leading-relaxed">
                This policy applies regardless of project status, inactivity, or client response delays. Clients are encouraged to maintain active communication to avoid project stagnation.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Change of Mind</h2>
              <p className="leading-relaxed">
                Refunds will not be granted for a change of mind once the project has commenced.
              </p>
              <p className="leading-relaxed">
                Publishing services require allocation of professional time, creative effort, and internal resources. Therefore, once work has begun, payments become subject to the partial refund policy described above.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Completed Services</h2>
              <p className="leading-relaxed">
                No refunds will be issued for:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Completed editing or proofreading services</li>
                <li>Finalized book cover designs</li>
                <li>Completed formatting files</li>
                <li>Published or distributed books</li>
                <li>Marketing campaigns that have already launched</li>
                <li>Third-party service fees (including but not limited to printing, ISBN purchases, advertising spend, or platform distribution fees)</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Refund Requests</h2>
              <p className="leading-relaxed">
                If you have concerns regarding a refund, you must submit a formal written request to our support team.
              </p>
              <p className="leading-relaxed">
                All refund requests will:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Be reviewed on a case-by-case basis</li>
                <li>Be evaluated based on project stage and work completed</li>
                <li>Require verification of payment and project details</li>
              </ul>
              <p className="leading-relaxed">
                Indie Global Publications reserves the right to approve or deny refund requests in accordance with this policy.
              </p>
              <p className="leading-relaxed">
                Approved refunds will be processed within 7&ndash;14 business days and returned via the original method of payment, where possible.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Chargebacks and Payment Disputes</h2>
              <p className="leading-relaxed">
                Clients are encouraged to contact us directly to resolve concerns before initiating chargebacks or payment disputes with financial institutions.
              </p>
              <p className="leading-relaxed">
                Unauthorized chargebacks may result in:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Immediate suspension of services</li>
                <li>Termination of the project</li>
                <li>Legal action if applicable</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold text-navy font-serif">Contact Information</h2>
              <p className="leading-relaxed">
                For refund-related inquiries, please contact us at:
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
