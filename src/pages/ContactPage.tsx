import React, {useState} from 'react';
import {AlertCircle, ArrowRight, CheckCircle2, Mail, MapPin, Phone} from 'lucide-react';
import {Link} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {COMPANY} from '../data/company';

export function ContactPage() {
  const [activeOffice, setActiveOffice] = useState<'rasipuram' | 'chennai'>('rasipuram');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [emailStatus, setEmailStatus] = useState<'configured' | 'pending_setup' | null>(null);

  const office = COMPANY.offices.find((o) => o.id === activeOffice) ?? COMPANY.offices[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    if (subject.trim().length < 3) return setError('Please enter a subject.');
    if (message.trim().length < 15) return setError('Please share at least 15 characters about your inquiry.');

    setSubmitting(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, email, phone, company, subject, message, website}),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || 'Could not submit your inquiry.');
        return;
      }
      setSubmittedRef(data.inquiry?.reference || 'SAVED');
      setEmailStatus(data.inquiry?.emailNotification || 'pending_setup');
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setSubject('');
      setMessage('');
    } catch {
      setError('Network error while sending message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Contact Yaa Creations – Offices in Rasipuram, Chennai & Global Sales"
        description="Contact Yaa Creations for custom software, AI consulting, or product inquiries. Development centre in Rasipuram, registered office in Chennai, sales in Singapore and Canada."
        path="/contact"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Contact', path: '/contact'},
        ]}
      />

      <section className="bg-white border-b border-[#DFE2E9] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="font-mono text-[12px] text-[#B85D00]">Contact Yaa Creations</p>
          <h1 className="font-display text-[clamp(2.1rem,4vw,3.3rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[#080131] max-w-3xl">
            Start a direct conversation with our engineering &amp; sales teams.
          </h1>
          <p className="text-[16px] leading-relaxed text-[#4A5162] max-w-2xl">
            Send us a message below, reach out to our regional sales desks in India, Singapore, or Canada, or reserve a dedicated consultation slot directly.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F7F9] py-16 lg:py-24 border-b border-[#DFE2E9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact form */}
          <div className="lg:col-span-7 bg-white border border-[#DFE2E9] p-8 sm:p-10">
            <h2 className="font-display text-[24px] font-bold text-[#080131] mb-6">Send an Inquiry</h2>

            {submittedRef ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#B85D00] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="font-display text-[20px] font-bold text-[#080131]">Inquiry Recorded</h3>
                    <p className="text-[14.5px] text-[#4A5162]">
                      Reference number: <span className="font-mono font-medium text-[#080131]">{submittedRef}</span>
                    </p>
                  </div>
                </div>
                {emailStatus === 'pending_setup' && (
                  <p className="text-[13px] text-[#52596A] border border-[#DFE2E9] bg-[#F6F7F9] p-4">
                    Your inquiry is saved securely on the server. Outbound email notifications will activate once SMTP credentials are configured in the deployment environment.
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="px-5 py-2.5 text-[13.5px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="ct-name" className="block text-[13px] font-semibold text-[#080131]">
                      Name <span className="text-[#B85D00]">*</span>
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="ct-email" className="block text-[13px] font-semibold text-[#080131]">
                      Email <span className="text-[#B85D00]">*</span>
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="ct-phone" className="block text-[13px] font-semibold text-[#080131]">
                      Phone
                    </label>
                    <input
                      id="ct-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none tabular-nums"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="ct-company" className="block text-[13px] font-semibold text-[#080131]">
                      Company
                    </label>
                    <input
                      id="ct-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ct-subject" className="block text-[13px] font-semibold text-[#080131]">
                    Subject <span className="text-[#B85D00]">*</span>
                  </label>
                  <input
                    id="ct-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ct-message" className="block text-[13px] font-semibold text-[#080131]">
                    Message <span className="text-[#B85D00]">*</span>
                  </label>
                  <textarea
                    id="ct-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none"
                  />
                </div>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="ct-website">Website</label>
                  <input id="ct-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                </div>

                {error && (
                  <div role="alert" className="flex items-start gap-2.5 border border-red-200 bg-red-50 p-4 text-[13.5px] text-red-800">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-7 py-3.5 text-[14px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          {/* Direct channels */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DFE2E9] p-8 space-y-5">
              <h2 className="font-display text-[19px] font-bold text-[#080131]">Direct Email Addresses</h2>
              <ul className="space-y-3 text-[14px]">
                <li className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#ECEEF2]">
                  <span className="text-[#52596A]">General Inquiries</span>
                  <a href={`mailto:${COMPANY.email.info}`} className="font-medium text-[#080131] hover:text-[#B85D00] inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>{COMPANY.email.info}</span>
                  </a>
                </li>
                <li className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#ECEEF2]">
                  <span className="text-[#52596A]">Global Sales</span>
                  <a href={`mailto:${COMPANY.email.sales}`} className="font-medium text-[#080131] hover:text-[#B85D00] inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>{COMPANY.email.sales}</span>
                  </a>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span className="text-[#52596A]">Careers / HR</span>
                  <a href={`mailto:${COMPANY.email.hr}`} className="font-medium text-[#080131] hover:text-[#B85D00] inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>{COMPANY.email.hr}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#DFE2E9] p-8 space-y-5">
              <h2 className="font-display text-[19px] font-bold text-[#080131]">Phone &amp; International Sales</h2>
              <div className="space-y-4 text-[14px] tabular-nums">
                <div>
                  <p className="font-semibold text-[#080131]">India · Head Office</p>
                  <a href={`tel:${COMPANY.phones.india.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 text-[#4A5162] hover:text-[#B85D00]">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{COMPANY.phones.india}</span>
                  </a>
                </div>
                {COMPANY.internationalSales.map((desk) => (
                  <div key={desk.region} className="pt-3 border-t border-[#ECEEF2]">
                    <p className="font-semibold text-[#080131]">{desk.region}</p>
                    <p className="text-[#4A5162]">{desk.phone} · {desk.email}</p>
                    <p className="text-[12.5px] text-[#52596A] mt-0.5">{desk.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#080131] text-white p-8 space-y-4">
              <h2 className="font-display text-[19px] font-bold">Prefer a scheduled call?</h2>
              <p className="text-[14px] text-white/75">
                Pick an available weekday slot in your time zone directly on our booking page.
              </p>
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold text-[#080131] bg-[#FF8E01] hover:bg-[#FFB14D] transition-colors"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Offices & Interactive Google Map */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[12px] text-[#B85D00] mb-2">India Locations</p>
              <h2 className="font-display text-[28px] font-bold text-[#080131]">Development Centre &amp; Registered Office</h2>
            </div>
            <div role="tablist" aria-label="Select office map" className="flex gap-2">
              {COMPANY.offices.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  role="tab"
                  aria-selected={activeOffice === o.id}
                  onClick={() => setActiveOffice(o.id)}
                  className={`px-4 py-2 text-[13px] font-semibold border transition-colors ${
                    activeOffice === o.id
                      ? 'bg-[#080131] text-white border-[#080131]'
                      : 'bg-white text-[#4A5162] border-[#DFE2E9] hover:border-[#080131]'
                  }`}
                >
                  {o.region}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-4 space-y-4">
              {COMPANY.offices.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveOffice(item.id)}
                  className={`p-6 border cursor-pointer transition-colors ${
                    activeOffice === item.id ? 'border-[#FF8E01] bg-[#FFF5E6]/40' : 'border-[#DFE2E9] bg-white hover:border-[#080131]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#B85D00] shrink-0 mt-1" />
                    <div className="space-y-1">
                      <h3 className="font-display text-[16px] font-bold text-[#080131]">{item.label}</h3>
                      <p className="font-mono text-[11.5px] text-[#52596A]">{item.region}</p>
                      <p className="text-[13.5px] leading-relaxed text-[#4A5162]">{item.address}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="p-5 border border-[#DFE2E9] bg-[#F6F7F9] space-y-2.5">
                <p className="text-[12.5px] font-semibold text-[#080131]">Connect on Social Media</p>
                <div className="flex flex-wrap gap-4 text-[13px]">
                  {COMPANY.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#B85D00] hover:text-[#080131] underline underline-offset-4 transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 border border-[#DFE2E9] bg-[#F6F7F9] min-h-[360px]">
              <iframe
                title={`${office.region} office location map`}
                src={office.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[360px] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
