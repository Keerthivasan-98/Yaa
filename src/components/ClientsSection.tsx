import {CLIENTS} from '../data/company';
import {ImageWithFallback} from './ImageWithFallback';

interface ClientsSectionProps {
  mode?: 'grid' | 'both';
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  surface?: 'white' | 'subtle';
}

export function ClientsSection({
  mode = 'grid',
  eyebrow = 'Our Clients',
  title = 'Organizations that trust Yaa Creations.',
  subtitle = 'Serving manufacturing enterprises, government bodies, healthcare institutions, educational campuses, retail brands, and aviation services across India.',
  surface = 'white',
}: ClientsSectionProps) {
  const bgClass = surface === 'subtle' ? 'bg-[#F6F7F9]' : 'bg-white';

  return (
    <section className={`${bgClass} py-16 lg:py-24 border-b border-[#DFE2E9]`}>
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#DFE2E9]">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-[12px] text-[#B85D00]">{eyebrow}</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[#080131]">
              {title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-relaxed text-[#4A5162]">{subtitle}</p>
          </div>
        </div>

        {/* Crisp Swiss grid of all 10 client marks */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CLIENTS.map((client) => (
            <div
              key={client.id}
              title={`${client.name} — ${client.sector}`}
              className="group bg-white border border-[#DFE2E9] hover:border-[#080131] hover-lift p-5 flex flex-col items-center justify-between gap-3 min-h-[144px]"
            >
              <div className="w-full flex-1 flex items-center justify-center overflow-hidden">
                <ImageWithFallback
                  src={client.logo}
                  alt={`${client.name} logo`}
                  fallbackTitle={client.name}
                  width={260}
                  height={120}
                  className="max-h-[72px] w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="text-[11px] font-medium text-[#52596A] text-center leading-tight line-clamp-1">
                {client.sector}
              </p>
            </div>
          ))}
        </div>

        {mode === 'both' && (
          <div
            aria-hidden="true"
            className="client-marquee-wrapper overflow-hidden border-t border-b border-[#DFE2E9] py-5 bg-white"
          >
            <div className="client-marquee-track items-center gap-12 px-6">
              {[...CLIENTS, ...CLIENTS].map((client, index) => (
                <div key={`${client.id}-${index}`} className="shrink-0 flex items-center justify-center px-2">
                  <img
                    src={client.logo}
                    alt=""
                    loading="lazy"
                    className="h-10 w-auto object-contain opacity-80"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
