import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'ready' | null
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) setStatus(null);
  };

  const buildMailtoUrl = () => {
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(body)}`;
  };

  const buildGmailUrl = () => {
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyMessage = async () => {
    const fullText = `To: ${PROFILE.email}\nSubject: ${form.subject.trim()}\nFrom: ${form.name.trim()} <${form.email.trim()}>\n\n${form.message.trim()}`;
    await handleCopy(fullText, 'message');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const mailtoUrl = buildMailtoUrl();
    window.location.href = mailtoUrl;
    setStatus('ready');
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[#e11d48]/18 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          kicker="Get In Touch"
          title="Let's Connect &"
          accent="Build Together."
          subtitle="Open to internships, entry-level software developer opportunities, and academic collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <SpotlightCard className="rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ff2a4b]/35 bg-[#e11d48]/15 text-[#ff4d6d]">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {PROFILE.fullName}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff6b81]">
                    {PROFILE.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-4">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b0205]/70 p-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9d8389]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block truncate text-sm font-medium text-white transition-colors hover:text-[#ff4d6d]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    aria-label="Copy email address"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#eadde0] transition-colors hover:border-[#ff2a4b]/50 hover:text-white"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b0205]/70 p-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9d8389]">
                      Phone
                    </p>
                    <a
                      href={`tel:${PROFILE.phoneHref}`}
                      className="mt-0.5 block text-sm font-medium text-white transition-colors hover:text-[#ff4d6d]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    aria-label="Copy phone number"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#eadde0] transition-colors hover:border-[#ff2a4b]/50 hover:text-white"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="rounded-2xl border border-white/10 bg-[#0b0205]/70 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9d8389]">
                    Location
                  </p>
                  <p className="mt-0.5 flex items-center gap-2 text-sm font-medium text-white">
                    <MapPin className="h-4 w-4 shrink-0 text-[#ff4d6d]" />
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="mt-7 grid grid-cols-3 gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#ff2a4b]/35 bg-[#e11d48]/14 py-3.5 text-center font-mono text-[10px] uppercase tracking-wider text-white transition-all hover:bg-[#e11d48] hover:shadow-[0_0_24px_rgba(225,29,72,0.45)]"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </a>
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.04] py-3.5 text-center font-mono text-[10px] uppercase tracking-wider text-white transition-all hover:border-[#ff2a4b]/60 hover:bg-[#e11d48]/20"
                >
                  <Phone className="h-4 w-4" />
                  Call
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.04] py-3.5 text-center font-mono text-[10px] uppercase tracking-wider text-white transition-all hover:border-[#ff2a4b]/60 hover:bg-[#e11d48]/20"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="rounded-3xl p-6 sm:p-8 lg:p-10">
              <h3 className="font-display text-2xl font-bold text-white">Send a Message</h3>
              <p className="mt-1.5 text-sm text-[#c7b4b9]">
                Fill out the form below to open a pre-addressed email draft directly to{' '}
                <span className="text-white">{PROFILE.email}</span>.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#c7b4b9]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className={`w-full rounded-2xl border bg-[#0a0205]/85 px-4 py-3.5 text-sm text-white placeholder-[#785e65] outline-none transition-colors focus:border-[#ff2a4b] ${
                        errors.name ? 'border-[#ff2a4b]' : 'border-white/12'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#ff6b81]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#c7b4b9]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full rounded-2xl border bg-[#0a0205]/85 px-4 py-3.5 text-sm text-white placeholder-[#785e65] outline-none transition-colors focus:border-[#ff2a4b] ${
                        errors.email ? 'border-[#ff2a4b]' : 'border-white/12'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#ff6b81]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#c7b4b9]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Opportunity, Collaboration, or Inquiry"
                    className={`w-full rounded-2xl border bg-[#0a0205]/85 px-4 py-3.5 text-sm text-white placeholder-[#785e65] outline-none transition-colors focus:border-[#ff2a4b] ${
                      errors.subject ? 'border-[#ff2a4b]' : 'border-white/12'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#ff6b81]">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#c7b4b9]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className={`w-full resize-none rounded-2xl border bg-[#0a0205]/85 px-4 py-3.5 text-sm text-white placeholder-[#785e65] outline-none transition-colors focus:border-[#ff2a4b] ${
                      errors.message ? 'border-[#ff2a4b]' : 'border-white/12'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#ff6b81]">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton
                    type="submit"
                    className="btn-sheen glow-crimson inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#a80f2c] via-[#e11d48] to-[#ff2a4b] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition-transform hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </MagneticButton>

                  {status === 'ready' && (
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                        <Check className="h-4 w-4" />
                        Email draft ready!
                      </span>
                      <a
                        href={buildGmailUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-[#ff2a4b]/40 bg-[#e11d48]/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white transition-colors hover:bg-[#e11d48]"
                      >
                        Open in Gmail
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#eadde0] transition-colors hover:border-white/35 hover:text-white"
                      >
                        {copiedField === 'message' ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy Draft
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
