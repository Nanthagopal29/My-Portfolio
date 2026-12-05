import { useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  MessageSquare,
} from "lucide-react";
import { RESUME_DATA } from "../constants";
import { SectionTitle } from "../components/SectionTitle";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = (value: string, field: "email" | "phone") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 800);
  };

  return (
    <div className="pt-32 md:pt-40 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Get In Touch"
        title="Contact Me"
        subtitle="Open to full-time full-stack developer roles, technical collaborations, and freelance inquiries."
      />

      <div className="mt-10 grid lg:grid-cols-12 gap-10 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-7 sm:p-8 rounded-2xl border border-stone-200/90 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#111315] tracking-tight mb-2">
                Let's build something{" "}
                <span className="font-serif italic font-normal text-[#1E3A8A]">
                  dependable
                </span>
                .
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                Reach out directly via email, phone, or LinkedIn—or send a quick
                brief using the form.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 p-4 bg-[#FAF9F6] rounded-xl border border-stone-200/80">
                <a
                  href={`mailto:${RESUME_DATA.contact.email}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-stone-200 text-[#111315] flex items-center justify-center shrink-0 group-hover:bg-[#111315] group-hover:text-white transition-colors">
                    <Mail size={17} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                      Email
                    </div>
                    <div className="text-sm font-semibold text-[#111315] truncate group-hover:text-[#1E3A8A] transition-colors">
                      {RESUME_DATA.contact.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME_DATA.contact.email, "email")}
                  className="p-2 rounded-lg text-stone-400 hover:text-[#111315] hover:bg-white border border-transparent hover:border-stone-200 transition-all cursor-pointer shrink-0"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedField === "email" ? (
                    <Check size={15} className="text-emerald-600" />
                  ) : (
                    <Copy size={15} />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-3 p-4 bg-[#FAF9F6] rounded-xl border border-stone-200/80">
                <a
                  href={`tel:${RESUME_DATA.contact.phone}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-stone-200 text-[#111315] flex items-center justify-center shrink-0 group-hover:bg-[#111315] group-hover:text-white transition-colors">
                    <Phone size={17} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                      Phone
                    </div>
                    <div className="font-mono text-sm font-semibold text-[#111315] group-hover:text-[#1E3A8A] transition-colors">
                      +91 {RESUME_DATA.contact.phone}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(`+91 ${RESUME_DATA.contact.phone}`, "phone")
                  }
                  className="p-2 rounded-lg text-stone-400 hover:text-[#111315] hover:bg-white border border-transparent hover:border-stone-200 transition-all cursor-pointer shrink-0"
                  aria-label="Copy phone number"
                  title="Copy phone"
                >
                  {copiedField === "phone" ? (
                    <Check size={15} className="text-emerald-600" />
                  ) : (
                    <Copy size={15} />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3.5 p-4 bg-[#FAF9F6] rounded-xl border border-stone-200/80">
                <div className="w-10 h-10 rounded-lg bg-white border border-stone-200 text-[#111315] flex items-center justify-center shrink-0">
                  <MapPin size={17} />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Based In
                  </div>
                  <div className="text-sm font-semibold text-[#111315]">
                    {RESUME_DATA.contact.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="pt-2 border-t border-stone-100">
              <div className="font-mono text-[10px] uppercase tracking-widest text-stone-400 mb-3">
                Profiles
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={RESUME_DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FAF9F6] rounded-xl border border-stone-200 text-[#111315] font-semibold hover:border-stone-400 transition-all text-xs"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={RESUME_DATA.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FAF9F6] rounded-xl border border-stone-200 text-[#111315] font-semibold hover:border-stone-400 transition-all text-xs"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-stone-200/90 shadow-[0_8px_30px_rgba(17,19,21,0.03)]">
            <div className="flex items-center gap-3.5 pb-6 border-b border-stone-100 mb-7">
              <div className="w-11 h-11 rounded-xl bg-[#FAF9F6] border border-stone-200 text-[#1E3A8A] flex items-center justify-center">
                <MessageSquare size={20} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#111315]">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Typically responds within 24 hours.
                </p>
              </div>
            </div>

            {isSubmitted && (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl flex items-center gap-3">
                <CheckCircle2
                  size={18}
                  className="text-emerald-600 shrink-0"
                />
                <div className="text-sm font-medium">
                  Thank you! Your inquiry has been received. You can also reach me directly at{" "}
                  <a
                    href={`mailto:${RESUME_DATA.contact.email}`}
                    className="underline font-semibold"
                  >
                    {RESUME_DATA.contact.email}
                  </a>
                  .
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] uppercase tracking-wider font-semibold text-stone-600">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-stone-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#1E3A8A] text-sm transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] uppercase tracking-wider font-semibold text-stone-600">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-stone-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#1E3A8A] text-sm transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase tracking-wider font-semibold text-stone-600">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Full-Stack Role / Freelance Inquiry"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-[#FAF9F6] border border-stone-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#1E3A8A] text-sm transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase tracking-wider font-semibold text-stone-600">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Share details about your team, role, or project scope..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-[#FAF9F6] border border-stone-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#1E3A8A] text-sm transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#111315] text-[#FAF9F6] font-semibold rounded-xl hover:bg-[#1E3A8A] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 text-sm"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
