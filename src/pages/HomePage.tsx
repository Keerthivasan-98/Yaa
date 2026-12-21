import {useState} from 'react';
import {ArrowRight, ArrowUpRight, ChevronDown, ChevronUp} from 'lucide-react';
import {ArchitectureDiagram} from '../components/ArchitectureDiagram';
import {ClientsSection} from '../components/ClientsSection';
import {HeroVisual} from '../components/HeroVisual';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {Reveal} from '../components/Reveal';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {YaaErpShowcase} from '../components/YaaErpShowcase';
import {CASE_STUDIES, CASE_STUDY_FILTERS, type CaseStudyFilter} from '../data/caseStudies';
import {
  ACHIEVEMENTS,
  ASSETS,
  CREDIBILITY_ITEMS,
  INDUSTRIES,
  TECH_GROUPS,
  TESTIMONIAL_SLOTS,
  WHY_CHOOSE_PILLARS,
} from '../data/company';
import {INSIGHTS} from '../data/insights';
import {PRODUCTS} from '../data/products';
import {SERVICES} from '../data/services';

export function HomePage() {
  const [expandedService, setExpandedService] = useState<string>(SERVICES[0].slug);
  const [activeIndustryId, setActiveIndustryId] = useState<string>(INDUSTRIES[0].id);
  const [caseFilter, setCaseFilter] = useState<CaseStudyFilter>('All');
  const [expandedCase, setExpandedCase] = useState<string | null>(null);
  const [techFilter, setTechFilter] = useState<string>('all');

  const activeIndustry = INDUSTRIES.find((i) => i.id === activeIndustryId) ?? INDUSTRIES[0];
  const filteredCases =
    caseFilter === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((cs) => cs.categories.includes(caseFilter));
  const visibleTechGroups = techFilter === 'all' ? TECH_GROUPS : TECH_GROUPS.filter((g) => g.id === techFilter);
  const flagshipProducts = PRODUCTS.filter((p) => p.featuredTier === 'flagship');
  const suiteProducts = PRODUCTS.filter((p) => p.featuredTier === 'suite');

  return (
    <>
      <SEOHead
        title="Yaa Creations – Custom Software, AI & Digital Solutions"
        description="Turning complex business challenges into intelligent digital solutions. Custom software, AI & agentic systems, web and mobile apps built in India for global teams."
        path="/"
      />

      {/* B. Hero Section */}
      <section className="bg-white border-b border-[#DFE2E9]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 px-5 sm:px-8 lg:pr-12 py-16 lg:py-24 flex flex-col justify-between bg-swiss-grid">
            <div className="space-y-6 max-w-2xl">
              <p className="font-mono text-[12px] tracking-[0.04em] text-[#52596A] tabular-nums animate-fade-up">
                Est. 2019 · Rasipuram &amp; Chennai, India · Serving Singapore &amp; Canada
              </p>
              <h1 className="font-display font-bold text-[#080131] tracking-[-0.035em] leading-[1.06] text-[clamp(2.25rem,4.4vw,3.85rem)] animate-fade-up animate-delay-1">
                Turning Complex Challenges Into Intelligent Digital Solutions.
              </h1>
              <p className="text-[16px] sm:text-[17px] leading-[1.68] text-[#4A5162] max-w-xl animate-fade-up animate-delay-2">
                From custom software to AI-powered innovation, we help businesses build, automate and scale with technology designed around their goals.
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-4 animate-fade-up animate-delay-3">
                <Link
                  to="/consultation"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-[#080131] bg-[#FF8E01] hover:bg-[#FFB14D] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-[#080131] border border-[#080131] bg-white hover:bg-[#F6F7F9] transition-colors duration-150 whitespace-nowrap"
                >
                  Explore Our Expertise
                </a>
              </div>
            </div>

            <div className="mt-14 pt-6 border-t border-[#DFE2E9] max-w-xl animate-fade-in animate-delay-3">
              <p className="text-[13.5px] leading-relaxed text-[#52596A]">
                We don&apos;t just develop software. We engineer intelligent solutions that move businesses forward.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l border-t lg:border-t-0 border-[#DFE2E9] animate-fade-in animate-delay-2">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* C. Trust & Credibility Row */}
      <section aria-label="Company overview indicators" className="bg-[#F6F7F9] border-b border-[#DFE2E9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DFE2E9]">
          {CREDIBILITY_ITEMS.map((item) => (
            <div key={item.index} className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <p className="font-mono text-[11px] text-[#B85D00] tabular-nums mb-2">{item.index}</p>
              <p className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#080131] mb-2">
                {item.value}
              </p>
              <p className="text-[13.5px] leading-relaxed text-[#52596A]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* C2. Our Clients */}
      <Reveal>
        <ClientsSection
          eyebrow="01 · Our Clients"
          title="Trusted by public institutions, enterprises, and growing brands."
          subtitle="From automotive manufacturing and municipal governance to healthcare colleges, dairy cooperatives, education, retail, and aviation services."
          surface="white"
        />
      </Reveal>

      {/* C3. Current Achievements */}
      <section id="achievements" className="bg-[#F6F7F9] py-16 lg:py-24 border-b border-[#DFE2E9]">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#080131]">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-[12px] text-[#B85D00]">02 · Milestones &amp; Achievements</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[#080131]">
                Organic growth built on real software delivery since 2019.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#080131] hover:text-[#B85D00] transition-colors"
              >
                <span>Our story &amp; team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DFE2E9] border border-[#DFE2E9]">
            {ACHIEVEMENTS.map((item) => (
              <article key={item.index} className="bg-white p-7 flex flex-col justify-between gap-6 hover-lift">
                <div className="space-y-3">
                  <p className="font-mono text-[11px] text-[#B85D00] tabular-nums">{item.index}</p>
                  <p className="font-display text-[32px] font-bold tracking-[-0.03em] text-[#080131] tabular-nums">
                    {item.metric}
                  </p>
                  <h3 className="font-display text-[17px] font-bold text-[#080131] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[#4A5162]">{item.detail}</p>
                </div>
                <p className="pt-4 border-t border-[#ECEEF2] font-mono text-[11px] text-[#52596A]">
                  {item.source}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* D. Services Overview — Editorial Numbered Ledger */}
      <section id="services" className="bg-white py-20 lg:py-28 border-b border-[#DFE2E9]">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-[#080131]">
            <div className="lg:col-span-8">
              <p className="font-mono text-[12px] text-[#B85D00] mb-3">03 · Core Capabilities</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[#080131]">
                Engineering services built around measurable business operations.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#080131] hover:text-[#B85D00] transition-colors"
              >
                <span>View all 9 service pages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[#DFE2E9]">
            {SERVICES.map((service) => {
              const isOpen = expandedService === service.slug;
              return (
                <article key={service.slug} className="py-7">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                    <div className="lg:col-span-1 font-mono text-[13px] text-[#52596A] tabular-nums pt-1">
                      {service.index}
                    </div>
                    <div className="lg:col-span-4">
                      <button
                        type="button"
                        onClick={() => setExpandedService(isOpen ? '' : service.slug)}
                        aria-expanded={isOpen}
                        className="text-left group w-full flex items-center justify-between lg:block gap-4"
                      >
                        <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-[#080131] group-hover:text-[#B85D00] transition-colors">
                          {service.title}
                        </h3>
                        <span className="lg:hidden text-[#52596A]">
                          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </span>
                      </button>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-[14.5px] leading-relaxed text-[#4A5162]">{service.summary}</p>
                    </div>
                    <div className="lg:col-span-2 flex lg:justify-end items-center gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() => setExpandedService(isOpen ? '' : service.slug)}
                        aria-expanded={isOpen}
                        className="hidden lg:inline-flex items-center gap-1 text-[13px] font-medium text-[#52596A] hover:text-[#080131] transition-colors whitespace-nowrap"
                      >
                        <span>{isOpen ? 'Less' : 'Details'}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#B85D00] hover:text-[#080131] transition-colors whitespace-nowrap"
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-6 pt-6 border-t border-[#ECEEF2] grid grid-cols-1 md:grid-cols-12 gap-8 lg:pl-[8.333333%]">
                      <div className="md:col-span-4">
                        <h4 className="font-display text-[13px] font-semibold text-[#080131] mb-3">Key Capabilities</h4>
                        <ul className="space-y-2 text-[13.5px] text-[#4A5162]">
                          {service.capabilities.slice(0, 4).map((cap) => (
                            <li key={cap}>{cap}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="md:col-span-4">
                        <h4 className="font-display text-[13px] font-semibold text-[#080131] mb-3">Problems Solved</h4>
                        <ul className="space-y-2 text-[13.5px] text-[#4A5162]">
                          {service.problemsSolved.map((prob) => (
                            <li key={prob}>{prob}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="md:col-span-4 flex flex-col justify-between gap-4">
                        <div>
                          <h4 className="font-display text-[13px] font-semibold text-[#080131] mb-3">
                            Relevant Technologies
                          </h4>
                          <p className="font-mono text-[12.5px] leading-relaxed text-[#52596A]">
                            {service.technologies.join(' · ')}
                          </p>
                        </div>
                        <Link
                          to={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#080131] hover:text-[#B85D00] transition-colors"
                        >
                          <span>Explore {service.shortTitle}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* E. Industries We Serve — Interactive Showcase */}
      <section id="industries" className="bg-[#080131] text-white py-20 lg:py-28">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/15">
            <div className="lg:col-span-8">
              <p className="font-mono text-[12px] text-[#FFB14D] mb-3">04 · Industries We Serve</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12]">
                Domain-aware engineering across regulated and operational sectors.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/85 hover:text-[#FFB14D] transition-colors"
              >
                <span>Open industry directory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10">
            <div role="tablist" aria-label="Industries" className="lg:col-span-4 flex flex-col divide-y divide-white/10">
              {INDUSTRIES.map((industry, idx) => {
                const selected = industry.id === activeIndustry.id;
                return (
                  <button
                    key={industry.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndustryId(industry.id)}
                    className={`py-4 text-left flex items-center justify-between transition-colors ${
                      selected ? 'text-white' : 'text-white/55 hover:text-white/90'
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className={`font-mono text-[12px] tabular-nums ${selected ? 'text-[#FFB14D]' : 'text-white/40'}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-[19px] font-semibold tracking-[-0.015em]">
                        {industry.name}
                      </span>
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        selected ? 'text-[#FFB14D] translate-x-0.5' : 'text-transparent'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div role="tabpanel" className="lg:col-span-8 lg:pl-8 lg:border-l border-white/15 space-y-8">
              <div>
                <h3 className="font-display text-[28px] font-bold tracking-[-0.025em] mb-3">
                  {activeIndustry.name}
                </h3>
                <p className="text-[15.5px] leading-relaxed text-white/75 max-w-2xl">{activeIndustry.summary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-white/10">
                <div>
                  <h4 className="font-mono text-[11.5px] text-[#FFB14D] mb-3">Typical Challenges</h4>
                  <ul className="space-y-3 text-[13.5px] leading-relaxed text-white/75">
                    {activeIndustry.challenges.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-[11.5px] text-[#FFB14D] mb-3">Technology Solutions</h4>
                  <ul className="space-y-3 text-[13.5px] leading-relaxed text-white/75">
                    {activeIndustry.solutions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-[11.5px] text-[#FFB14D] mb-3">Target Business Outcomes</h4>
                  <ul className="space-y-3 text-[13.5px] leading-relaxed text-white/75">
                    {activeIndustry.outcomes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/65">
                  <span>Related services:</span>
                  {activeIndustry.recommendedServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      to={`/services/${srv.slug}`}
                      className="text-white underline underline-offset-4 hover:text-[#FFB14D] transition-colors"
                    >
                      {srv.label}
                    </Link>
                  ))}
                </div>
                <Link
                  to={`/consultation?industry=${encodeURIComponent(activeIndustry.name)}`}
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#FFB14D] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Discuss a {activeIndustry.name} project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* F. Featured Products — All 7 Proprietary Products */}
      <section id="products" className="bg-white py-20 lg:py-28 border-b border-[#DFE2E9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-[#DFE2E9]">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-[12px] text-[#B85D00]">05 · Our 7 Products</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[#080131]">
                Seven software platforms engineered and operated by Yaa Creations.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#080131] hover:text-[#B85D00] transition-colors"
              >
                <span>Explore full product suite</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Flagship Spotlights: DocMotez & Yaa Connect HRMS */}
          <div className="divide-y divide-[#DFE2E9]">
            {flagshipProducts.map((product, idx) => (
              <Reveal key={product.id}>
                <article className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div className={`lg:col-span-6 ${idx === 1 ? 'lg:order-2' : ''}`}>
                    <div className="border border-[#DFE2E9] bg-[#F6F7F9] overflow-hidden hover-lift">
                      {product.image ? (
                        <ImageWithFallback
                          src={product.image}
                          alt={product.imageAlt ?? product.name}
                          fallbackTitle={product.name}
                          width={1200}
                          height={675}
                          className="w-full aspect-[16/9] object-cover block"
                        />
                      ) : (
                        <ArchitectureDiagram
                          variant={product.diagramVariant ?? 'enterprise'}
                          className="w-full aspect-[16/9] border-0"
                        />
                      )}
                    </div>
                    {product.imageCaption && (
                      <p className="mt-2.5 text-[12px] text-[#52596A]">{product.imageCaption}</p>
                    )}
                  </div>

                  <div className={`lg:col-span-6 space-y-6 ${idx === 1 ? 'lg:order-1' : ''}`}>
                    <div className="space-y-3">
                      {product.logo && (
                        <img
                          src={product.logo}
                          alt={product.logoAlt ?? `${product.name} logo`}
                          width={200}
                          height={72}
                          loading="lazy"
                          className="h-12 w-auto object-contain block"
                        />
                      )}
                      <p className="font-mono text-[12px] text-[#52596A]">
                        {String(idx + 1).padStart(2, '0')} · {product.category} · {product.platforms}
                      </p>
                      <h3 className="font-display text-[30px] font-bold tracking-[-0.025em] text-[#080131]">
                        {product.name}
                      </h3>
                      <p className="text-[15.5px] leading-relaxed text-[#4A5162]">{product.overview}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-[#ECEEF2]">
                      {product.features.slice(0, 4).map((feat) => (
                        <div key={feat.title}>
                          <h4 className="font-display text-[13.5px] font-semibold text-[#080131] mb-1">
                            {feat.title}
                          </h4>
                          <p className="text-[13px] leading-relaxed text-[#52596A]">{feat.detail}</p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/consultation?service=${encodeURIComponent(`${product.name} Demo`)}`}
                        className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] transition-colors whitespace-nowrap"
                      >
                        <span>Request a Demo</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      {product.url && (
                        <a
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-5 py-3 text-[13.5px] font-semibold text-[#080131] border border-[#DFE2E9] hover:border-[#080131] transition-colors whitespace-nowrap"
                        >
                          <span>Visit Product</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* 4-Card Ecosystem Grid: Doc DentQ, TurfyLock, AI Summary, Aarudam AI */}
          <Reveal className="pt-12 border-t border-[#DFE2E9] space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] text-[#B85D00] mb-1.5">03 – 06 · Specialized Platforms &amp; AI Products</p>
                <h3 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#080131]">
                  Vertical SaaS &amp; AI products built for specific industries.
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {suiteProducts.map((product, idx) => (
                <article
                  key={product.id}
                  className="bg-[#F6F7F9] border border-[#DFE2E9] hover:border-[#080131] hover-lift flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/8] border-b border-[#DFE2E9] overflow-hidden">
                      <ArchitectureDiagram
                        variant={product.diagramVariant ?? 'enterprise'}
                        className="w-full h-full border-0"
                      />
                    </div>
                    <div className="p-7 space-y-4">
                      <p className="font-mono text-[11.5px] text-[#52596A] tabular-nums">
                        {String(idx + 3).padStart(2, '0')} · {product.category}
                      </p>
                      <h4 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#080131]">
                        {product.name}
                      </h4>
                      <p className="text-[14.5px] leading-relaxed text-[#4A5162]">{product.tagline}</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-[#DFE2E9] text-[13px] text-[#4A5162]">
                        {product.features.slice(0, 4).map((feat) => (
                          <li key={feat.title} className="font-medium text-[#080131]">
                            {feat.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="px-7 py-4 bg-white border-t border-[#DFE2E9] flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={`/consultation?service=${encodeURIComponent(`${product.name} Demo`)}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#B85D00] hover:text-[#080131] transition-colors"
                    >
                      <span>Request a Demo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <div className="flex items-center gap-4">
                      <Link
                        to={`/products#${product.id}`}
                        className="text-[13px] font-medium text-[#52596A] hover:text-[#080131] transition-colors"
                      >
                        Details
                      </Link>
                      {product.url && (
                        <a
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#080131] hover:text-[#B85D00] transition-colors"
                        >
                          <span>Visit</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          {/* Product 07: Interactive Yaa ERP Dual-Suite Showcase */}
          <Reveal className="pt-14">
            <YaaErpShowcase compact />
          </Reveal>
        </div>
      </section>

      {/* G. Interactive Case Studies */}
      <section id="case-studies" className="bg-[#F6F7F9] py-20 lg:py-28 border-b border-[#DFE2E9]">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-[12px] text-[#B85D00]">06 · Case Studies &amp; Reference Blueprints</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[#080131]">
                Architectural blueprints demonstrating how we solve operational challenges.
              </h2>
              <p className="text-[14px] text-[#52596A] max-w-2xl">
                Note: To preserve transparency, these entries are labelled as sample reference blueprints until approved client names, screenshots, and verified metrics are cleared for public publication.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#080131] hover:text-[#B85D00] transition-colors"
              >
                <span>Open full portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Interactive filters */}
          <div
            role="group"
            aria-label="Filter case studies"
            className="flex flex-wrap items-center gap-2 pb-10 border-b border-[#DFE2E9]"
          >
            {CASE_STUDY_FILTERS.map((filter) => {
              const active = caseFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setCaseFilter(filter);
                    setExpandedCase(null);
                  }}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap border ${
                    active
                      ? 'bg-[#080131] text-white border-[#080131]'
                      : 'bg-white text-[#4A5162] border-[#DFE2E9] hover:border-[#080131] hover:text-[#080131]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
            {filteredCases.map((cs) => {
              const isExpanded = expandedCase === cs.slug;
              return (
                <article
                  key={cs.slug}
                  className="bg-white border border-[#DFE2E9] hover-lift flex flex-col justify-between"
                >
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
                      <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] leading-snug text-[#080131]">
                        {cs.title}
                      </h3>
                      <p className="text-[14px] leading-relaxed text-[#4A5162]">{cs.summary}</p>
                      <p className="font-mono text-[11.5px] text-[#52596A] pt-1">
                        {cs.technologies.join(' · ')}
                      </p>

                      {isExpanded && (
                        <div className="pt-4 mt-3 border-t border-[#ECEEF2] space-y-3 text-[13.5px] leading-relaxed text-[#4A5162]">
                          <div>
                            <strong className="text-[#080131] font-semibold">Challenge: </strong>
                            {cs.challenge}
                          </div>
                          <div>
                            <strong className="text-[#080131] font-semibold">Approach: </strong>
                            {cs.approach}
                          </div>
                          <div className="text-[12.5px] text-[#52596A]">{cs.resultsNote}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#ECEEF2] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setExpandedCase(isExpanded ? null : cs.slug)}
                      className="text-[13px] font-medium text-[#52596A] hover:text-[#080131] transition-colors"
                    >
                      {isExpanded ? 'Hide summary' : 'Quick summary'}
                    </button>
                    <Link
                      to={`/case-studies/${cs.slug}`}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#B85D00] hover:text-[#080131] transition-colors"
                    >
                      <span>Read blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* H. Why Choose Yaa Creations */}
      <section className="bg-white py-20 lg:py-28 border-b border-[#DFE2E9]">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <p className="font-mono text-[12px] text-[#B85D00]">07 · Strategic Technology Partner</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[#080131]">
              Why growing organizations partner with Yaa Creations.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              Founded in 2019 in Tamil Nadu, we combine hands-on engineering discipline with direct business communication across India, Singapore, and Canada.
            </p>
            <div className="border border-[#DFE2E9] overflow-hidden mt-4">
              <ImageWithFallback
                src={ASSETS.teamGroup}
                alt="Yaa Creations engineering and delivery team at the Rasipuram office"
                fallbackTitle="Yaa Creations Team"
                width={1024}
                height={768}
                className="w-full aspect-[4/3] object-cover object-top"
              />
            </div>
            <p className="text-[12px] text-[#52596A]">
              The Yaa Creations team at our Rasipuram development centre, Tamil Nadu.
            </p>
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="border border-[#DFE2E9] overflow-hidden">
                <ImageWithFallback
                  src={ASSETS.teamAnniversary}
                  alt="Yaa Creations 5th Anniversary celebration"
                  width={320}
                  height={240}
                  className="w-full aspect-[4/3] object-cover object-top"
                />
              </div>
              <div className="border border-[#DFE2E9] overflow-hidden">
                <ImageWithFallback
                  src={ASSETS.teamLunch}
                  alt="Yaa Creations team lunch gathering"
                  width={320}
                  height={240}
                  className="w-full aspect-[4/3] object-cover object-top"
                />
              </div>
              <div className="border border-[#DFE2E9] overflow-hidden">
                <ImageWithFallback
                  src={ASSETS.teamOffice}
                  alt="Yaa Creations team retreat outing"
                  width={320}
                  height={240}
                  className="w-full aspect-[4/3] object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#DFE2E9] border-t border-b border-[#DFE2E9]">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                <div className="sm:col-span-2 font-mono text-[13px] text-[#B85D00] tabular-nums">{pillar.index}</div>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-[#080131]">
                    {pillar.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[#4A5162]">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* I. Technology Ecosystem */}
      <section className="bg-[#F6F7F9] py-20 lg:py-24 border-b border-[#DFE2E9]">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DFE2E9]">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-[12px] text-[#B85D00]">08 · Technology Ecosystem</p>
              <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.4rem)] font-bold tracking-[-0.03em] text-[#080131]">
                Modern, proven technologies matched to each project&apos;s architecture.
              </h2>
            </div>

            <div role="tablist" aria-label="Technology categories" className="flex flex-wrap gap-2">
              <button
                type="button"
                role="tab"
                aria-selected={techFilter === 'all'}
                onClick={() => setTechFilter('all')}
                className={`px-3.5 py-2 text-[13px] font-medium border transition-colors whitespace-nowrap ${
                  techFilter === 'all'
                    ? 'bg-[#080131] text-white border-[#080131]'
                    : 'bg-white text-[#4A5162] border-[#DFE2E9] hover:border-[#080131]'
                }`}
              >
                All Layers
              </button>
              {TECH_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={techFilter === group.id}
                  onClick={() => setTechFilter(group.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium border transition-colors whitespace-nowrap ${
                    techFilter === group.id
                      ? 'bg-[#080131] text-white border-[#080131]'
                      : 'bg-white text-[#4A5162] border-[#DFE2E9] hover:border-[#080131]'
                  }`}
                >
                  {group.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#DFE2E9] border-x border-b border-[#DFE2E9]">
            {visibleTechGroups.map((group) => (
              <div key={group.id} className="bg-white p-8 space-y-5">
                <div>
                  <h3 className="font-display text-[18px] font-semibold text-[#080131] mb-2">{group.label}</h3>
                  <p className="text-[13.5px] leading-relaxed text-[#52596A]">{group.description}</p>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2.5 pt-3 border-t border-[#ECEEF2] font-mono text-[13.5px] text-[#080131]">
                  {group.items.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* J. Client Testimonials (Honest Placeholder Slots) */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#DFE2E9]">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 pb-12 border-b border-[#DFE2E9]">
            <p className="font-mono text-[12px] text-[#B85D00]">09 · Client Perspectives</p>
            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.4rem)] font-bold tracking-[-0.03em] text-[#080131]">
              Feedback slots reserved for approved client stories.
            </h2>
            <p className="text-[14px] text-[#52596A]">
              We never publish invented reviews. Verified client quotations, designations, and approved company marks will replace these placeholders once released for publication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DFE2E9]">
            {TESTIMONIAL_SLOTS.map((item) => (
              <blockquote key={item.id} className="py-8 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-8">
                <p className="text-[15px] leading-[1.7] text-[#4A5162] italic">&ldquo;{item.quote}&rdquo;</p>
                <footer className="space-y-1">
                  <p className="font-display text-[14.5px] font-semibold text-[#080131]">{item.name}</p>
                  <p className="text-[12.5px] text-[#52596A]">
                    {item.designation} · {item.company}
                  </p>
                  <p className="font-mono text-[11px] text-[#52596A]">{item.region}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </Reveal>
      </section>

      {/* K. Insights & Knowledge Hub */}
      <section className="bg-[#F6F7F9] py-20 lg:py-28 border-b border-[#DFE2E9]">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-[#DFE2E9]">
            <div className="space-y-3">
              <p className="font-mono text-[12px] text-[#B85D00]">10 · Insights &amp; Knowledge Hub</p>
              <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.4rem)] font-bold tracking-[-0.03em] text-[#080131]">
                Practical notes on software, AI, and digital modernization.
              </h2>
            </div>
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#080131] hover:text-[#B85D00] transition-colors whitespace-nowrap"
            >
              <span>All articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
            {INSIGHTS.slice(0, 3).map((article) => (
              <article key={article.slug} className="bg-white border border-[#DFE2E9] hover-lift flex flex-col justify-between">
                <div>
                  <ArchitectureDiagram variant={article.diagramVariant} className="aspect-[16/9] border-0 border-b border-[#ECEEF2]" />
                  <div className="p-6 space-y-3">
                    <p className="font-mono text-[11.5px] text-[#52596A] tabular-nums">
                      {article.category} · {article.readingTime}
                    </p>
                    <h3 className="font-display text-[19px] font-semibold leading-snug tracking-[-0.015em] text-[#080131]">
                      <Link to={`/insights/${article.slug}`} className="hover:text-[#B85D00] transition-colors">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#4A5162]">{article.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#ECEEF2] flex items-center justify-between text-[12.5px] text-[#52596A]">
                  <span>{article.publishedDate}</span>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="font-semibold text-[#080131] hover:text-[#B85D00] inline-flex items-center gap-1"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* L. Consultation CTA */}
      <section className="bg-[#080131] text-white bg-swiss-grid-dark py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-[-0.03em] leading-[1.08]">
              Have a Business Challenge? Let&apos;s Engineer the Solution.
            </h2>
            <p className="text-[16px] leading-relaxed text-white/75 max-w-xl">
              Share your idea with our team. Let&apos;s explore how technology can help your business move forward.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end justify-end gap-4">
            <Link
              to="/consultation"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-[14.5px] font-semibold text-[#080131] bg-[#FF8E01] hover:bg-[#FFB14D] hover:text-[#080131] transition-colors whitespace-nowrap"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
