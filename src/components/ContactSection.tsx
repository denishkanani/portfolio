import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUp,
  Check,
  Send,
  ArrowUpRight,
  Mail,
  Linkedin,
  Github,
  MessageCircle,
  Instagram,
  Loader2,
} from 'lucide-react';
import { PortfolioProfile } from '../types/portfolio';

interface ContactSectionProps {
  profile: PortfolioProfile;
  onBackToTop: () => void;
  onOpenEditor: () => void;
  onReplayIntro: () => void;
}

const SCOPES = [
  'Product Engineering',
  'Design System',
  'Interactive Launch Site',
  'Advisory / Audit',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  onBackToTop,
  onOpenEditor,
  onReplayIntro,
}) => {
  const [selectedScope, setSelectedScope] = useState<string>(SCOPES[0]);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedState, setSubmittedState] = useState<{
    message: string;
    deliveryMethod: string;
  } | null>(null);

  const directLinks = [
    { label: 'Email', href: profile.socials.email, icon: Mail, external: false },
    { label: 'LinkedIn', href: profile.socials.linkedin, icon: Linkedin, external: true },
    { label: 'GitHub', href: profile.socials.github, icon: Github, external: true },
    { label: 'WhatsApp', href: profile.socials.whatsapp, icon: MessageCircle, external: true },
    { label: 'Instagram', href: profile.socials.instagram, icon: Instagram, external: true },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          scope: selectedScope,
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.error || 'Could not send message. Please try again.');
        return;
      }

      setSubmittedState({
        message:
          data.message || 'Your message has been delivered to Denish.',
        deliveryMethod: data.deliveryMethod || 'server-log',
      });
    } catch {
      setErrorMsg('Network error while sending message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSenderName('');
    setSenderEmail('');
    setMessage('');
    setErrorMsg(null);
    setSubmittedState(null);
  };

  return (
    <footer id="contact" className="pt-16 pb-10 md:pt-20 border-t border-[#1C1C22]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-[#222228]">
          {/* Left Column: Direct Open Links (No raw IDs shown) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-10"
          >
            <div>
              <p className="font-mono text-xs text-[#F2B705] mb-3 tabular-nums">
                04. Start a Conversation
              </p>
              <h2
                className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F4F5] leading-[1.12] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s build something enduring together.
              </h2>
              <p className="text-base text-[#A1A1AA] leading-relaxed mb-8">
                Available for select product engineering engagements, architectural design
                systems, and interactive web commissions. Connect directly through any
                channel below.
              </p>

              {/* Direct-Open Channel Links without exposing raw IDs */}
              <div className="border-t border-[#222228]">
                {directLinks.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between py-4 border-b border-[#222228] text-sm font-medium text-[#E4E4E7] hover:text-[#F2B705] transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <IconComponent className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#F2B705] transition-colors" />
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#F2B705] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Backend-Connected Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-6 md:p-8 rounded-2xl border border-[#222228] bg-[#0D0D10]">
              {submittedState ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-11 h-11 rounded-full bg-[#F2B705]/15 border border-[#F2B705]/40 text-[#F2B705] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#F4F4F5]">
                    Message submitted to {profile.name}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] max-w-md mx-auto leading-relaxed">
                    Thank you, {senderName}. {submittedState.message}
                  </p>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`${profile.socials.email}?subject=${encodeURIComponent(
                        `[${selectedScope}] Inquiry from ${senderName}`
                      )}&body=${encodeURIComponent(message)}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#F2B705] text-[#050505] rounded-lg hover:bg-[#FFD038] transition-colors"
                    >
                      <span>Open Mail App</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-4 py-2.5 text-xs font-medium text-[#D4D4D8] border border-[#27272E] rounded-lg hover:border-[#F2B705] transition-colors cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-medium text-[#A1A1AA] mb-2.5">
                      Engagement Scope
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SCOPES.map((scope) => {
                        const active = selectedScope === scope;
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => setSelectedScope(scope)}
                            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'bg-[#F2B705] text-[#050505] border-[#F2B705]'
                                : 'bg-[#141418] text-[#A1A1AA] border-[#27272E] hover:text-[#F4F4F5]'
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#A1A1AA] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="w-full px-4 py-3 text-sm rounded-xl bg-[#141418] border border-[#27272E] text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#F2B705] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#A1A1AA] mb-2"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 text-sm rounded-xl bg-[#141418] border border-[#27272E] text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#F2B705] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#A1A1AA] mb-2"
                    >
                      Project Context &amp; Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, product vision, or question..."
                      className="w-full px-4 py-3 text-sm rounded-xl bg-[#141418] border border-[#27272E] text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#F2B705] transition-colors resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs text-rose-400 bg-rose-950/30 border border-rose-900/50 rounded-lg px-3.5 py-2.5"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#71717A]">
                      Delivered directly via backend
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold bg-[#F2B705] text-[#050505] rounded-xl hover:bg-[#FFD038] disabled:opacity-60 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Quiet Editorial Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. Crafted with precision.
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onReplayIntro}
              className="hover:text-[#F2B705] transition-colors cursor-pointer"
            >
              Replay Intro
            </button>
            <button
              type="button"
              onClick={onOpenEditor}
              className="hover:text-[#F2B705] transition-colors cursor-pointer"
            >
              Personalize Details
            </button>
            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex items-center gap-1.5 text-[#D4D4D8] hover:text-[#F2B705] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
