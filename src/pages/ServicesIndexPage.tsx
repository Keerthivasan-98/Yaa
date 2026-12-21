import {ArrowRight} from 'lucide-react';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {SERVICES} from '../data/services';

export function ServicesIndexPage() {
  return (
    <>
      <SEOHead
        title="Software Engineering & AI Services | Yaa Creations"
        description="Explore all 9 technology services offered by Yaa Creations: custom software, AI & ML, agentic AI, web and mobile apps, UI/UX, digital transformation, staff augmentation, and support."
        path="/services"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Services', path: '/services'},
        ]}
      />

      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="font-mono text-[12px] text-[#B85D00]">Capabilities Directory</p>
          <h1 className="font-display text-[clamp(2.1rem,4vw,3.3rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[#080131] max-w-3xl">
            End-to-end software, AI, and product engineering services.
          </h1>
          <p className="text-[16px] leading-relaxed text-[#4A5162] max-w-2xl">
            Select any discipline below to review business challenges solved, technical capabilities, delivery process, technology stack, and frequently asked questions.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F7F9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#DFE2E9] border border-[#DFE2E9]">
          {SERVICES.map((service) => (
            <article key={service.slug} className="bg-white p-8 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="font-mono text-[12px] text-[#B85D00] tabular-nums">{service.index}</p>
                <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#080131]">
                  <Link to={`/services/${service.slug}`} className="hover:text-[#B85D00] transition-colors">
                    {service.title}
                  </Link>
                </h2>
                <p className="text-[14.5px] leading-relaxed text-[#4A5162]">{service.summary}</p>
                <p className="font-mono text-[12px] text-[#52596A] pt-2">
                  {service.technologies.slice(0, 5).join(' · ')}
                </p>
              </div>
              <Link
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#080131] hover:text-[#B85D00] transition-colors"
              >
                <span>Explore {service.shortTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
