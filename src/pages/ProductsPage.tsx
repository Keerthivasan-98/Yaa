import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {ArchitectureDiagram} from '../components/ArchitectureDiagram';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {Reveal} from '../components/Reveal';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {YaaErpShowcase} from '../components/YaaErpShowcase';
import {PRODUCTS, YAA_ERP_META} from '../data/products';

export function ProductsPage() {
  const navItems = [
    ...PRODUCTS.map((p, idx) => ({id: p.id, label: `${String(idx + 1).padStart(2, '0')} · ${p.name}`})),
    {id: YAA_ERP_META.id, label: `07 · ${YAA_ERP_META.name}`},
  ];

  return (
    <>
      <SEOHead
        title="Our 7 Products – DocMotez, Yaa Connect, Doc DentQ, TurfyLock, AI Summary, Aarudam AI & Yaa ERP | Yaa Creations"
        description="Explore all 7 software products built by Yaa Creations: DocMotez, Yaa Connect HRMS, Doc DentQ, TurfyLock, AI Summary, Aarudam AI, and dual-suite Yaa ERP."
        path="/products"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Our Products', path: '/products'},
        ]}
      />

      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-6">
          <p className="font-mono text-[12px] text-[#B85D00] animate-fade-up">Proprietary Product Suite · 7 Platforms</p>
          <h1 className="font-display text-[clamp(2.1rem,4vw,3.3rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[#080131] max-w-3xl animate-fade-up animate-delay-1">
            Seven production platforms engineered and operated in-house.
          </h1>
          <p className="text-[16px] leading-relaxed text-[#4A5162] max-w-2xl animate-fade-up animate-delay-2">
            Alongside custom client delivery, Yaa Creations develops dedicated SaaS products spanning digital healthcare, dental care, HRMS, sports venue bookings, clinical AI, horary AI, and dual-suite ERP.
          </p>

          {/* Quick jump anchors */}
          <nav aria-label="Jump to product" className="pt-6 border-t border-[#DFE2E9] flex flex-wrap gap-2 animate-fade-up animate-delay-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-3.5 py-2 text-[12.5px] font-medium border border-[#DFE2E9] bg-[#F6F7F9] text-[#080131] hover:border-[#080131] hover:bg-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="divide-y divide-[#DFE2E9]">
        {PRODUCTS.map((product, idx) => (
          <section
            key={product.id}
            id={product.id}
            className={idx % 2 === 0 ? 'bg-[#F6F7F9] py-20 lg:py-24 scroll-mt-20' : 'bg-white py-20 lg:py-24 scroll-mt-20'}
          >
            <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="border border-[#DFE2E9] bg-white overflow-hidden hover-lift">
                    {product.image ? (
                      <ImageWithFallback
                        src={product.image}
                        alt={product.imageAlt ?? product.name}
                        fallbackTitle={product.name}
                        width={1200}
                        height={675}
                        loading={idx === 0 ? 'eager' : 'lazy'}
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

                <div className={`lg:col-span-6 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  {product.logo && (
                    <img
                      src={product.logo}
                      alt={product.logoAlt ?? `${product.name} logo`}
                      width={240}
                      height={100}
                      loading="lazy"
                      className="h-14 w-auto object-contain block"
                    />
                  )}
                  <p className="font-mono text-[12px] text-[#B85D00]">
                    {String(idx + 1).padStart(2, '0')} · {product.category}
                  </p>
                  <h2 className="font-display text-[32px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#080131]">
                    {product.name}
                  </h2>
                  <p className="text-[16px] leading-relaxed text-[#4A5162]">{product.overview}</p>
                  <p className="font-mono text-[12px] text-[#52596A]">{product.platforms}</p>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <Link
                      to={`/consultation?service=${encodeURIComponent(`${product.name} Demo`)}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-[#080131] bg-[#FF8E01] hover:bg-[#FFB14D] transition-colors"
                    >
                      <span>Request a Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    {product.url && (
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-6 py-3.5 text-[14px] font-semibold text-[#080131] border border-[#080131] bg-white hover:bg-[#ECEEF2] transition-colors"
                      >
                        <span>Visit {product.url.replace('https://', '').replace(/\/$/, '')}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 border-t border-[#DFE2E9]">
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {product.features.map((feat) => (
                    <div key={feat.title} className="space-y-2">
                      <h3 className="font-display text-[17px] font-semibold text-[#080131]">{feat.title}</h3>
                      <p className="text-[14px] leading-relaxed text-[#4A5162]">{feat.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-4 bg-white border border-[#DFE2E9] p-7 space-y-4 self-start">
                  <h3 className="font-display text-[16px] font-bold text-[#080131]">Business Benefits</h3>
                  <ul className="space-y-3 text-[14px] leading-relaxed text-[#4A5162]">
                    {product.benefits.map((b) => (
                      <li key={b} className="pb-3 border-b border-[#ECEEF2] last:border-b-0 last:pb-0">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </section>
        ))}

        {/* Product 07: Yaa ERP Dual-Suite Platform */}
        <section id={YAA_ERP_META.id} className="bg-[#F6F7F9] py-20 lg:py-28 scroll-mt-20">
          <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <YaaErpShowcase id="yaa-erp-suite" />
          </Reveal>
        </section>
      </div>
    </>
  );
}

