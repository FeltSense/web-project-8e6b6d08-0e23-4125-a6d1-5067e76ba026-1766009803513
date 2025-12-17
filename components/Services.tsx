'use client';

import { Sparkles, TrendingUp, Zap, Leaf, Crown, Users } from 'lucide-react';

const SERVICES = [
  {
    icon: Sparkles,
    title: 'Personal Styling Consultations',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: TrendingUp,
    title: 'Curated Seasonal Collections',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Virtual Try-On & Fitting',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Leaf,
    title: 'Sustainable & Ethical Sourcing',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Crown,
    title: 'Exclusive Member Access',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Users,
    title: 'Style Workshops & Community',
    color: 'from-red-500 to-pink-500',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] text-slate-900 mb-6">
            How We Curate Your Closet
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            From discovery to delivery, every piece is selected with intention and care.
          </p>
        </div>

        {/* Bento Grid - 6 items with varied sizing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-max">
          {/* Item 1 - Large (top-left) */}
          <div className="md:col-span-1 md:row-span-2">
            <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-2">
                  Personal Styling Consultations
                </h3>
              </div>
            </div>
          </div>

          {/* Item 2 - Regular */}
          <div className="md:col-span-1">
            <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900">
                  Curated Seasonal Collections
                </h3>
              </div>
            </div>
          </div>

          {/* Item 3 - Regular */}
          <div className="md:col-span-1">
            <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900">
                  Virtual Try-On & Fitting
                </h3>
              </div>
            </div>
          </div>

          {/* Item 4 - Regular */}
          <div className="md:col-span-1">
            <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900">
                  Sustainable & Ethical Sourcing
                </h3>
              </div>
            </div>
          </div>

          {/* Item 5 - Large (bottom-right) */}
          <div className="md:col-span-1 md:row-span-2">
            <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-2">
                  Exclusive Member Access
                </h3>
              </div>
            </div>
          </div>

          {/* Item 6 - Regular */}
          <div className="md:col-span-1">
            <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900">
                  Style Workshops & Community
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
