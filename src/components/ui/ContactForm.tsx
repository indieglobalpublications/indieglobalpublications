'use client';

export default function ContactForm() {
  return (
    <div className="relative">
      <div className="glass-card p-12 md:p-20 border-none relative z-10">
        <div className="mb-12">
          <h3 className="text-3xl font-semibold text-navy mb-4">Start Your Project</h3>
          <p className="text-slate font-light">Tell us about your manuscript and we'll help you choose the right path.</p>
        </div>
        <form className="space-y-10">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="text-[10px] font-bold tracking-widest uppercase text-slate">Full Name</label>
              <input type="text" placeholder="John Doe" className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors placeholder:text-navy/10" />
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-bold tracking-widest uppercase text-slate">Email Address</label>
              <input type="email" placeholder="john@example.com" className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors placeholder:text-navy/10" />
            </div>
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-bold tracking-widest uppercase text-slate">Service of Interest</label>
            <select className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors text-navy/60">
              <option>Manuscript Critique</option>
              <option>Full Editorial Package</option>
              <option>Cover & Interior Design</option>
              <option>Global Distribution</option>
              <option>Marketing Suite</option>
            </select>
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-bold tracking-widest uppercase text-slate">Your Vision</label>
            <textarea rows={4} placeholder="Tell us about your book..." className="w-full bg-transparent border-b border-navy/10 py-4 text-xl outline-none focus:border-gold transition-colors placeholder:text-navy/10 resize-none" />
          </div>
          <button type="submit" className="btn-primary w-full py-6 text-lg">Send Inquiry</button>
        </form>
      </div>
      <div className="absolute top-1/2 left-1/2 w-[120%] h-[120%] bg-gold/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 -z-10" />
    </div>
  );
}
