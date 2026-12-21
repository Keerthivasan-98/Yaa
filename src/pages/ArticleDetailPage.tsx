import {ArrowLeft, ArrowRight} from 'lucide-react';
import {ArchitectureDiagram} from '../components/ArchitectureDiagram';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {getInsightBySlug, INSIGHTS} from '../data/insights';

export function ArticleDetailPage({slug}: {slug: string}) {
  const article = getInsightBySlug(slug);

  if (!article) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24 space-y-6">
        <h1 className="font-display text-3xl font-bold text-[#080131]">Article not found</h1>
        <Link to="/insights" className="inline-flex items-center gap-2 text-[#B85D00] font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Insights</span>
        </Link>
      </div>
    );
  }

  const related = INSIGHTS.filter((a) => a.slug !== article.slug).slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription,
    author: {
      '@type': 'Organization',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Yaa Creations',
    },
    datePublished: article.publishedDate,
  };

  return (
    <>
      <SEOHead
        title={article.seoTitle}
        description={article.seoDescription}
        path={`/insights/${article.slug}`}
        type="article"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Insights', path: '/insights'},
          {name: article.title, path: `/insights/${article.slug}`},
        ]}
        jsonLd={articleSchema}
      />

      <article className="bg-white">
        <header className="border-b border-[#DFE2E9] py-16 lg:py-24">
          <div className="max-w-[820px] mx-auto px-5 sm:px-8 space-y-6">
            <nav aria-label="Breadcrumb" className="text-[12.5px] font-mono text-[#52596A] flex flex-wrap items-center gap-2">
              <Link to="/" className="hover:text-[#080131]">Home</Link>
              <span>/</span>
              <Link to="/insights" className="hover:text-[#080131]">Insights</Link>
              <span>/</span>
              <span className="text-[#B85D00]">{article.category}</span>
            </nav>

            <p className="font-mono text-[12px] text-[#52596A] tabular-nums">
              {article.category} · {article.publishedDate} · {article.readingTime}
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.03em] leading-[1.1] text-[#080131]">
              {article.title}
            </h1>
            <p className="text-[17px] leading-relaxed text-[#4A5162]">{article.excerpt}</p>
            <div className="pt-2 text-[13.5px] text-[#52596A]">
              <strong className="text-[#080131] font-semibold">{article.author}</strong> · {article.authorRole}
            </div>
          </div>
        </header>

        <div className="max-w-[820px] mx-auto px-5 sm:px-8 py-12 space-y-12">
          <ArchitectureDiagram variant={article.diagramVariant} className="aspect-[16/9]" />

          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#080131]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-[16px] leading-[1.78] text-[#353B48]">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 pt-2 pl-5 list-disc marker:text-[#FF8E01] text-[15.5px] leading-[1.7] text-[#353B48]">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="border border-[#DFE2E9] bg-[#F6F7F9] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-[20px] font-bold text-[#080131]">Exploring a similar initiative?</h2>
              <p className="text-[14px] text-[#52596A]">Discuss architecture and priorities directly with our team.</p>
            </div>
            <Link
              to="/consultation"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13.5px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] transition-colors whitespace-nowrap"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      <section className="bg-[#F6F7F9] border-t border-[#DFE2E9] py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
          <h2 className="font-display text-[22px] font-bold text-[#080131]">Continue Reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {related.map((item) => (
              <article key={item.slug} className="bg-white border border-[#DFE2E9] p-7 space-y-3">
                <p className="font-mono text-[11.5px] text-[#52596A] tabular-nums">
                  {item.category} · {item.readingTime}
                </p>
                <h3 className="font-display text-[19px] font-semibold text-[#080131]">
                  <Link to={`/insights/${item.slug}`} className="hover:text-[#B85D00] transition-colors">
                    {item.title}
                  </Link>
                </h3>
                <p className="text-[14px] text-[#4A5162]">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
