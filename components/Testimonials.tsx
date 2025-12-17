'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Isabella Chen',
    role: 'Creative Director, Tech Startup',
    quote: 'The curation here is exceptional. Every piece tells a story, and the quality is uncompromising. I\'ve built my entire professional wardrobe around their selections.',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    name: 'Marcus Reynolds',
    role: 'Executive, Finance',
    quote: 'What sets them apart is their understanding of timeless elegance. Their pieces have become staples in my collection—investment pieces that never go out of style.',
    avatar: 'https://i.pravatar.cc/150?img=5',
  },
  {
    name: 'Priya Kapoor',
    role: 'Artist & Educator',
    quote: 'The thoughtfulness behind each collection is remarkable. These aren\'t just clothes; they\'re artistic expressions. I recommend them to all my creative peers.',
    avatar: 'https://i.pravatar.cc/150?img=8',
  },
  {
    name: 'Sophie Laurent',
    role: 'Fashion Blogger, 45K Followers',
    quote: 'My audience trusts my recommendations because I only feature brands with genuine integrity. This boutique consistently delivers on quality and style.',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
  {
    name: 'David Thompson',
    role: 'Operations Manager',
    quote: 'The attention to detail extends beyond the products to the entire customer experience. From packaging to service, everything reflects their commitment to excellence.',
    avatar: 'https://i.pravatar.cc/150?img=15',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const testimonial = testimonials[current];

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 md:mb-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] text-slate-900 mb-4">
            Stories From Our Style Community
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Discover how our curated collections have transformed the wardrobes and confidence of our most discerning customers.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 md:p-12 min-h-80 flex flex-col justify-between transition-all duration-500">
            {/* Quote */}
            <div className="mb-8">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-xl md:text-2xl font-semibold text-slate-900 leading-relaxed">
                "{testimonial.quote}"
              </p>
            </div>

            {/* Author Info */}
            <div className="flex items-center gap-4 pt-8 border-t border-slate-100">
              <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-semibold text-slate-900">
                  {testimonial.name}
                </p>
                <p className="text-sm text-slate-500">
                  {testimonial.role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 md:-translate-x-20 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-3 transition-all duration-300 hover:shadow-md"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 md:translate-x-20 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-3 transition-all duration-300 hover:shadow-md"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === current
                    ? 'bg-emerald-600 w-8 h-3'
                    : 'bg-slate-200 w-3 h-3 hover:bg-slate-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 pt-12 border-t border-slate-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-emerald-600 mb-2">
                5K+
              </p>
              <p className="text-slate-500">Satisfied Customers</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-emerald-600 mb-2">
                98%
              </p>
              <p className="text-slate-500">Recommend Us</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-emerald-600 mb-2">
                12+
              </p>
              <p className="text-slate-500">Years Curating</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-emerald-600 mb-2">
                4.9★
              </p>
              <p className="text-slate-500">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
