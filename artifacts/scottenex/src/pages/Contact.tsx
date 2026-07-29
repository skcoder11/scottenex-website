import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHero } from '@/components/layout/PageHero';
import { Footer } from '@/components/layout/Footer';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { MapPin, Mail, Phone, Calendar } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Contact() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const subjectParam = searchParams.get('subject') || '';
  const roleParam = searchParams.get('role') || '';

  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate network request
    setTimeout(() => {
      setFormState('success');
    }, 1000);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us — Scottenex</title>
        <meta name="description" content="Tell us about your project." />
      </Helmet>

      <PageHero 
        eyebrow="CONTACT US"
        headline="Tell us about your project"
        paragraph="Fill out the form to scope your build with an engineer, or book a calendar slot directly."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]}
      />

      <section className="py-24 bg-[var(--surface)] relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-16">
          
          {/* Form Side */}
          <div className="w-full lg:w-2/3">
            {formState === 'success' ? (
              <div className="border border-[var(--line)] rounded-2xl p-12 bg-[var(--paper)] text-center min-h-[400px] flex flex-col justify-center items-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h2 className="font-sans font-bold text-3xl mb-4 text-[var(--ink)]">Message received</h2>
                <p className="text-[var(--muted-text)] text-lg">We will review your details and get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="border border-[var(--line)] rounded-2xl p-8 md:p-12 bg-[var(--paper)]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-sans font-semibold text-[var(--ink)]">Full name</label>
                    <input id="name" required type="text" className="w-full px-4 py-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] outline-none focus:border-[var(--accent-1)] focus:ring-1 focus:ring-[var(--accent-1)] transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-sans font-semibold text-[var(--ink)]">Email address</label>
                    <input id="email" required type="email" className="w-full px-4 py-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] outline-none focus:border-[var(--accent-1)] focus:ring-1 focus:ring-[var(--accent-1)] transition-all" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-sans font-semibold text-[var(--ink)]">Phone (optional)</label>
                    <input id="phone" type="tel" className="w-full px-4 py-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] outline-none focus:border-[var(--accent-1)] focus:ring-1 focus:ring-[var(--accent-1)] transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-sans font-semibold text-[var(--ink)]">What do you need help with?</label>
                    <select id="service" defaultValue={roleParam ? 'Careers' : subjectParam || ''} className="w-full px-4 py-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] outline-none focus:border-[var(--accent-1)] focus:ring-1 focus:ring-[var(--accent-1)] transition-all appearance-none">
                      <option value="" disabled>Select a service</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Mobile Apps">Mobile Apps</option>
                      <option value="Software Development">Software Development</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Careers">Careers / Application</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2 mb-8">
                  <label htmlFor="details" className="text-sm font-sans font-semibold text-[var(--ink)]">Project details {roleParam && '(or Application)'}</label>
                  <textarea 
                    id="details" 
                    required 
                    rows={5} 
                    defaultValue={roleParam ? `Applying for: ${roleParam}\n\n[Link to Portfolio/LinkedIn]: ` : ''}
                    className="w-full px-4 py-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] outline-none focus:border-[var(--accent-1)] focus:ring-1 focus:ring-[var(--accent-1)] transition-all resize-y" 
                    placeholder="Tell us about the timeline, budget, and business goal..."
                  ></textarea>
                </div>

                <MagneticButton type="submit" disabled={formState === 'submitting'} className="w-full bg-[var(--ink)] text-white hover:bg-gray-800 disabled:opacity-70">
                  {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                </MagneticButton>
              </form>
            )}
          </div>

          {/* Info Side */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6">
            <div className="border border-[var(--line)] rounded-2xl p-8 bg-[var(--surface)]">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-[var(--ink)] mb-6">
                <MapPin size={24} />
              </div>
              <h3 className="font-sans font-bold text-xl text-[var(--ink)] mb-2">Office Location</h3>
              <p className="text-[var(--muted-text)] leading-relaxed">
                Ahmedabad, India<br/>
                [PLACEHOLDER Street Address]<br/>
                Gujarat, [PLACEHOLDER PIN]
              </p>
            </div>

            <div className="border border-[var(--line)] rounded-2xl p-8 bg-[var(--surface)]">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-[var(--ink)] mb-6">
                <Mail size={24} />
              </div>
              <h3 className="font-sans font-bold text-xl text-[var(--ink)] mb-2">Direct Contact</h3>
              <div className="space-y-3 mt-4">
                <a href="mailto:info@scottenex.com" className="flex items-center gap-3 text-[var(--ink)] font-medium hover:text-[var(--accent-1)] transition-colors">
                  <Mail size={18} className="text-[var(--muted-text)]" />
                  info@scottenex.com
                </a>
                <a href="tel:[PLACEHOLDER]" className="flex items-center gap-3 text-[var(--ink)] font-medium hover:text-[var(--accent-1)] transition-colors">
                  <Phone size={18} className="text-[var(--muted-text)]" />
                  [PLACEHOLDER Phone]
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendar Panel */}
      <section className="bg-[var(--ink)] py-32 inverse-theme border-b border-[rgba(255,255,255,0.1)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-[rgba(255,255,255,0.1)] rounded-full flex items-center justify-center text-[var(--inverse)] mb-8 mx-auto">
            <Calendar size={32} />
          </div>
          <h2 className="font-sans font-bold text-4xl mb-6 text-[var(--inverse)]">Skip the form, book a call</h2>
          <p className="text-[var(--inverse-muted)] text-xl mb-12 max-w-2xl mx-auto">
            Pick a time that works for you. You will speak directly with an engineer or strategist who can properly evaluate your requirements.
          </p>
          <a 
            href="#" 
            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-sans font-semibold tracking-wide transition-colors duration-200 outline-none bg-[var(--accent-1)] text-white hover:bg-[var(--accent-2)]"
          >
            [PLACEHOLDER] Open Calendar
          </a>
        </div>
      </section>

      {/* Footer handles its own DiagonalPanel top edge */}
      <Footer />
    </>
  );
}
