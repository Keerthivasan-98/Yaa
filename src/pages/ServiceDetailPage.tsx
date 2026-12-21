import {useState} from 'react';
import {ArrowLeft, ArrowRight, ChevronDown, ChevronUp} from 'lucide-react';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {CASE_STUDIES} from '../data/caseStudies';
import {getServiceBySlug, SERVICES} from '../data/services';

export function ServiceDetailPage({slug}: {slug: string}) {
  const service = getServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number>(0);

  if (!service) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24 space-y-6">
        <h1 className="font-display text-3xl font-bold text-[#080131]">Service not found</h1>
        <Link to="/services" className="inline-flex items-center gap-2 text-[#B85D00] font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all services</span>
        </Link>
      </div>
    );
  }

  const relatedCases = CASE_STUDIES.filter((c) => service.relatedCaseStudySlugs.includes(c.slug));

  const serviceSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      description: service.seoDescription,
      provider: {
        '@type': 'Organization',
        name: 'Yaa Creations',
      },
      areaServed: ['IN', 'SG', 'CA'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      <SEOHead
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/services/${service.slug}`}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Services', path: '/services'},
          {name: service.title, path: `/services/${service.slug}`},
        ]}
        jsonLd={serviceSchema}
      />

      {/* Service Hero */}
      <section className="bg-[#080131] text-white bg-swiss-grid-dark py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="text-[12.5px] font-mono text-white/60 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white">Services</Link>
            <span>/</span>
            <span className="text-[#FFB14D]">{service.title}</span>
          </nav>

          <p className="font-mono text-[12px] text-[#FFB14D] tabular-nums">Service {service.index} of 09</p>
          <h1 className="font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold tracking-[-0.035em] leading-[1.07] max-w-4xl">
            {service.heroHeadline}
          </h1>
          <p className="text-[16.5px] leading-relaxed text-white/75 max-w-2xl">{service.heroIntro}</p>
          <div className="pt-3 flex flex-wrap gap-4">
            <Link
              to={`/consultation?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-[#080131] bg-[#FF8E01] hover:bg-[#FFB14D] transition-colors"
            >
              <span>Book a {service.shortTitle} Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-white border border-white/25 hover:border-white transition-colors"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[24px] font-bold text-[#080131]">Overview</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-[16px] leading-[1.72] text-[#4A5162] max-w-3xl">{service.overview}</p>
          </div>
        </div>
      </section>

      {/* Challenges vs Solutions */}
      <section className="bg-[#F6F7F9] border-b border-[#DFE2E9] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE2E9] p-8 space-y-5">
            <p className="font-mono text-[12px] text-[#52596A]">Business Challenges</p>
            <h2 className="font-display text-[22px] font-bold text-[#080131]">Where teams typically hit friction.</h2>
            <ul className="space-y-3.5 text-[14.5px] leading-relaxed text-[#4A5162]">
              {service.challenges.map((c) => (
                <li key={c} className="pb-3 border-b border-[#ECEEF2] last:border-b-0 last:pb-0">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-[#DFE2E9] p-8 space-y-5">
            <p className="font-mono text-[12px] text-[#B85D00]">Our Solutions</p>
            <h2 className="font-display text-[22px] font-bold text-[#080131]">How Yaa Creations addresses them.</h2>
            <ul className="space-y-3.5 text-[14.5px] leading-relaxed text-[#4A5162]">
              {service.solutions.map((s) => (
                <li key={s} className="pb-3 border-b border-[#ECEEF2] last:border-b-0 last:pb-0">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Capabilities & Tech Stack */}
      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-[26px] font-bold text-[#080131]">Key Capabilities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#DFE2E9] border border-[#DFE2E9]">
              {service.capabilities.map((cap, idx) => (
                <div key={cap} className="bg-white p-5 space-y-1">
                  <span className="font-mono text-[11px] text-[#B85D00] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="font-display text-[15px] font-semibold text-[#080131]">{cap}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-[26px] font-bold text-[#080131]">Technology Stack</h2>
            <div className="bg-[#F6F7F9] border border-[#DFE2E9] p-6 space-y-4">
              <p className="text-[14px] leading-relaxed text-[#52596A]">
                We select the right mix of technologies to align with your existing infrastructure, team expertise, and performance requirements:
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2.5 font-mono text-[13.5px] text-[#080131]">
                {service.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#F6F7F9] border-b border-[#DFE2E9] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-[26px] font-bold text-[#080131] mb-10">Development Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DFE2E9] border border-[#DFE2E9]">
            {service.process.map((phase) => (
              <div key={phase.step} className="bg-white p-7 space-y-3">
                <p className="font-mono text-[12px] text-[#B85D00] tabular-nums">Phase {phase.step}</p>
                <h3 className="font-display text-[18px] font-semibold text-[#080131]">{phase.title}</h3>
                <p className="text-[14px] leading-relaxed text-[#4A5162]">{phase.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Blueprints */}
      {relatedCases.length > 0 && (
        <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <h2 className="font-display text-[26px] font-bold text-[#080131] mb-8">Related Reference Blueprints</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedCases.map((cs) => (
                <article key={cs.slug} className="border border-[#DFE2E9] p-7 space-y-3">
                  <p className="font-mono text-[11.5px] text-[#52596A]">
                    {cs.industry} · Sample Reference Blueprint
                  </p>
                  <h3 className="font-display text-[20px] font-semibold text-[#080131]">{cs.title}</h3>
                  <p className="text-[14px] leading-relaxed text-[#4A5162]">{cs.summary}</p>
                  <Link
                    to={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#B85D00] hover:text-[#080131] pt-2"
                  >
                    <span>View blueprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="bg-[#F6F7F9] border-b border-[#DFE2E9] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[26px] font-bold text-[#080131]">Frequently Asked Questions</h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-[#DFE2E9] border-t border-b border-[#DFE2E9] bg-white">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="px-6 py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-display text-[16px] font-semibold text-[#080131]">{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 shrink-0 text-[#B85D00]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 text-[#52596A]" />
                    )}
                  </button>
                  {isOpen && <p className="mt-3 text-[14.5px] leading-relaxed text-[#4A5162]">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore Other Services & CTA */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-[#DFE2E9]">
          <div className="space-y-2">
            <h2 className="font-display text-[28px] font-bold text-[#080131]">
              Ready to discuss {service.shortTitle}?
            </h2>
            <p className="text-[15px] text-[#52596A]">Schedule a consultation directly with our engineering team.</p>
          </div>
          <Link
            to={`/consultation?service=${encodeURIComponent(service.title)}`}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] transition-colors whitespace-nowrap"
          >
            <span>Schedule a Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px]">
          {SERVICES.filter((s) => s.slug !== service.slug).map((other) => (
            <Link key={other.slug} to={`/services/${other.slug}`} className="text-[#52596A] hover:text-[#B85D00]">
              {other.title}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
