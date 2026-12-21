import {ArrowUpRight} from 'lucide-react';
import {COMPANY} from '../data/company';
import {PRODUCTS, YAA_ERP_META} from '../data/products';
import {SERVICES} from '../data/services';
import {Link} from './Router';

export function Footer() {
  return (
    <footer className="bg-[#080131] text-white border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Company info */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block bg-white px-3.5 py-2" aria-label="Yaa Creations Home">
              <img
                src="/src/assets/images/official/yaa_logo.png"
                alt="Yaa Creations — We Make IT Happen"
                width={160}
                height={50}
                className="h-10 w-auto object-contain block"
              />
            </Link>
            <p className="text-[14px] leading-relaxed text-white/75 max-w-sm">
              {COMPANY.tagline} Established in {COMPANY.established} in Tamil Nadu, India, partnering with businesses across India, Singapore, and Canada.
            </p>
            <div className="pt-2 space-y-1.5 text-[13px] text-white/75 tabular-nums">
              <div>
                <a href={`mailto:${COMPANY.email.info}`} className="hover:text-white underline-offset-4 hover:underline">
                  {COMPANY.email.info}
                </a>
                <span className="mx-2 text-white/30">·</span>
                <a href={`mailto:${COMPANY.email.sales}`} className="hover:text-white underline-offset-4 hover:underline">
                  {COMPANY.email.sales}
                </a>
              </div>
              <div>
                <a href={`tel:${COMPANY.phones.india.replace(/\s/g, '')}`} className="hover:text-white">
                  IN {COMPANY.phones.india}
                </a>
                <span className="mx-2 text-white/30">·</span>
                <a href={`tel:${COMPANY.phones.singapore.replace(/\s/g, '')}`} className="hover:text-white">
                  SG {COMPANY.phones.singapore}
                </a>
              </div>
              <div>
                <a href={`tel:${COMPANY.phones.canada.replace(/[^\d+]/g, '')}`} className="hover:text-white">
                  CA {COMPANY.phones.canada}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-[13px] font-semibold tracking-wide text-white mb-4">Navigation</h2>
            <ul className="space-y-2.5 text-[13px] text-white/70">
              {[
                {label: 'Home', to: '/'},
                {label: 'About Us', to: '/about'},
                {label: 'Industries', to: '/industries'},
                {label: 'Case Studies', to: '/case-studies'},
                {label: 'Insights', to: '/insights'},
                {label: 'Book Consultation', to: '/consultation'},
                {label: 'Contact', to: '/contact'},
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-[13px] font-semibold tracking-wide text-white mb-4">Services</h2>
            <ul className="space-y-2.5 text-[13px] text-white/70">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="hover:text-white transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Offices */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h2 className="font-display text-[13px] font-semibold tracking-wide text-white mb-4">Products</h2>
              <ul className="space-y-2.5 text-[13px] text-white/70">
                {PRODUCTS.map((product) => (
                  <li key={product.id}>
                    {product.url ? (
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-white transition-colors"
                      >
                        <span>{product.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-white/45" />
                      </a>
                    ) : (
                      <Link to={`/products#${product.id}`} className="hover:text-white transition-colors">
                        {product.name}
                      </Link>
                    )}
                  </li>
                ))}
                <li>
                  <Link to={`/products#${YAA_ERP_META.id}`} className="hover:text-white transition-colors">
                    {YAA_ERP_META.name}
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="text-[#FFB14D] hover:text-white transition-colors">
                    Explore All 7 Products
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[13px] font-semibold tracking-wide text-white mb-3">Development Centre</h2>
              <p className="text-[12.5px] leading-relaxed text-white/60">
                {COMPANY.offices[0].address}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-white/55">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <div className="flex items-center gap-5">
              {COMPANY.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF8E01] transition-colors inline-flex items-center gap-1"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3 h-3 text-white/40" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
