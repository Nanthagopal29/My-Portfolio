import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, MessageSquare } from "lucide-react";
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate sending
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <div className="pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle 
        title="Contact Me" 
        subtitle="Let's discuss new opportunities, potential collaborations, or project inquiries."
      />

      <div className="mt-8 bg-slate-50 rounded-[2.5rem] p-6 sm:p-10 lg:p-14 border border-slate-200/80 shadow-xs">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 leading-tight mb-4">
                Let's build something <br />
                <span className="text-blue-600">remarkable</span> together.
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                I am currently open to full-time engineering roles, freelance opportunities, and collaborative discussions. Feel free to reach out via phone, email, or social profiles.
              </p>
            </div>

            {/* Contact Items */}
            <div className="space-y-4">
              <a 
                href={`mailto:${RESUME_DATA.contact.email}`}
                className="flex items-center gap-5 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:border-blue-300 hover:shadow-md transition-all group"
              >
                <div className="p-3.5 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Mail size={22} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</div>
                  <div className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {RESUME_DATA.contact.email}
                  </div>
                </div>
              </a>

              <a 
                href={`tel:${RESUME_DATA.contact.phone}`}
                className="flex items-center gap-5 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:border-blue-300 hover:shadow-md transition-all group"
              >
                <div className="p-3.5 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Phone size={22} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone Number</div>
                  <div className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    +91 {RESUME_DATA.contact.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-5 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="p-3.5 bg-blue-50 text-blue-600 rounded-xl">
                  <MapPin size={22} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Location</div>
                  <div className="text-base font-bold text-slate-900">
                    {RESUME_DATA.contact.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Cards */}
            <div className="pt-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Connect Online</div>
              <div className="flex gap-3">
                <a 
                  href={RESUME_DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 bg-white rounded-xl border border-slate-200 text-slate-800 font-bold hover:text-blue-600 hover:border-blue-300 shadow-xs transition-all text-sm"
                >
                  <Github size={18} />
                  <span>GitHub</span>
                </a>
                <a 
                  href={RESUME_DATA.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 bg-white rounded-xl border border-slate-200 text-slate-800 font-bold hover:text-blue-600 hover:border-blue-300 shadow-xs transition-all text-sm"
                >
                  <Linkedin size={18} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-[2rem] shadow-xl border border-slate-200/80">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                  <MessageSquare size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Send a Message</h3>
                  <p className="text-xs text-slate-500">I will get back to you promptly.</p>
                </div>
              </div>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-3">
                  <CheckCircle size={20} className="text-emerald-600 shrink-0" />
                  <div className="text-sm font-medium">
                    Thank you! Your message has been sent successfully.
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 ml-1">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 ml-1">Your Email *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 ml-1">Subject</label>
                  <input 
                    type="text" 
                    placeholder="Project Inquiry / Job Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 ml-1">Message *</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 text-sm"
                >
                  {isSubmitting ? (
                    <span>Sending message...</span>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
