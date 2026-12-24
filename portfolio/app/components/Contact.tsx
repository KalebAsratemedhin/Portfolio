'use client';
import { useState } from 'react';
import { HiArrowNarrowRight, HiMail } from 'react-icons/hi';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { profile } from '../data/portfolio';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const scriptUrl = process.env.NEXT_PUBLIC_CONTACT_SCRIPT_URL;

    try {
      if (!scriptUrl) {
        throw new Error('Contact form is not configured');
      }

      // Post directly from the browser; local Node often cannot reach script.google.com
      const response = await fetch(scriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
        redirect: 'follow',
      });

      const text = await response.text();
      let data: { ok?: boolean; error?: string } = {};
      try {
        data = JSON.parse(text);
      } catch {
        // Apps Script sometimes returns empty/non-JSON after redirect; treat HTTP success as ok
        data = { ok: response.ok };
      }

      if (!response.ok || data.ok === false) {
        throw new Error(data.error || 'Failed to send message');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } catch (error) {
      console.error('Error sending message:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-28 md:py-36">
      <div className="container-page relative max-w-5xl">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <SectionHeading title="Let's build something" />
            <Reveal>
              <p className="-mt-8 font-light leading-relaxed text-textSecondary">
                Have a project in mind? Tell me a little about it and I&apos;ll get back to you.
              </p>
              <p className="mt-10 text-sm text-textTertiary">Or write to me directly</p>
              <a
                href={`mailto:${profile.email}`}
                className="group mt-2 inline-flex items-center gap-2 text-lg font-light text-textPrimary"
              >
                <HiMail className="text-accent" />
                <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 group-hover:after:origin-left group-hover:after:scale-x-100">
                  {profile.email}
                </span>
              </a>
            </Reveal>
          </div>

          <Reveal delay={120} className="md:col-span-6 md:col-start-7">
            <form onSubmit={handleSubmit} className="space-y-9 md:pt-3">
              <div className="grid gap-9 sm:grid-cols-2 sm:gap-6">
                <label className="block">
                  <span className="text-sm text-textTertiary">Name</span>
                  <input name="name" type="text" autoComplete="name" required value={formData.name} onChange={handleChange} className="field" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="text-sm text-textTertiary">Email</span>
                  <input name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} className="field" placeholder="you@example.com" />
                </label>
              </div>
              <label className="block">
                <span className="text-sm text-textTertiary">Message</span>
                <textarea name="message" required value={formData.message} onChange={handleChange} rows={4} className="field resize-none" placeholder="Tell me about your project…" />
              </label>
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center gap-2 bg-accent px-7 py-3 text-sm text-bgPrimary transition-opacity duration-300 hover:opacity-85 disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending…' : 'Send message'}
                  <HiArrowNarrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <p aria-live="polite" className="text-sm text-textSecondary">
                  {submitStatus === 'success' && 'Message sent. I\'ll get back to you soon.'}
                  {submitStatus === 'error' && 'Something went wrong. Please email me directly.'}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
