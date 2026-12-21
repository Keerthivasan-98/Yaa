import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {ArchitectureDiagram} from '../components/ArchitectureDiagram';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {CASE_STUDIES, CASE_STUDY_FILTERS, type CaseStudyFilter} from '../data/caseStudies';

export function CaseStudiesPage() {
  const [filter, setFilter] = useState<CaseStudyFilter>('All');
  const items = filter === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((cs) => cs.categories.includes(filter));

  return (
    <>
      <SEOHead
        title="Case Studies & Reference Blueprints | Yaa Creations"
        description="Browse Yaa Creations architectural blueprints spanning Healthcare, Finance, Retail, Enterprise, AI Solutions, Web Applications, and Mobile Applications."
        path="/case-studies"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Case Studies', path: '/case-studies'},
        ]}
      />

      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="font-mono text-[12px] text-[#B85D00]">Project Portfolio</p>
          <h1 className="font-display text-[clamp(2.1rem,4vw,3.3rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[#080131] max-w-3xl">
            Reference blueprints built for real operational challenges.
          </h1>
          <p className="text-[15.5px] leading-relaxed text-[#4A5162] max-w-2xl">
            Each entry below is clearly marked as a sample reference blueprint demonstrating architecture, approach, and technology stack. Client names, screenshots, and verified metrics are published only after formal client approval.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F7F9] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2 pb-10 border-b border-[#DFE2E9]">
            {CASE_STUDY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={filter === cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-[13px] font-medium border transition-colors whitespace-nowrap ${
                  filter === cat
                    ? 'bg-[#080131] text-white border-[#080131]'
                    : 'bg-white text-[#4A5162] border-[#DFE2E9] hover:border-[#080131]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
            {items.map((cs) => (
              <article key={cs.slug} className="bg-white border border-[#DFE2E9] flex flex-col justify-between">
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#ECEEF2]">
                    {cs.image ? (
                      <ImageWithFallback
                        src={cs.image}
                        alt={cs.title}
                        fallbackTitle={cs.title}
                        width={800}
                        height={500}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ArchitectureDiagram variant={cs.diagramVariant} className="w-full h-full border-0" />
                    )}
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="font-mono text-[11.5px] text-[#52596A] tabular-nums">
                      {cs.index} · {cs.industry} · Sample Blueprint
                    </p>
                    <h2 className="font-display text-[20px] font-semibold leading-snug text-[#080131]">
                      <Link to={`/case-studies/${cs.slug}`} className="hover:text-[#B85D00] transition-colors">
                        {cs.title}
                      </Link>
                    </h2>
                    <p className="text-[14px] leading-relaxed text-[#4A5162]">{cs.summary}</p>
                    <p className="font-mono text-[11.5px] text-[#52596A]">{cs.technologies.join(' · ')}</p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#ECEEF2] flex justify-end">
                  <Link
                    to={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#B85D00] hover:text-[#080131]"
                  >
                    <span>Explore blueprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
