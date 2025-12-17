'use client';

import { Check, Lock, Shield, Zap } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-block mb-4 px-4 py-2 bg-indigo-50 rounded-full">
            <span className="text-indigo-600 font-semibold text-sm tracking-wide">EXCLUSIVE ACCESS</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 mb-6">
            Unlock Your Curated Collection
          </h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Join our members-only platform and get first access to limited-edition pieces from the world's most exclusive designers.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            {/* Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
              <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-6 py-2 rounded-full font-semibold text-sm shadow-lg">
                Limited Time Offer
              </div>
            </div>

            {/* Card */}
            <div className="bg-white border-2 border-indigo-200 rounded-3xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-all duration-300">
              {/* Price Section */}
              <div className="text-center mb-8">
                <div className="mb-4">
                  <span className="text-6xl md:text-7xl font-bold text-slate-900">$29</span>
                  <span className="text-slate-500 text-lg ml-2">one-time</span>
                </div>
                <p className="text-slate-500 text-lg">Lifetime access to curated collections</p>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-10 pb-10 border-b border-slate-200">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <Check className="w-6 h-6 text-indigo-600" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 font-medium">Early access to new designer drops before public release</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <Check className="w-6 h-6 text-indigo-600" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 font-medium">Exclusive 15% discount on all limited-edition pieces</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <Check className="w-6 h-6 text-indigo-600" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 font-medium">Personal styling consultations with our fashion experts</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <Check className="w-6 h-6 text-indigo-600" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 font-medium">VIP invitations to exclusive member-only events</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <Check className="w-6 h-6 text-indigo-600" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 font-medium">Free priority shipping on all orders worldwide</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <Check className="w-6 h-6 text-indigo-600" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 font-medium">30-day satisfaction guarantee on all purchases</span>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-md hover:shadow-lg mb-6"
              >
                Pre-Order Now - $29
              </button>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center gap-6 text-slate-600 text-sm">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>Money-Back Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  <span>Instant Access</span>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="text-center mt-12">
              <p className="text-slate-600 mb-4">Have questions? Our fashion experts are here to help.</p>
              <a
                href="#contact"
                className="inline-block text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
              >
                Contact our team →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
