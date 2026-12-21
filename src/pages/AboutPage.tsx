import {ArrowRight} from 'lucide-react';
import {ClientsSection} from '../components/ClientsSection';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {Reveal} from '../components/Reveal';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {ACHIEVEMENTS, ASSETS, COMPANY, COMPANY_TIMELINE, LEADERSHIP} from '../data/company';

export function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Yaa Creations – Software Engineering Since 2019"
        description="Learn about Yaa Creations, founded in 2019 in Tamil Nadu, India. Discover our mission, leadership, engineering philosophy, and global reach across Singapore and Canada."
        path="/about"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'About Us', path: '/about'},
        ]}
      />

      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-[12px] text-[#B85D00] mb-4 animate-fade-up">About Yaa Creations · Established {COMPANY.established}</p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[#080131] animate-fade-up animate-delay-1">
                We don&apos;t just develop software. We engineer intelligent solutions that move businesses forward.
              </h1>
            </div>
            <div className="lg:col-span-4 animate-fade-up animate-delay-2">
              <p className="text-[15px] leading-relaxed text-[#4A5162]">
                Founded in 2019 in Tamil Nadu, India, Yaa Creations partners with organizations to turn complex ideas and operational challenges into resilient digital products.
              </p>
            </div>
          </div>

          <div className="mt-14 border border-[#DFE2E9] overflow-hidden">
            <ImageWithFallback
              src={ASSETS.teamAnniversary}
              alt="Yaa Creations 5th Anniversary celebration with the team in Rasipuram"
              fallbackTitle="Yaa Creations Team Celebration"
              width={1024}
              height={768}
              loading="eager"
              className="w-full max-h-[540px] object-cover object-center"
            />
          </div>
          <p className="mt-2.5 text-[12px] text-[#52596A]">
            Celebrating our 5th Anniversary milestone with the Yaa Creations team at our Rasipuram development centre.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <figure className="border border-[#DFE2E9] overflow-hidden bg-[#F6F7F9]">
              <ImageWithFallback
                src={ASSETS.teamGroup}
                alt="Yaa Creations team at the Rasipuram office"
                width={640}
                height={480}
                className="w-full aspect-[4/3] object-cover object-top"
              />
              <figcaption className="px-4 py-2.5 text-[12px] text-[#52596A]">Engineering &amp; Delivery Team</figcaption>
            </figure>
            <figure className="border border-[#DFE2E9] overflow-hidden bg-[#F6F7F9]">
              <ImageWithFallback
                src={ASSETS.teamLunch}
                alt="Yaa Creations team outing lunch"
                width={640}
                height={480}
                className="w-full aspect-[4/3] object-cover object-top"
              />
              <figcaption className="px-4 py-2.5 text-[12px] text-[#52596A]">Team Gathering &amp; Culture</figcaption>
            </figure>
            <figure className="border border-[#DFE2E9] overflow-hidden bg-[#F6F7F9]">
              <ImageWithFallback
                src={ASSETS.teamOffice}
                alt="Yaa Creations team retreat"
                width={640}
                height={480}
                className="w-full aspect-[4/3] object-cover object-top"
              />
              <figcaption className="px-4 py-2.5 text-[12px] text-[#52596A]">Annual Team Retreat</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F6F7F9] border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white border border-[#DFE2E9] p-8 sm:p-10 space-y-4">
            <p className="font-mono text-[12px] text-[#B85D00]">01 · Our Mission</p>
            <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-[#080131]">
              Accessible, scalable technology built for real operational growth.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              To deliver dependable, growth-focused custom software, AI workflows, and digital platforms that translate client ambitions into measurable operational clarity.
            </p>
          </div>
          <div className="bg-white border border-[#DFE2E9] p-8 sm:p-10 space-y-4">
            <p className="font-mono text-[12px] text-[#B85D00]">02 · Our Vision</p>
            <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-[#080131]">
              A trusted international engineering partner rooted in Tamil Nadu.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              To combine strong regional engineering talent in Rasipuram and Chennai with international product standards supporting organizations across India, Singapore, Canada, and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Company Journey Timeline */}
      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="font-mono text-[12px] text-[#B85D00]">Company Journey</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#080131]">
              Growth since 2019.
            </h2>
          </div>

          <div className="divide-y divide-[#DFE2E9] border-t border-b border-[#DFE2E9]">
            {COMPANY_TIMELINE.map((entry) => (
              <div key={entry.year} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                <div className="md:col-span-3 font-display text-[22px] font-bold text-[#B85D00] tabular-nums">
                  {entry.year}
                </div>
                <div className="md:col-span-4 font-display text-[20px] font-semibold text-[#080131]">
                  {entry.title}
                </div>
                <div className="md:col-span-5 text-[14.5px] leading-relaxed text-[#4A5162]">{entry.summary}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-[#F6F7F9] border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="font-mono text-[12px] text-[#B85D00]">Leadership</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#080131]">
              Accountable leadership guiding engineering and delivery.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LEADERSHIP.map((leader) => (
              <article key={leader.name} className="bg-white border border-[#DFE2E9] p-8 space-y-5">
                <div className="flex items-center gap-5">
                  <div
                    aria-hidden="true"
                    className="w-16 h-16 shrink-0 bg-[#080131] text-white font-display font-bold text-[19px] flex items-center justify-center"
                  >
                    {leader.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </div>
                  <div>
                    <h3 className="font-display text-[21px] font-bold text-[#080131]">{leader.name}</h3>
                    <p className="text-[13.5px] font-medium text-[#B85D00]">{leader.role}</p>
                  </div>
                </div>
                <p className="text-[14.5px] leading-relaxed text-[#4A5162]">{leader.bio}</p>
                <p className="text-[12px] text-[#52596A] pt-3 border-t border-[#ECEEF2]">{leader.photoNote}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements & Milestones */}
      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-24">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[12px] text-[#B85D00]">Current Achievements</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#080131]">
              Milestones achieved through organic execution.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DFE2E9] border border-[#DFE2E9]">
            {ACHIEVEMENTS.map((item) => (
              <article key={item.index} className="bg-[#F6F7F9] p-7 flex flex-col justify-between gap-6 hover-lift">
                <div className="space-y-3">
                  <p className="font-mono text-[11px] text-[#B85D00] tabular-nums">{item.index}</p>
                  <p className="font-display text-[30px] font-bold tracking-[-0.03em] text-[#080131] tabular-nums">
                    {item.metric}
                  </p>
                  <h3 className="font-display text-[17px] font-bold text-[#080131] leading-snug">{item.title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-[#4A5162]">{item.detail}</p>
                </div>
                <p className="pt-4 border-t border-[#DFE2E9] font-mono text-[11px] text-[#52596A]">{item.source}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Our Clients */}
      <Reveal>
        <ClientsSection
          eyebrow="Our Clients"
          title="Trusted by public institutions, enterprises, and growing brands."
          surface="subtle"
        />
      </Reveal>

      {/* Technology Philosophy & Global Presence */}
      <section className="bg-white py-16 lg:py-24">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-[12px] text-[#B85D00]">Technology Philosophy</p>
            <h2 className="font-display text-[28px] font-bold tracking-[-0.025em] text-[#080131]">
              Clarity, durability, and human accountability over hype.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">
              We choose maintainable architectures over fleeting frameworks, apply AI where it simplifies real operational workflows, and keep human sign-off at the center of sensitive decisions. Every project is documented for the long term so clients never feel locked in.
            </p>
            <Link
              to="/consultation"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] transition-colors mt-2"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-[12px] text-[#B85D00]">Global Presence</p>
            <div className="divide-y divide-[#DFE2E9] border-t border-b border-[#DFE2E9]">
              {COMPANY.offices.map((office) => (
                <div key={office.id} className="py-5 space-y-1">
                  <h3 className="font-display text-[16px] font-semibold text-[#080131]">
                    {office.region} · {office.label}
                  </h3>
                  <p className="text-[13.5px] text-[#52596A]">{office.address}</p>
                </div>
              ))}
              {COMPANY.internationalSales.map((desk) => (
                <div key={desk.region} className="py-5 space-y-1">
                  <h3 className="font-display text-[16px] font-semibold text-[#080131]">
                    {desk.region} · International Sales Desk
                  </h3>
                  <p className="text-[13.5px] text-[#52596A]">
                    {desk.phone} · {desk.email}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
