import {SEOHead} from '../components/SEOHead';
import {COMPANY} from '../data/company';

export function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Yaa Creations"
        description="Read how Yaa Creations handles contact submissions, consultation booking information, cookies, and privacy safeguards."
        path="/privacy-policy"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Privacy Policy', path: '/privacy-policy'},
        ]}
      />
      <article className="bg-white py-16 lg:py-24">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-3 pb-8 border-b border-[#DFE2E9]">
            <p className="font-mono text-[12px] text-[#B85D00]">Legal</p>
            <h1 className="font-display text-[36px] font-bold tracking-[-0.03em] text-[#080131]">Privacy Policy</h1>
            <p className="text-[14px] text-[#52596A]">Last updated: December 2026 · Draft policy for legal review prior to production launch.</p>
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-[21px] font-bold text-[#080131]">1. Information We Collect</h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              When you submit a contact inquiry or book a consultation, we collect the information you explicitly provide—such as your name, business email address, phone number, company name, service interest, preferred date/time, and project description.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-[21px] font-bold text-[#080131]">2. How We Use Information</h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              We use submitted details solely to respond to your inquiry, manage consultation scheduling (including rescheduling and cancellation), prevent duplicate slot bookings, and protect our forms against automated abuse.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-[21px] font-bold text-[#080131]">3. Cookies &amp; Analytics</h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              Essential browser storage remembers your cookie preference selection. Optional analytics scripts (such as Google Analytics, when configured) remain disabled unless you grant consent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-[21px] font-bold text-[#080131]">4. Data Security &amp; Contact</h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              API keys and integration credentials remain strictly server-side and are never exposed to browsers. To request access, correction, or deletion of your inquiry or booking record, email{' '}
              <a href={`mailto:${COMPANY.email.info}`} className="text-[#B85D00] underline underline-offset-4">
                {COMPANY.email.info}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <SEOHead
        title="Terms & Conditions | Yaa Creations"
        description="Terms governing the use of the Yaa Creations website, content, reference blueprints, and consultation scheduling interface."
        path="/terms"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Terms & Conditions', path: '/terms'},
        ]}
      />
      <article className="bg-white py-16 lg:py-24">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-3 pb-8 border-b border-[#DFE2E9]">
            <p className="font-mono text-[12px] text-[#B85D00]">Legal</p>
            <h1 className="font-display text-[36px] font-bold tracking-[-0.03em] text-[#080131]">Terms &amp; Conditions</h1>
            <p className="text-[14px] text-[#52596A]">Last updated: December 2026 · Draft terms for legal review prior to production launch.</p>
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-[21px] font-bold text-[#080131]">1. Informational Website</h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              Content published on this site describes {COMPANY.name}&apos;s software engineering capabilities, flagship products, and illustrative reference blueprints. Formal project scope, deliverables, intellectual property terms, and warranties are governed exclusively by executed client agreements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-[21px] font-bold text-[#080131]">2. Consultation Scheduling</h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              Submitting a consultation request reserves the selected slot inside our scheduling store to prevent double booking. External calendar invites and automated emails are dispatched only when calendar and mail credentials are actively configured in the deployment environment.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-[21px] font-bold text-[#080131]">3. Third-Party Links</h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              Product links referencing external domains (including Yaa Connect and DocMotez) and embedded Google Maps are provided for convenience and remain subject to those respective platforms&apos; terms.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
