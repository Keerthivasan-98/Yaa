import {ArrowRight} from 'lucide-react';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {INDUSTRIES} from '../data/company';

export function IndustriesPage() {
  return (
    <>
      <SEOHead
        title="Industries We Serve | Yaa Creations"
        description="Explore Yaa Creations technology solutions across Healthcare, Finance, Banking, Retail, Manufacturing, and Enterprise Businesses."
        path="/industries"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Industries', path: '/industries'},
        ]}
      />

      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="font-mono text-[12px] text-[#B85D00]">Sector Expertise</p>
          <h1 className="font-display text-[clamp(2.1rem,4vw,3.3rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[#080131] max-w-3xl">
            Software designed for real operational realities across industries.
          </h1>
          <p className="text-[16px] leading-relaxed text-[#4A5162] max-w-2xl">
            Each industry carries its own compliance rules, shift structures, and user habits. We map those constraints directly into architecture before writing production code.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F7F9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
          {INDUSTRIES.map((industry, idx) => (
            <article key={industry.id} className="bg-white border border-[#DFE2E9] p-8 sm:p-10 space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#ECEEF2]">
                <div className="space-y-2 max-w-2xl">
                  <p className="font-mono text-[12px] text-[#B85D00] tabular-nums">
                    {String(idx + 1).padStart(2, '0')} · Sector
                  </p>
                  <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] text-[#080131]">
                    {industry.name}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#4A5162]">{industry.summary}</p>
                </div>
                <Link
                  to={`/consultation?service=${encodeURIComponent(`${industry.name} Technology Consultation`)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Discuss a project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h3 className="font-display text-[14px] font-semibold text-[#080131] mb-3">Challenges</h3>
                  <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-[#4A5162]">
                    {industry.challenges.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display text-[14px] font-semibold text-[#080131] mb-3">Solutions</h3>
                  <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-[#4A5162]">
                    {industry.solutions.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display text-[14px] font-semibold text-[#080131] mb-3">Target Outcomes</h3>
                  <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-[#4A5162]">
                    {industry.outcomes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
