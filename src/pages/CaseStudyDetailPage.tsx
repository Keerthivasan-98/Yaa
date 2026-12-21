import {ArrowLeft, ArrowRight} from 'lucide-react';
import {ArchitectureDiagram} from '../components/ArchitectureDiagram';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {getCaseStudyBySlug} from '../data/caseStudies';

export function CaseStudyDetailPage({slug}: {slug: string}) {
  const cs = getCaseStudyBySlug(slug);

  if (!cs) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24 space-y-6">
        <h1 className="font-display text-3xl font-bold text-[#080131]">Case study not found</h1>
        <Link to="/case-studies" className="inline-flex items-center gap-2 text-[#B85D00] font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Case Studies</span>
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={`${cs.title} | Yaa Creations Blueprint`}
        description={cs.summary}
        path={`/case-studies/${cs.slug}`}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Case Studies', path: '/case-studies'},
          {name: cs.title, path: `/case-studies/${cs.slug}`},
        ]}
      />

      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="text-[12.5px] font-mono text-[#52596A] flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[#080131]">Home</Link>
            <span>/</span>
            <Link to="/case-studies" className="hover:text-[#080131]">Case Studies</Link>
            <span>/</span>
            <span className="text-[#B85D00]">{cs.industry}</span>
          </nav>

          <p className="font-mono text-[12px] text-[#B85D00] tabular-nums">
            Blueprint {cs.index} · {cs.industry} · Sample Reference Placeholder
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-[-0.03em] leading-[1.1] text-[#080131] max-w-4xl">
            {cs.title}
          </h1>
          <p className="text-[14px] text-[#52596A]">{cs.clientDisplay}</p>

          <div className="mt-8 border border-[#DFE2E9] overflow-hidden">
            {cs.image ? (
              <ImageWithFallback
                src={cs.image}
                alt={cs.title}
                fallbackTitle={cs.title}
                width={1200}
                height={620}
                loading="eager"
                className="w-full max-h-[500px] object-cover"
              />
            ) : (
              <ArchitectureDiagram variant={cs.diagramVariant} className="aspect-[16/7] border-0" />
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F7F9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10 bg-white border border-[#DFE2E9] p-8 sm:p-10">
            <div className="space-y-3">
              <h2 className="font-display text-[22px] font-bold text-[#080131]">1. Business Challenge</h2>
              <p className="text-[15.5px] leading-[1.7] text-[#4A5162]">{cs.challenge}</p>
            </div>
            <div className="space-y-3 pt-8 border-t border-[#ECEEF2]">
              <h2 className="font-display text-[22px] font-bold text-[#080131]">2. Our Approach</h2>
              <p className="text-[15.5px] leading-[1.7] text-[#4A5162]">{cs.approach}</p>
            </div>
            <div className="space-y-3 pt-8 border-t border-[#ECEEF2]">
              <h2 className="font-display text-[22px] font-bold text-[#080131]">3. Solution Architecture</h2>
              <p className="text-[15.5px] leading-[1.7] text-[#4A5162]">{cs.solution}</p>
            </div>
            <div className="space-y-4 pt-8 border-t border-[#ECEEF2]">
              <h2 className="font-display text-[22px] font-bold text-[#080131]">4. Verified Results Status</h2>
              <p className="text-[14.5px] leading-relaxed text-[#52596A] bg-[#F6F7F9] border border-[#DFE2E9] p-4">
                {cs.resultsNote}
              </p>
              <h3 className="font-display text-[16px] font-semibold text-[#080131] pt-2">
                Primary Operational Areas Addressed
              </h3>
              <ul className="space-y-2.5 text-[14.5px] text-[#4A5162]">
                {cs.expectedOutcomeAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6 self-start">
            <div className="bg-white border border-[#DFE2E9] p-7 space-y-4">
              <h2 className="font-display text-[16px] font-bold text-[#080131]">Technology &amp; Tools</h2>
              <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[13px] text-[#080131]">
                {cs.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>

            <div className="bg-[#080131] text-white p-7 space-y-4">
              <h2 className="font-display text-[19px] font-bold">Planning a similar system?</h2>
              <p className="text-[14px] leading-relaxed text-white/75">
                Walk through your requirements with our team and receive a tailored architectural plan.
              </p>
              <Link
                to={`/consultation?service=${encodeURIComponent(`${cs.industry} Software Consultation`)}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[13.5px] font-semibold text-[#080131] bg-[#FF8E01] hover:bg-[#FFB14D] transition-colors"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
