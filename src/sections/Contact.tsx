import { useState } from "react";
import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "@/components/icons";
import {
  Mail,
  Send,
  CheckCircle2,
  Copy,
  Check,
  FileDown,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { LiveClock } from "@/components/live-clock";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const errs: { name?: string; email?: string; message?: string } = {};
    if (!form.name.trim()) {
      errs.name = "Please enter your name.";
    }
    if (!form.email.trim()) {
      errs.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) {
      errs.message = "Please write a message.";
    } else if (form.message.trim().length < 10) {
      errs.message = "Message should be at least 10 characters.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    const accessKey = site.web3formsKey || import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setIsSubmitting(false);
      setErrorMessage(
        "Web3Forms access key is not configured yet. Add your key to .env (VITE_WEB3FORMS_ACCESS_KEY) or email directly at " + site.email
      );
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          subject: `Portfolio message from ${form.name.trim()}`,
          from_name: "Sanjiv Chandra Portfolio",
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        setForm({ name: "", email: "", message: "" });
        setErrors({});
        setTimeout(() => setSubmitted(false), 8000);
      } else {
        setErrorMessage(data.message || "Failed to send message. Please email directly at " + site.email);
      }
    } catch (err) {
      console.error("Web3Forms submission error:", err);
      setErrorMessage("Network connection error. Please try again or email directly at " + site.email);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const contactCards = [
    {
      id: "email",
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      target: undefined,
      icon: <Mail className="size-4.5 text-sky-400" />,
      tag: "Direct Reach",
      isEmail: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/sanjiv-chandra",
      href: site.socials.linkedin,
      target: "_blank",
      icon: <LinkedInIcon className="size-4.5 text-[#0077B5]" />,
      tag: "Professional Network",
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/sanjiv-123-su",
      href: site.socials.github,
      target: "_blank",
      icon: <GitHubIcon className="size-4.5 text-[var(--fg)]" />,
      tag: "Code & Repositories",
    },
    {
      id: "twitter",
      label: "Twitter / X",
      value: site.socials.twitter ? "x.com/sanjivchandra" : "Connect on Twitter/X",
      href: site.socials.twitter || "#contact",
      target: site.socials.twitter ? "_blank" : undefined,
      icon: <TwitterIcon className="size-4 text-[var(--fg)]" />,
      tag: "Tech & Updates",
    },
  ];

  return (
    <div id="contact" className="space-y-6">
      <SectionHeader
        title="Contact"
        aside={
          <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
            ( open for opportunities )
          </span>
        }
      />

      <Shell className="divide-y divide-[var(--line)]">
        {/* Professional CTA Banner */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-emerald-500/5 via-transparent to-sky-500/5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400 font-semibold uppercase tracking-wider">
                <Sparkles size={12} />
                <span>Let&apos;s Connect</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-[28px] text-[var(--fg)] tracking-tight">
                Let&apos;s Connect and Build Something Great.
              </h3>
              <p className="max-w-2xl text-[13.5px] leading-relaxed text-[var(--muted)]">
                Whether you have an internship, entry-level opening, full-time engineering role, or data consulting project, I would love to hear from you.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={site.socials.resume}
                download="Sanjiv_Chandra_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-4 py-2 text-[12.5px] font-medium text-[var(--fg)] transition-all hover:border-[var(--soft)] hover:bg-[var(--hover)] hover:-translate-y-0.5"
              >
                <FileDown size={14} className="text-emerald-400" />
                <span>Resume (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4 Primary Contact Options Grid */}
        <div className="p-6 sm:p-8">
          <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] mb-4">
            Connect Across Channels
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {contactCards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                target={card.target}
                rel={card.target ? "noopener noreferrer" : undefined}
                className="group relative flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--soft)] hover:bg-[var(--hover)] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="grid size-9 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] group-hover:scale-105 transition-transform">
                      {card.icon}
                    </div>
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--soft)] bg-[var(--chip)] px-2 py-0.5 rounded border border-[var(--line)]/50">
                      {card.tag}
                    </span>
                  </div>

                  <div className="text-[14px] font-semibold text-[var(--fg)] flex items-center gap-1">
                    <span>{card.label}</span>
                    <ArrowUpRight className="size-3.5 text-[var(--soft)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]" />
                  </div>

                  <div className="font-mono text-[11.5px] text-[var(--muted)] mt-1 truncate">
                    {card.value}
                  </div>
                </div>

                {card.isEmail && (
                  <div className="mt-3 pt-2.5 border-t border-[var(--line)]/50 flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[var(--soft)]">Click to email</span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10.5px] font-mono text-[var(--muted)] hover:text-[var(--fg)] bg-[var(--chip)] hover:bg-[var(--hover)] transition-colors border border-[var(--line)]"
                      title="Copy email to clipboard"
                    >
                      {copied ? (
                        <>
                          <Check size={11} className="text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={11} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* 2-Column Section: Direct info + Interactive Message Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
          {/* Left Column: Location & Direct Details */}
          <div className="p-6 sm:p-8 space-y-5">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] mb-3">
                Location & Timezone
              </h4>
              <div className="space-y-3">
                {/* Location & Timezone card */}
                <div className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
                  <div className="flex items-center gap-3">
                    <div className="grid size-9 shrink-0 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-amber-400">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-[var(--soft)]">Based in</div>
                      <div className="text-[13.5px] font-medium text-[var(--fg)]">{site.location}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--soft)] bg-[var(--chip)] px-2.5 py-1 rounded-md border border-[var(--line)]">
                    <Clock size={12} />
                    <LiveClock />
                  </div>
                </div>

                {/* Phone */}
                {site.phone && (
                  <div className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
                    <div className="flex items-center gap-3">
                      <div className="grid size-9 shrink-0 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-emerald-400">
                        <Phone size={16} />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono text-[var(--soft)]">Direct Call</div>
                        <a
                          href={`tel:${site.phone}`}
                          className="text-[13.5px] font-medium text-[var(--fg)] hover:text-emerald-400 transition-colors"
                        >
                          {site.phone}
                        </a>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--soft)]">Phone / WhatsApp</span>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--chip)] p-4 text-[12.5px] text-[var(--muted)] leading-relaxed">
              <span className="font-semibold text-[var(--fg)] block mb-1">Availability Notice:</span>
              Open to both onsite and remote Software Engineering, Full-Stack, and Data Analytics opportunities across India and internationally.
            </div>
          </div>

          {/* Right Column: Validated Message Form */}
          <div className="p-6 sm:p-8">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] mb-4">
              Send a Message
            </h4>

            {submitted ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-2">
                <CheckCircle2 size={32} className="text-emerald-400 mx-auto" />
                <h5 className="font-semibold text-[15px] text-[var(--fg)]">Message Sent Successfully!</h5>
                <p className="text-[13px] text-[var(--muted)]">
                  Thank you for reaching out, Sanjiv will get back to you promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {errorMessage && (
                  <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-[12px] text-rose-300">
                    {errorMessage}
                  </div>
                )}
                <div>
                  <label htmlFor="name" className="block text-[11.5px] font-mono text-[var(--muted)] mb-1">
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Alex Rivera"
                    className={`w-full rounded-lg border bg-[var(--chip)] px-3.5 py-2 text-[13px] text-[var(--fg)] placeholder:text-[var(--soft)] outline-none transition-colors ${
                      errors.name ? "border-rose-400 focus:border-rose-400" : "border-[var(--line)] focus:border-[var(--soft)]"
                    }`}
                  />
                  {errors.name && (
                    <span className="text-[11px] font-mono text-rose-400 mt-1 block">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-[11.5px] font-mono text-[var(--muted)] mb-1">
                    Your Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className={`w-full rounded-lg border bg-[var(--chip)] px-3.5 py-2 text-[13px] text-[var(--fg)] placeholder:text-[var(--soft)] outline-none transition-colors ${
                      errors.email ? "border-rose-400 focus:border-rose-400" : "border-[var(--line)] focus:border-[var(--soft)]"
                    }`}
                  />
                  {errors.email && (
                    <span className="text-[11px] font-mono text-rose-400 mt-1 block">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-[11.5px] font-mono text-[var(--muted)] mb-1">
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Hi Sanjiv, I reviewed your portfolio and would like to discuss..."
                    className={`w-full rounded-lg border bg-[var(--chip)] px-3.5 py-2 text-[13px] text-[var(--fg)] placeholder:text-[var(--soft)] outline-none transition-colors resize-none ${
                      errors.message ? "border-rose-400 focus:border-rose-400" : "border-[var(--line)] focus:border-[var(--soft)]"
                    }`}
                  />
                  {errors.message && (
                    <span className="text-[11px] font-mono text-rose-400 mt-1 block">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--fg)] px-4 py-2.5 text-[13px] font-semibold text-[var(--bg)] transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
                >
                  <Send size={14} />
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </Shell>
    </div>
  );
}

export default Contact;
