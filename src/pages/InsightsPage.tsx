import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {ArchitectureDiagram} from '../components/ArchitectureDiagram';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {INSIGHT_CATEGORIES, INSIGHTS, type InsightCategory} from '../data/insights';

export function InsightsPage() {
  const [category, setCategory] = useState<InsightCategory>('All');
  const filtered = category === 'All' ? INSIGHTS : INSIGHTS.filter((a) => a.category === category);

  return (
    <>
      <SEOHead
        title="Insights & Knowledge Hub | Yaa Creations"
        description="Articles on Artificial Intelligence, Agentic AI, business automation, software development, digital transformation, healthcare tech, and enterprise systems."
        path="/insights"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Insights', path: '/insights'},
        ]}
      />

      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="font-mono text-[12px] text-[#B85D00]">Insights &amp; Knowledge Hub</p>
          <h1 className="font-display text-[clamp(2.1rem,4vw,3.3rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[#080131] max-w-3xl">
            Engineering perspectives on software, AI, and modernization.
          </h1>
          <p className="text-[16px] leading-relaxed text-[#4A5162] max-w-2xl">
            Clear, practical guidance written for founders, CTOs, and operations leaders navigating custom software and intelligent automation decisions.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F7F9] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div role="group" aria-label="Filter articles by topic" className="flex flex-wrap gap-2 pb-10 border-b border-[#DFE2E9]">
            {INSIGHT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-[13px] font-medium border transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#080131] text-white border-[#080131]'
                    : 'bg-white text-[#4A5162] border-[#DFE2E9] hover:border-[#080131]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
            {filtered.map((article) => (
              <article key={article.slug} className="bg-white border border-[#DFE2E9] flex flex-col justify-between">
                <div>
                  <ArchitectureDiagram variant={article.diagramVariant} className="aspect-[16/9] border-0 border-b border-[#ECEEF2]" />
                  <div className="p-6 space-y-3">
                    <p className="font-mono text-[11.5px] text-[#52596A] tabular-nums">
                      {article.category} · {article.readingTime}
                    </p>
                    <h2 className="font-display text-[20px] font-semibold leading-snug text-[#080131]">
                      <Link to={`/insights/${article.slug}`} className="hover:text-[#B85D00] transition-colors">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-[14px] leading-relaxed text-[#4A5162]">{article.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#ECEEF2] flex items-center justify-between text-[12.5px] text-[#52596A]">
                  <span>{article.publishedDate}</span>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#080131] hover:text-[#B85D00]"
                  >
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
