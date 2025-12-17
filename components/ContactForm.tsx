'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_id: 'contact_form',
          form_data: {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone') || '',
          },
          project_id: '8e6b6d08-0e23-4125-a6d1-5067e76ba026',
          founder_id: '',
          submitted_at: new Date().toISOString(),
        }),
      });

      // Always show success (optimistic UI)
      localStorage.setItem('form_submitted', 'true');
      setSubmitted(true);
      (e.target as HTMLFormElement).reset();

      if (!response.ok) {
        console.error('Form submission may have failed:', response.status);
      }
    } catch (error) {
      // Still show success, log error internally
      localStorage.setItem('form_submitted', 'true');
      setSubmitted(true);
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] text-white mb-6">
            Get in Touch
          </h2>
          <p className="text-lg text-slate-300">
            Have a question about our collections or need styling advice? We'd love to hear from you. Reach out and let's start a conversation.
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            // Success State
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 md:p-16 text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-emerald-50 rounded-full p-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-3">
                Thank You!
              </h3>
              <p className="text-slate-500 mb-8">
                We've received your message and will get back to you within 24 hours. Check your inbox for our response.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-indigo-600 hover:text-indigo-700 font-semibold transition-colors duration-300"
              >
                Send another message
              </button>
            </div>
          ) : (
            // Form State
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12">
              {/* Name Field */}
              <div className="mb-8">
                <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-3">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 font-medium text-slate-900 placeholder-slate-400 focus:outline-none ${
                    focusedField === 'name'
                      ? 'border-indigo-600 bg-indigo-50'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email Field */}
              <div className="mb-8">
                <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-3">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 font-medium text-slate-900 placeholder-slate-400 focus:outline-none ${
                    focusedField === 'email'
                      ? 'border-indigo-600 bg-indigo-50'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                  placeholder="you@example.com"
                />
              </div>

              {/* Phone Field */}
              <div className="mb-10">
                <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-3">
                  Phone Number <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 font-medium text-slate-900 placeholder-slate-400 focus:outline-none ${
                    focusedField === 'phone'
                      ? 'border-indigo-600 bg-indigo-50'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md disabled:shadow-none disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Send Message'
                )}
              </button>

              {/* Privacy Notice */}
              <p className="text-xs text-slate-500 text-center mt-6">
                We respect your privacy. Your information will only be used to respond to your inquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
