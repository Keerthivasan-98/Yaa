import React, {useCallback, useEffect, useState} from 'react';
import {AlertCircle, Calendar, CheckCircle2, Clock, RefreshCw} from 'lucide-react';
import {Link, useRouter} from '../components/Router';
import {SEOHead} from '../components/SEOHead';
import {COMPANY} from '../data/company';
import {SERVICES} from '../data/services';

interface SlotItem {
  id: string;
  slotUtc: string;
  label: string;
  istLabel: string;
  available: boolean;
  reason: 'past' | 'booked' | null;
}

interface IntegrationStatus {
  googleCalendarConfigured: boolean;
  calendlyConfigured: boolean;
  calendlyUrl: string | null;
  emailConfigured: boolean;
}

interface BookingReceipt {
  reference: string;
  name: string;
  email: string;
  company: string;
  service: string;
  date: string;
  slotUtc: string;
  slotLabel: string;
  timezone: string;
  status: string;
  calendarSync: 'configured' | 'pending_setup';
  emailNotification: 'configured' | 'pending_setup';
}

const TIMEZONES = [
  {value: 'Asia/Kolkata', label: 'India Standard Time (IST)'},
  {value: 'Asia/Singapore', label: 'Singapore Time (SGT)'},
  {value: 'America/Toronto', label: 'Eastern Time — Toronto (ET)'},
  {value: 'America/Vancouver', label: 'Pacific Time — Vancouver (PT)'},
  {value: 'Europe/London', label: 'London (GMT/BST)'},
  {value: 'Asia/Dubai', label: 'Dubai (GST)'},
  {value: 'UTC', label: 'UTC'},
];

const COUNTRY_CODES = ['+91', '+65', '+1', '+44', '+971', '+61'];

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'DocMotez Demo',
  'Yaa Connect HRMS Demo',
  'Doc DentQ Demo',
  'TurfyLock Demo',
  'AI Summary Demo',
  'Aarudam AI Demo',
  'Yaa ERP Demo',
  'General Technology Consultation',
];

function getNextWeekdayDate(): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + 1);
  while (dt.getDay() === 0 || dt.getDay() === 6) {
    dt.setDate(dt.getDate() + 1);
  }
  return dt.toISOString().split('T')[0];
}

export function ConsultationPage() {
  const {getQueryParam} = useRouter();
  const initialServiceParam = getQueryParam('service') || getQueryParam('industry');

  const [mode, setMode] = useState<'book' | 'manage'>('book');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState<string>(() => {
    if (initialServiceParam && SERVICE_OPTIONS.includes(initialServiceParam)) return initialServiceParam;
    if (initialServiceParam) return 'General Technology Consultation';
    return SERVICES[0].title;
  });
  const [description, setDescription] = useState(() =>
    initialServiceParam && !SERVICE_OPTIONS.includes(initialServiceParam)
      ? `Inquiry regarding ${initialServiceParam}: `
      : '',
  );
  const [date, setDate] = useState(getNextWeekdayDate);
  const [timezone, setTimezone] = useState('Asia/Kolkata');
  const [selectedSlotUtc, setSelectedSlotUtc] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot anti-spam field

  const [slots, setSlots] = useState<SlotItem[]>([]);
  const [isWeekend, setIsWeekend] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotError, setSlotError] = useState('');
  const [integrations, setIntegrations] = useState<IntegrationStatus | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  // Manage existing booking state
  const [lookupRef, setLookupRef] = useState('');
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [managedBooking, setManagedBooking] = useState<BookingReceipt | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState(getNextWeekdayDate);
  const [rescheduleSlots, setRescheduleSlots] = useState<SlotItem[]>([]);
  const [rescheduleSlotUtc, setRescheduleSlotUtc] = useState('');
  const [manageMessage, setManageMessage] = useState('');

  const fetchSlots = useCallback(async (targetDate: string, targetTz: string, setter: (items: SlotItem[]) => void, setWeekend?: (w: boolean) => void) => {
    if (!targetDate) return;
    setLoadingSlots(true);
    setSlotError('');
    try {
      const resp = await fetch(`/api/availability?date=${encodeURIComponent(targetDate)}&tz=${encodeURIComponent(targetTz)}`);
      const data = await resp.json();
      if (!resp.ok) {
        setSlotError(data.error || 'Could not load available slots.');
        setter([]);
        return;
      }
      setter(Array.isArray(data.slots) ? data.slots : []);
      if (setWeekend) setWeekend(Boolean(data.isWeekend));
      if (data.integrations) setIntegrations(data.integrations);
    } catch {
      setSlotError('Unable to reach the scheduling server. Please retry.');
      setter([]);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    setSelectedSlotUtc('');
    fetchSlots(date, timezone, setSlots, setIsWeekend);
  }, [date, timezone, fetchSlots]);

  useEffect(() => {
    if (managedBooking && managedBooking.status === 'confirmed') {
      setRescheduleSlotUtc('');
      fetchSlots(rescheduleDate, managedBooking.timezone || timezone, setRescheduleSlots);
    }
  }, [managedBooking, rescheduleDate, timezone, fetchSlots]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (name.trim().length < 2) return setSubmitError('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setSubmitError('Please enter a valid business email address.');
    if (phone.replace(/\D/g, '').length < 6) return setSubmitError('Please enter a valid phone number.');
    if (description.trim().length < 10) return setSubmitError('Please provide a brief project description (at least 10 characters).');
    if (!selectedSlotUtc) return setSubmitError('Please select an available consultation time slot.');

    setSubmitting(true);
    try {
      const resp = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name,
          email,
          countryCode,
          phone,
          company,
          service,
          description,
          date,
          slotUtc: selectedSlotUtc,
          timezone,
          website,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setSubmitError(data.error || 'Could not complete booking.');
        if (resp.status === 409) {
          fetchSlots(date, timezone, setSlots, setIsWeekend);
          setSelectedSlotUtc('');
        }
        return;
      }
      setReceipt(data.booking);
      setLookupRef(data.booking.reference);
      setLookupEmail(data.booking.email);
      fetchSlots(date, timezone, setSlots, setIsWeekend);
    } catch {
      setSubmitError('Network error while saving booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    setManageMessage('');
    setManagedBooking(null);
    setLookupLoading(true);
    try {
      const resp = await fetch(
        `/api/bookings/${encodeURIComponent(lookupRef.trim().toUpperCase())}?email=${encodeURIComponent(lookupEmail.trim().toLowerCase())}`,
      );
      const data = await resp.json();
      if (!resp.ok) {
        setLookupError(data.error || 'Booking not found.');
        return;
      }
      setManagedBooking(data.booking);
    } catch {
      setLookupError('Unable to reach the booking server.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!managedBooking) return;
    setLookupError('');
    setManageMessage('');
    try {
      const resp = await fetch(`/api/bookings/${encodeURIComponent(managedBooking.reference)}/cancel`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: managedBooking.email}),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setLookupError(data.error || 'Could not cancel booking.');
        return;
      }
      setManagedBooking({...managedBooking, status: 'cancelled'});
      setManageMessage('Consultation cancelled. The time slot has been released immediately.');
      fetchSlots(date, timezone, setSlots, setIsWeekend);
    } catch {
      setLookupError('Network error while cancelling booking.');
    }
  };

  const handleReschedule = async () => {
    if (!managedBooking || !rescheduleSlotUtc) {
      setLookupError('Select an available new time slot first.');
      return;
    }
    setLookupError('');
    setManageMessage('');
    try {
      const resp = await fetch(`/api/bookings/${encodeURIComponent(managedBooking.reference)}/reschedule`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          email: managedBooking.email,
          date: rescheduleDate,
          slotUtc: rescheduleSlotUtc,
          timezone: managedBooking.timezone || timezone,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setLookupError(data.error || 'Could not reschedule booking.');
        return;
      }
      setManagedBooking(data.booking);
      setRescheduleSlotUtc('');
      setManageMessage(`Rescheduled to ${data.booking.date} at ${data.booking.slotLabel}.`);
      fetchSlots(date, timezone, setSlots, setIsWeekend);
    } catch {
      setLookupError('Network error while rescheduling booking.');
    }
  };

  const todayMin = new Date().toISOString().split('T')[0];

  return (
    <>
      <SEOHead
        title="Book a Consultation | Yaa Creations"
        description="Schedule a technical consultation with Yaa Creations across India, Singapore, and Canada time zones. View live slot availability, reschedule, or cancel bookings."
        path="/consultation"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Book a Consultation', path: '/consultation'},
        ]}
      />

      <section className="bg-white border-b border-[#DFE2E9] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="font-mono text-[12px] text-[#B85D00]">Consultation Scheduling</p>
          <h1 className="font-display text-[clamp(2rem,3.8vw,3.1rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#080131] max-w-3xl">
            Schedule a consultation with our engineering team.
          </h1>
          <p className="text-[15.5px] leading-relaxed text-[#4A5162] max-w-2xl">
            Choose an available weekday slot aligned to your time zone. Bookings prevent double reservations on the server and include a reference code for rescheduling or cancellation.
          </p>

          <div role="tablist" aria-label="Booking actions" className="pt-4 flex gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'book'}
              onClick={() => setMode('book')}
              className={`px-4 py-2 text-[13.5px] font-semibold border transition-colors ${
                mode === 'book'
                  ? 'bg-[#080131] text-white border-[#080131]'
                  : 'bg-white text-[#4A5162] border-[#DFE2E9] hover:border-[#080131]'
              }`}
            >
              Book New Slot
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'manage'}
              onClick={() => setMode('manage')}
              className={`px-4 py-2 text-[13.5px] font-semibold border transition-colors ${
                mode === 'manage'
                  ? 'bg-[#080131] text-white border-[#080131]'
                  : 'bg-white text-[#4A5162] border-[#DFE2E9] hover:border-[#080131]'
              }`}
            >
              Manage Existing Booking
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F7F9] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main panel */}
          <div className="lg:col-span-8">
            {mode === 'book' && receipt && (
              <div className="bg-white border border-[#DFE2E9] p-8 sm:p-10 space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#B85D00] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="font-display text-[24px] font-bold text-[#080131]">Consultation Slot Reserved</h2>
                    <p className="text-[14.5px] text-[#4A5162]">
                      Your booking request has been securely recorded in the scheduling store and locked against double booking.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#ECEEF2] text-[14px]">
                  <div>
                    <dt className="font-mono text-[11.5px] text-[#52596A] mb-1">Reference Code</dt>
                    <dd className="font-mono text-[16px] font-medium text-[#080131] tabular-nums">{receipt.reference}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11.5px] text-[#52596A] mb-1">Status</dt>
                    <dd className="font-semibold text-[#080131]">Reserved (server-stored)</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11.5px] text-[#52596A] mb-1">Date &amp; Time</dt>
                    <dd className="text-[#080131] font-medium tabular-nums">
                      {receipt.date} · {receipt.slotLabel} ({receipt.timezone})
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11.5px] text-[#52596A] mb-1">Topic / Service</dt>
                    <dd className="text-[#080131] font-medium">{receipt.service}</dd>
                  </div>
                </dl>

                {(receipt.calendarSync === 'pending_setup' || receipt.emailNotification === 'pending_setup') && (
                  <div className="border border-[#DFE2E9] bg-[#F6F7F9] p-4 text-[13px] leading-relaxed text-[#4A5162]">
                    <strong className="text-[#080131]">External integration notice:</strong> This deployment stores bookings securely on the server, but{' '}
                    {receipt.calendarSync === 'pending_setup' ? 'Google Calendar sync' : ''}
                    {receipt.calendarSync === 'pending_setup' && receipt.emailNotification === 'pending_setup' ? ' and ' : ''}
                    {receipt.emailNotification === 'pending_setup' ? 'SMTP email confirmations' : ''} require environment credentials before automated invites or emails are dispatched. Save your reference code above to reschedule or cancel.
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setMode('manage')}
                    className="px-5 py-2.5 text-[13.5px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] transition-colors"
                  >
                    Reschedule or Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setSelectedSlotUtc('');
                    }}
                    className="px-5 py-2.5 text-[13.5px] font-semibold text-[#080131] border border-[#DFE2E9] hover:bg-[#F6F7F9] transition-colors"
                  >
                    Book Another Slot
                  </button>
                </div>
              </div>
            )}

            {mode === 'book' && !receipt && (
              <form onSubmit={handleSubmit} noValidate className="bg-white border border-[#DFE2E9] p-8 sm:p-10 space-y-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label htmlFor="bk-name" className="block text-[13px] font-semibold text-[#080131]">
                      Full Name <span className="text-[#B85D00]">*</span>
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none bg-white"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="bk-email" className="block text-[13px] font-semibold text-[#080131]">
                      Business Email <span className="text-[#B85D00]">*</span>
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none bg-white"
                      placeholder="you@company.com"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="bk-phone" className="block text-[13px] font-semibold text-[#080131]">
                      Phone Number <span className="text-[#B85D00]">*</span>
                    </label>
                    <div className="flex">
                      <select
                        aria-label="Country code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="px-2.5 py-2.5 text-[14px] border border-r-0 border-[#DFE2E9] bg-[#F6F7F9] font-mono tabular-nums"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      <input
                        id="bk-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none bg-white tabular-nums"
                        placeholder="90801 85828"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="bk-company" className="block text-[13px] font-semibold text-[#080131]">
                      Company Name
                    </label>
                    <input
                      id="bk-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none bg-white"
                      placeholder="Organization name"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="bk-service" className="block text-[13px] font-semibold text-[#080131]">
                    Service Interested In <span className="text-[#B85D00]">*</span>
                  </label>
                  <select
                    id="bk-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none bg-white"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="bk-desc" className="block text-[13px] font-semibold text-[#080131]">
                    Brief Project Description <span className="text-[#B85D00]">*</span>
                  </label>
                  <textarea
                    id="bk-desc"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none bg-white"
                    placeholder="Share your goals, operational challenges, or preferred timeline."
                  />
                </div>

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="bk-website">Website</label>
                  <input id="bk-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                </div>

                {/* Date, timezone & live slot picker */}
                <div className="pt-6 border-t border-[#ECEEF2] space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label htmlFor="bk-date" className="block text-[13px] font-semibold text-[#080131]">
                        Preferred Consultation Date <span className="text-[#B85D00]">*</span>
                      </label>
                      <input
                        id="bk-date"
                        type="date"
                        min={todayMin}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none bg-white tabular-nums"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="bk-tz" className="block text-[13px] font-semibold text-[#080131]">
                        Your Time Zone
                      </label>
                      <select
                        id="bk-tz"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none bg-white"
                      >
                        {TIMEZONES.map((tz) => (
                          <option key={tz.value} value={tz.value}>{tz.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-semibold text-[#080131] inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#B85D00]" />
                        <span>Available Time Slots</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => fetchSlots(date, timezone, setSlots, setIsWeekend)}
                        className="text-[12px] text-[#52596A] hover:text-[#080131] inline-flex items-center gap-1"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Refresh</span>
                      </button>
                    </div>

                    {loadingSlots && <p className="text-[13.5px] text-[#52596A]">Checking live availability…</p>}
                    {slotError && <p className="text-[13.5px] text-red-700">{slotError}</p>}
                    {!loadingSlots && isWeekend && (
                      <p className="text-[13.5px] text-[#52596A] border border-[#DFE2E9] bg-[#F6F7F9] p-4">
                        Consultations are scheduled Monday through Friday. Please select a weekday date.
                      </p>
                    )}

                    {!loadingSlots && !isWeekend && slots.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {slots.map((slot) => {
                          const selected = selectedSlotUtc === slot.slotUtc;
                          return (
                            <button
                              key={slot.slotUtc}
                              type="button"
                              disabled={!slot.available}
                              onClick={() => setSelectedSlotUtc(slot.slotUtc)}
                              className={`p-3 border text-left transition-colors tabular-nums ${
                                !slot.available
                                  ? 'border-[#ECEEF2] bg-[#F6F7F9] text-[#8E95A5] cursor-not-allowed line-through'
                                  : selected
                                    ? 'border-[#FF8E01] bg-[#FF8E01] text-[#080131]'
                                    : 'border-[#DFE2E9] bg-white text-[#080131] hover:border-[#080131]'
                              }`}
                            >
                              <div className="font-mono text-[13px] font-medium">{slot.label}</div>
                              <div className={`text-[11px] mt-0.5 ${selected ? 'text-[#080131]/80' : 'text-[#52596A]'}`}>
                                {slot.reason === 'booked' ? 'Reserved' : slot.reason === 'past' ? 'Unavailable' : `${slot.istLabel} IST`}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {submitError && (
                  <div role="alert" className="flex items-start gap-2.5 border border-red-200 bg-red-50 p-4 text-[13.5px] text-red-800">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-8 py-3.5 text-[14px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'Reserving slot…' : 'Confirm Consultation Booking'}
                </button>
              </form>
            )}

            {mode === 'manage' && (
              <div className="bg-white border border-[#DFE2E9] p-8 sm:p-10 space-y-7">
                <form onSubmit={handleLookup} className="space-y-5">
                  <h2 className="font-display text-[22px] font-bold text-[#080131]">Find Your Consultation</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="mg-ref" className="block text-[13px] font-semibold text-[#080131]">
                        Booking Reference
                      </label>
                      <input
                        id="mg-ref"
                        type="text"
                        required
                        value={lookupRef}
                        onChange={(e) => setLookupRef(e.target.value)}
                        placeholder="YAA-A1B2C3"
                        className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] font-mono uppercase focus:border-[#FF8E01] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="mg-email" className="block text-[13px] font-semibold text-[#080131]">
                        Booking Email
                      </label>
                      <input
                        id="mg-email"
                        type="email"
                        required
                        value={lookupEmail}
                        onChange={(e) => setLookupEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 text-[14.5px] border border-[#DFE2E9] focus:border-[#FF8E01] focus:outline-none"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={lookupLoading}
                    className="px-6 py-2.5 text-[13.5px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] transition-colors"
                  >
                    {lookupLoading ? 'Looking up…' : 'Look Up Booking'}
                  </button>
                </form>

                {lookupError && (
                  <p role="alert" className="text-[13.5px] text-red-700 border border-red-200 bg-red-50 p-3.5">
                    {lookupError}
                  </p>
                )}
                {manageMessage && (
                  <p className="text-[13.5px] text-[#080131] border border-[#DFE2E9] bg-[#FFF5E6] p-3.5">{manageMessage}</p>
                )}

                {managedBooking && (
                  <div className="pt-6 border-t border-[#ECEEF2] space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                      <div>
                        <span className="font-mono text-[11px] text-[#52596A] block">Reference</span>
                        <span className="font-mono font-medium text-[#080131]">{managedBooking.reference}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] text-[#52596A] block">Status</span>
                        <span className="font-semibold text-[#080131] capitalize">{managedBooking.status}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] text-[#52596A] block">Current Slot</span>
                        <span className="tabular-nums text-[#080131]">
                          {managedBooking.date} · {managedBooking.slotLabel} ({managedBooking.timezone})
                        </span>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] text-[#52596A] block">Service</span>
                        <span className="text-[#080131]">{managedBooking.service}</span>
                      </div>
                    </div>

                    {managedBooking.status === 'confirmed' && (
                      <div className="space-y-4 pt-4 border-t border-[#ECEEF2]">
                        <h3 className="font-display text-[16px] font-bold text-[#080131]">Reschedule to Another Slot</h3>
                        <input
                          type="date"
                          min={todayMin}
                          value={rescheduleDate}
                          onChange={(e) => setRescheduleDate(e.target.value)}
                          className="px-3.5 py-2 border border-[#DFE2E9] text-[14px] tabular-nums"
                        />
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {rescheduleSlots.map((slot) => (
                            <button
                              key={slot.slotUtc}
                              type="button"
                              disabled={!slot.available}
                              onClick={() => setRescheduleSlotUtc(slot.slotUtc)}
                              className={`px-3 py-2 text-[12.5px] font-mono border tabular-nums ${
                                !slot.available
                                  ? 'bg-[#F6F7F9] text-[#8E95A5] cursor-not-allowed line-through'
                                  : rescheduleSlotUtc === slot.slotUtc
                                    ? 'bg-[#FF8E01] text-[#080131] border-[#FF8E01]'
                                    : 'bg-white text-[#080131] border-[#DFE2E9] hover:border-[#080131]'
                              }`}
                            >
                              {slot.label}
                            </button>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-3 pt-2">
                          <button
                            type="button"
                            onClick={handleReschedule}
                            className="px-5 py-2.5 text-[13.5px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131]"
                          >
                            Save New Time
                          </button>
                          <button
                            type="button"
                            onClick={handleCancel}
                            className="px-5 py-2.5 text-[13.5px] font-semibold text-red-700 border border-red-200 hover:bg-red-50"
                          >
                            Cancel Consultation
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right sidebar: Integration Status & Direct Contacts */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#DFE2E9] p-7 space-y-4">
              <div className="flex items-center gap-2 text-[#080131]">
                <Calendar className="w-4 h-4 text-[#B85D00]" />
                <h2 className="font-display text-[16px] font-bold">Integration Status</h2>
              </div>
              <dl className="space-y-3 text-[13px]">
                <div className="flex justify-between gap-3 pb-2.5 border-b border-[#ECEEF2]">
                  <dt className="text-[#52596A]">Slot Storage &amp; Locking</dt>
                  <dd className="font-semibold text-[#080131]">Active</dd>
                </div>
                <div className="flex justify-between gap-3 pb-2.5 border-b border-[#ECEEF2]">
                  <dt className="text-[#52596A]">Google Calendar API</dt>
                  <dd className="font-medium text-[#52596A]">
                    {integrations?.googleCalendarConfigured ? 'Connected' : 'Credentials required'}
                  </dd>
                </div>
                <div className="flex justify-between gap-3 pb-2.5 border-b border-[#ECEEF2]">
                  <dt className="text-[#52596A]">Email Notifications</dt>
                  <dd className="font-medium text-[#52596A]">
                    {integrations?.emailConfigured ? 'Connected' : 'SMTP config required'}
                  </dd>
                </div>
              </dl>
              <p className="text-[12px] leading-relaxed text-[#52596A]">
                To enable automated calendar invites or confirmation emails, configure <code className="font-mono text-[#080131]">GOOGLE_CALENDAR_ID</code>, service-account keys, or SMTP variables on the server as documented in <code className="font-mono text-[#080131]">.env.example</code>.
              </p>
              {integrations?.calendlyUrl && (
                <a
                  href={integrations.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center px-4 py-2.5 text-[13px] font-semibold border border-[#080131] text-[#080131] hover:bg-[#080131] hover:text-white transition-colors"
                >
                  Open Calendly Instead
                </a>
              )}
            </div>

            <div className="bg-[#080131] text-white p-7 space-y-4">
              <h2 className="font-display text-[17px] font-bold">Direct Consultation Desks</h2>
              <div className="space-y-3 text-[13px] text-white/75 tabular-nums">
                <div>
                  <span className="text-white font-semibold block">India (Rasipuram HQ)</span>
                  {COMPANY.phones.india} · {COMPANY.email.info}
                </div>
                <div>
                  <span className="text-white font-semibold block">Singapore Sales</span>
                  {COMPANY.phones.singapore} · {COMPANY.email.sales}
                </div>
                <div>
                  <span className="text-white font-semibold block">Canada Sales</span>
                  {COMPANY.phones.canada} · {COMPANY.email.sales}
                </div>
              </div>
              <Link to="/contact" className="inline-block text-[13px] font-semibold text-[#FFB14D] hover:text-white pt-2">
                View offices &amp; map →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
