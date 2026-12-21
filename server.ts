import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import {createServer as createViteServer} from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Confined server-side data store for bookings and inquiries
const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

interface BookingRecord {
  id: string;
  reference: string;
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  company: string;
  service: string;
  description: string;
  date: string;
  slotUtc: string;
  slotLabel: string;
  timezone: string;
  status: 'confirmed' | 'cancelled' | 'rescheduled';
  createdAt: string;
  updatedAt: string;
  calendarSync: 'configured' | 'pending_setup';
  emailNotification: 'configured' | 'pending_setup';
}

interface InquiryRecord {
  id: string;
  reference: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  createdAt: string;
  emailNotification: 'configured' | 'pending_setup';
}

interface StoreData {
  bookings: BookingRecord[];
  inquiries: InquiryRecord[];
}

// Base consultation slots in IST (UTC+05:30) covering India, Singapore & Canada overlap
const BASE_SLOTS_IST: Array<{id: string; hourIST: number; minuteIST: number}> = [
  {id: '09:30', hourIST: 9, minuteIST: 30},
  {id: '11:00', hourIST: 11, minuteIST: 0},
  {id: '12:30', hourIST: 12, minuteIST: 30},
  {id: '14:30', hourIST: 14, minuteIST: 30},
  {id: '16:00', hourIST: 16, minuteIST: 0},
  {id: '17:30', hourIST: 17, minuteIST: 30},
  {id: '19:00', hourIST: 19, minuteIST: 0},
  {id: '20:30', hourIST: 20, minuteIST: 30},
];

const ALLOWED_TIMEZONES = new Set([
  'Asia/Kolkata',
  'Asia/Singapore',
  'America/Toronto',
  'America/Vancouver',
  'UTC',
  'Europe/London',
  'America/New_York',
  'America/Los_Angeles',
  'Asia/Dubai',
]);

const STATIC_ROUTES = [
  '/',
  '/about',
  '/services',
  '/services/custom-software-development',
  '/services/ai-machine-learning',
  '/services/agentic-ai-solutions',
  '/services/web-application-development',
  '/services/mobile-app-development',
  '/services/ui-ux-design',
  '/services/digital-transformation',
  '/services/staff-augmentation',
  '/services/maintenance-support',
  '/industries',
  '/products',
  '/case-studies',
  '/case-studies/healthcare-teleconsultation-blueprint',
  '/case-studies/workforce-attendance-ai-blueprint',
  '/case-studies/banking-document-automation-blueprint',
  '/case-studies/retail-omnichannel-commerce-blueprint',
  '/case-studies/manufacturing-mes-visibility-blueprint',
  '/case-studies/enterprise-legacy-modernization-blueprint',
  '/insights',
  '/insights/architecting-agentic-ai-workflows-for-operations',
  '/insights/custom-software-vs-off-the-shelf-decision-framework',
  '/insights/practical-ai-adoption-for-mid-market-enterprises',
  '/insights/modernizing-healthcare-patient-access-platforms',
  '/insights/designing-resilient-web-and-mobile-architectures',
  '/insights/digital-transformation-without-operational-disruption',
  '/consultation',
  '/contact',
  '/privacy-policy',
  '/terms',
];

function ensureStore(): StoreData {
  if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid store path configuration');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  if (!fs.existsSync(STORE_PATH)) {
    const empty: StoreData = {bookings: [], inquiries: []};
    fs.writeFileSync(STORE_PATH, JSON.stringify(empty, null, 2), 'utf8');
    return empty;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return {bookings: [], inquiries: []};
  }
}

function saveStore(data: StoreData): void {
  if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid store path configuration');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  const tmpPath = path.resolve(DATA_DIR, `store.${process.pid}.tmp`);
  if (!tmpPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp store path');
  }
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

// Serialize mutations to prevent race-condition double bookings
let mutationChain: Promise<unknown> = Promise.resolve();
function withStoreLock<T>(fn: (store: StoreData) => T): Promise<T> {
  const run = mutationChain.then(() => {
    const store = ensureStore();
    const result = fn(store);
    saveStore(store);
    return result;
  });
  mutationChain = run.catch(() => {});
  return run;
}

function getIntegrationStatus() {
  const googleCalendarConfigured = Boolean(
    process.env.GOOGLE_CALENDAR_ID?.trim() &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() &&
      process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim(),
  );
  const rawCalendly = process.env.CALENDLY_SCHEDULING_URL?.trim() || '';
  let calendlyUrl: string | null = null;
  if (rawCalendly) {
    try {
      const parsed = new URL(rawCalendly);
      if (parsed.protocol === 'https:') {
        calendlyUrl = parsed.toString();
      }
    } catch {
      calendlyUrl = null;
    }
  }
  const emailConfigured = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim() &&
      process.env.NOTIFICATION_FROM_EMAIL?.trim(),
  );
  return {
    googleCalendarConfigured,
    calendlyConfigured: Boolean(calendlyUrl),
    calendlyUrl,
    emailConfigured,
  };
}

function isValidDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function isWeekendDate(dateStr: string): boolean {
  const [y, m, d] = dateStr.split('-').map(Number);
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return day === 0 || day === 6;
}

function istSlotToUtcIso(dateStr: string, hourIST: number, minuteIST: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const istMs = Date.UTC(y, m - 1, d, hourIST, minuteIST, 0, 0);
  const utcMs = istMs - 5.5 * 60 * 60 * 1000;
  return new Date(utcMs).toISOString();
}

function formatSlotInTimezone(utcIso: string, tz: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: tz,
    }).format(new Date(utcIso));
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(new Date(utcIso));
  }
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 6 && digits.length <= 15;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function makeReference(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

// Simple per-IP rate limiter for public forms
const rateBuckets = new Map<string, {count: number; resetAt: number}>();
function createRateLimiter(limit: number, windowMs: number) {
  return (req: express.Request, res: express.Response, next: express.NextFunction): void => {
    const now = Date.now();
    if (rateBuckets.size > 500) {
      for (const [k, v] of rateBuckets.entries()) {
        if (v.resetAt <= now) rateBuckets.delete(k);
      }
    }
    const forwarded = req.headers['x-forwarded-for'];
    const ip = (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : req.socket.remoteAddress) || 'unknown';
    const key = `${req.path}:${ip}`;
    const existing = rateBuckets.get(key);
    if (!existing || existing.resetAt <= now) {
      rateBuckets.set(key, {count: 1, resetAt: now + windowMs});
      next();
      return;
    }
    if (existing.count >= limit) {
      res.status(429).json({error: 'Too many requests. Please wait a few minutes and try again.'});
      return;
    }
    existing.count += 1;
    next();
  };
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({limit: '64kb'}));

  // Security headers compatible with iframe preview
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  // Dynamic robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = (process.env.APP_URL?.trim() || `${req.protocol}://${req.get('host')}`).replace(/\/+$/, '');
    const content = `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
    res.type('text/plain').send(content);
  });

  // Dynamic sitemap.xml
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL?.trim() || `${req.protocol}://${req.get('host')}`).replace(/\/+$/, '');
    const today = new Date().toISOString().split('T')[0];
    const entries = STATIC_ROUTES.map((route) => {
      const priority = route === '/' ? '1.0' : route.startsWith('/services/') ? '0.9' : route === '/consultation' || route === '/products' ? '0.9' : '0.8';
      const freq = route === '/' || route === '/insights' ? 'weekly' : 'monthly';
      return `  <url>\n    <loc>${escapeXml(baseUrl + route)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    }).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
    res.type('application/xml').send(xml);
  });

  // Integration readiness & availability endpoint
  app.get('/api/integrations/status', (_req, res) => {
    res.json(getIntegrationStatus());
  });

  app.get('/api/availability', (req, res) => {
    const dateStr = sanitizeText(req.query.date, 10);
    const tzInput = sanitizeText(req.query.tz, 64);
    const tz = ALLOWED_TIMEZONES.has(tzInput) ? tzInput : 'Asia/Kolkata';

    if (!isValidDateString(dateStr)) {
      res.status(400).json({error: 'Please select a valid date in YYYY-MM-DD format.'});
      return;
    }

    const nowMs = Date.now();
    const minLeadMs = nowMs + 60 * 60 * 1000; // 1-hour minimum booking notice
    const isWeekend = isWeekendDate(dateStr);
    const store = ensureStore();
    const bookedUtc = new Set(
      store.bookings.filter((b) => b.status === 'confirmed' && b.date === dateStr).map((b) => b.slotUtc),
    );

    const slots = isWeekend
      ? []
      : BASE_SLOTS_IST.map((slot) => {
          const slotUtc = istSlotToUtcIso(dateStr, slot.hourIST, slot.minuteIST);
          const slotMs = new Date(slotUtc).getTime();
          const isPast = slotMs < minLeadMs;
          const isBooked = bookedUtc.has(slotUtc);
          return {
            id: slot.id,
            slotUtc,
            label: formatSlotInTimezone(slotUtc, tz),
            istLabel: formatSlotInTimezone(slotUtc, 'Asia/Kolkata'),
            available: !isPast && !isBooked,
            reason: isPast ? 'past' : isBooked ? 'booked' : null,
          };
        });

    res.json({
      date: dateStr,
      timezone: tz,
      isWeekend,
      slots,
      integrations: getIntegrationStatus(),
    });
  });

  // Create consultation booking with atomic double-booking protection
  app.post('/api/bookings', createRateLimiter(12, 15 * 60 * 1000), async (req, res) => {
    const body = req.body as Record<string, unknown>;
    if (sanitizeText(body.website, 200)) {
      // Honeypot triggered: silently accept without storing
      res.status(200).json({ok: true, ignored: true});
      return;
    }

    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const countryCode = sanitizeText(body.countryCode, 10) || '+91';
    const phone = sanitizeText(body.phone, 24);
    const company = sanitizeText(body.company, 140);
    const service = sanitizeText(body.service, 120);
    const description = sanitizeText(body.description, 2000);
    const date = sanitizeText(body.date, 10);
    const slotUtc = sanitizeText(body.slotUtc, 40);
    const tzInput = sanitizeText(body.timezone, 64);
    const timezone = ALLOWED_TIMEZONES.has(tzInput) ? tzInput : 'Asia/Kolkata';

    if (name.length < 2) {
      res.status(400).json({error: 'Please enter your full name.'});
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({error: 'Please enter a valid business email address.'});
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({error: 'Please enter a valid phone number.'});
      return;
    }
    if (!service) {
      res.status(400).json({error: 'Please select the service you are interested in.'});
      return;
    }
    if (description.length < 10) {
      res.status(400).json({error: 'Please share a brief project description (at least 10 characters).'});
      return;
    }
    if (!isValidDateString(date) || isWeekendDate(date)) {
      res.status(400).json({error: 'Please choose an available weekday date.'});
      return;
    }

    const validSlotSet = new Set(BASE_SLOTS_IST.map((s) => istSlotToUtcIso(date, s.hourIST, s.minuteIST)));
    if (!validSlotSet.has(slotUtc)) {
      res.status(400).json({error: 'The selected time slot is not valid for the chosen date.'});
      return;
    }
    if (new Date(slotUtc).getTime() < Date.now() + 60 * 60 * 1000) {
      res.status(400).json({error: 'Please select a slot at least 1 hour from now.'});
      return;
    }

    const integrations = getIntegrationStatus();

    try {
      const booking = await withStoreLock((store) => {
        const conflict = store.bookings.find((b) => b.status === 'confirmed' && b.slotUtc === slotUtc);
        if (conflict) {
          throw new Error('SLOT_TAKEN');
        }
        const nowIso = new Date().toISOString();
        const record: BookingRecord = {
          id: crypto.randomUUID(),
          reference: makeReference('YAA'),
          name,
          email,
          phone,
          countryCode,
          company,
          service,
          description,
          date,
          slotUtc,
          slotLabel: formatSlotInTimezone(slotUtc, timezone),
          timezone,
          status: 'confirmed',
          createdAt: nowIso,
          updatedAt: nowIso,
          calendarSync: integrations.googleCalendarConfigured ? 'configured' : 'pending_setup',
          emailNotification: integrations.emailConfigured ? 'configured' : 'pending_setup',
        };
        store.bookings.push(record);
        return record;
      });

      res.status(201).json({
        booking: {
          reference: booking.reference,
          name: booking.name,
          email: booking.email,
          company: booking.company,
          service: booking.service,
          date: booking.date,
          slotUtc: booking.slotUtc,
          slotLabel: booking.slotLabel,
          timezone: booking.timezone,
          status: booking.status,
          calendarSync: booking.calendarSync,
          emailNotification: booking.emailNotification,
        },
        integrations,
      });
    } catch (err) {
      if (err instanceof Error && err.message === 'SLOT_TAKEN') {
        res.status(409).json({error: 'That time slot was just reserved. Please pick another available slot.'});
        return;
      }
      res.status(500).json({error: 'Could not save your booking right now. Please try again.'});
    }
  });

  // Lookup a booking by reference + email
  app.get('/api/bookings/:reference', (req, res) => {
    const reference = sanitizeText(req.params.reference, 20).toUpperCase();
    const email = sanitizeText(req.query.email, 254).toLowerCase();
    if (!/^YAA-[A-F0-9]{6}$/.test(reference) || !isValidEmail(email)) {
      res.status(400).json({error: 'Enter a valid booking reference (e.g., YAA-A1B2C3) and booking email.'});
      return;
    }
    const store = ensureStore();
    const booking = store.bookings.find((b) => b.reference === reference && b.email === email);
    if (!booking) {
      res.status(404).json({error: 'No matching consultation booking was found for that reference and email.'});
      return;
    }
    res.json({
      booking: {
        reference: booking.reference,
        name: booking.name,
        email: booking.email,
        company: booking.company,
        service: booking.service,
        date: booking.date,
        slotUtc: booking.slotUtc,
        slotLabel: booking.slotLabel,
        timezone: booking.timezone,
        status: booking.status,
        calendarSync: booking.calendarSync,
        emailNotification: booking.emailNotification,
      },
    });
  });

  // Cancel booking
  app.post('/api/bookings/:reference/cancel', createRateLimiter(15, 15 * 60 * 1000), async (req, res) => {
    const reference = sanitizeText(req.params.reference, 20).toUpperCase();
    const body = req.body as Record<string, unknown>;
    const email = sanitizeText(body.email, 254).toLowerCase();
    if (!/^YAA-[A-F0-9]{6}$/.test(reference) || !isValidEmail(email)) {
      res.status(400).json({error: 'Valid reference code and booking email are required.'});
      return;
    }
    try {
      const updated = await withStoreLock((store) => {
        const booking = store.bookings.find((b) => b.reference === reference && b.email === email);
        if (!booking) throw new Error('NOT_FOUND');
        booking.status = 'cancelled';
        booking.updatedAt = new Date().toISOString();
        return booking;
      });
      res.json({
        booking: {
          reference: updated.reference,
          status: updated.status,
          date: updated.date,
          slotLabel: updated.slotLabel,
        },
      });
    } catch {
      res.status(404).json({error: 'Booking not found or already removed.'});
    }
  });

  // Reschedule booking
  app.post('/api/bookings/:reference/reschedule', createRateLimiter(15, 15 * 60 * 1000), async (req, res) => {
    const reference = sanitizeText(req.params.reference, 20).toUpperCase();
    const body = req.body as Record<string, unknown>;
    const email = sanitizeText(body.email, 254).toLowerCase();
    const date = sanitizeText(body.date, 10);
    const slotUtc = sanitizeText(body.slotUtc, 40);
    const tzInput = sanitizeText(body.timezone, 64);
    const timezone = ALLOWED_TIMEZONES.has(tzInput) ? tzInput : 'Asia/Kolkata';

    if (!/^YAA-[A-F0-9]{6}$/.test(reference) || !isValidEmail(email)) {
      res.status(400).json({error: 'Valid reference code and booking email are required.'});
      return;
    }
    if (!isValidDateString(date) || isWeekendDate(date)) {
      res.status(400).json({error: 'Please choose an available weekday date.'});
      return;
    }
    const validSlotSet = new Set(BASE_SLOTS_IST.map((s) => istSlotToUtcIso(date, s.hourIST, s.minuteIST)));
    if (!validSlotSet.has(slotUtc) || new Date(slotUtc).getTime() < Date.now() + 60 * 60 * 1000) {
      res.status(400).json({error: 'Please select a valid upcoming time slot.'});
      return;
    }

    try {
      const updated = await withStoreLock((store) => {
        const booking = store.bookings.find((b) => b.reference === reference && b.email === email);
        if (!booking) throw new Error('NOT_FOUND');
        const conflict = store.bookings.find(
          (b) => b.status === 'confirmed' && b.slotUtc === slotUtc && b.reference !== reference,
        );
        if (conflict) throw new Error('SLOT_TAKEN');
        booking.date = date;
        booking.slotUtc = slotUtc;
        booking.timezone = timezone;
        booking.slotLabel = formatSlotInTimezone(slotUtc, timezone);
        booking.status = 'confirmed';
        booking.updatedAt = new Date().toISOString();
        return booking;
      });
      res.json({
        booking: {
          reference: updated.reference,
          name: updated.name,
          email: updated.email,
          company: updated.company,
          service: updated.service,
          date: updated.date,
          slotUtc: updated.slotUtc,
          slotLabel: updated.slotLabel,
          timezone: updated.timezone,
          status: updated.status,
          calendarSync: updated.calendarSync,
          emailNotification: updated.emailNotification,
        },
      });
    } catch (err) {
      if (err instanceof Error && err.message === 'SLOT_TAKEN') {
        res.status(409).json({error: 'That time slot is already reserved. Please pick another.'});
        return;
      }
      res.status(404).json({error: 'No matching consultation booking was found.'});
    }
  });

  // Contact form inquiry endpoint
  app.post('/api/contact', createRateLimiter(12, 15 * 60 * 1000), async (req, res) => {
    const body = req.body as Record<string, unknown>;
    if (sanitizeText(body.website, 200)) {
      res.status(200).json({ok: true, ignored: true});
      return;
    }
    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 24);
    const company = sanitizeText(body.company, 140);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeText(body.message, 3000);

    if (name.length < 2) {
      res.status(400).json({error: 'Please enter your name.'});
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({error: 'Please enter a valid email address.'});
      return;
    }
    if (subject.length < 3) {
      res.status(400).json({error: 'Please enter a subject for your inquiry.'});
      return;
    }
    if (message.length < 15) {
      res.status(400).json({error: 'Please include at least 15 characters in your message.'});
      return;
    }

    const integrations = getIntegrationStatus();
    const inquiry = await withStoreLock((store) => {
      const record: InquiryRecord = {
        id: crypto.randomUUID(),
        reference: makeReference('INQ'),
        name,
        email,
        phone,
        company,
        subject,
        message,
        createdAt: new Date().toISOString(),
        emailNotification: integrations.emailConfigured ? 'configured' : 'pending_setup',
      };
      store.inquiries.push(record);
      return record;
    });

    res.status(201).json({
      inquiry: {
        reference: inquiry.reference,
        createdAt: inquiry.createdAt,
        emailNotification: inquiry.emailNotification,
      },
      integrations,
    });
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, {maxAge: '1h'}));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Yaa Creations server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
