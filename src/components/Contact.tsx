import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (form: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setPrepared(false);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildEmailBody = (form: FormValues) =>
    `Hi Hetvi,\n\n${form.message.trim()}\n\n—\n${form.name.trim()}\n${form.email.trim()}`;

  const buildMailtoHref = (form: FormValues = values) => {
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(buildEmailBody(form));
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildGmailComposeHref = (form: FormValues = values) => {
    const to = encodeURIComponent(PERSONAL_INFO.email);
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(buildEmailBody(form));
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPrepared(false);
      return;
    }

    const mailtoHref = buildMailtoHref(values);
    setPrepared(true);

    // Immediately redirect to the visitor's default email client with pre-filled details.
    window.location.href = mailtoHref;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PERSONAL_INFO.email}\nSubject: ${values.subject.trim()}\nFrom: ${values.name.trim()} <${values.email.trim()}>\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let’s build something"
          highlight="meaningful together."
          description="Open to opportunities, collaborations, and conversations across software development, artificial intelligence, UI/UX design, and frontend engineering."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct contact details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <div className="glass-surface rounded-3xl p-6 sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                Direct Contact
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                Hetvi Adhikar Bhamre
              </h3>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition hover:border-cyan-400/35">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex min-w-0 items-center gap-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                        Email
                      </span>
                      <span className="block truncate text-sm font-medium text-slate-100 hover:text-cyan-200">
                        {PERSONAL_INFO.email}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-cyan-400/40 hover:text-white"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition hover:border-blue-400/35"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                      Phone
                    </span>
                    <span className="block text-sm font-medium text-slate-100 hover:text-blue-200">
                      {PERSONAL_INFO.phoneDisplay}
                    </span>
                  </span>
                </a>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-6">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.035] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-violet-400/45 hover:bg-violet-500/10 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.035] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-blue-500/10 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass-surface rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-obsidian-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 ${
                      errors.name ? 'border-rose-400/60' : 'border-white/10'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-obsidian-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 ${
                      errors.email ? 'border-rose-400/60' : 'border-white/10'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Project inquiry, opportunity, or collaboration"
                  className={`w-full rounded-xl border bg-obsidian-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 ${
                    errors.subject ? 'border-rose-400/60' : 'border-white/10'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Tell me about what you'd like to discuss..."
                  className={`w-full resize-y rounded-xl border bg-obsidian-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 ${
                    errors.message ? 'border-rose-400/60' : 'border-white/10'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              {prepared && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-cyan-400/30 bg-cyan-500/[0.08] p-4 text-sm text-cyan-50"
                >
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-white">
                        Opening your email app with your draft…
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        Your message has been pre-filled in your default email app
                        (not sent automatically from this site). If your browser did
                        not open an email app, choose an option below:
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Open Email App
                        </a>
                        <a
                          href={buildGmailComposeHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-blue-400/35 bg-blue-500/15 px-3.5 py-2 text-xs font-semibold text-blue-100 transition hover:bg-blue-500/25 hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Open in Gmail (Web)
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-slate-100 transition hover:bg-white/[0.12]"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-300" />
                              Copied Draft
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy Draft
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-400">
                  Clicking Prepare Message opens your email app with this draft pre-filled.
                </p>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-glow-blue transition duration-300 hover:-translate-y-0.5 hover:shadow-glow-cyan sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  Prepare Message
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
