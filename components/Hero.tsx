'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="min-h-screen bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-screen flex items-center">
        {/* Split Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 w-full items-center">
          
          {/* Left Content Column */}
          <motion.div
            className="flex flex-col justify-center space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Luxury Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 w-fit"
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#b76e79' }}></div>
              <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: '#b76e79' }}>
                Curated Excellence
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]"
              style={{ color: '#1a1a1a' }}
            >
              Your Signature Style, Expertly Curated
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl leading-relaxed max-w-lg"
              style={{ color: '#6b6b6b' }}
            >
              Hand-selected pieces from emerging and established designers. Discover collections crafted for the discerning eye—where intention meets impeccable taste.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              {/* Primary CTA */}
              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 font-semibold rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
                style={{
                  backgroundColor: '#1a1a1a',
                  color: '#f5f3f0',
                }}
              >
                Explore Collection
              </Link>

              {/* Secondary CTA */}
              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 font-semibold rounded-xl transition-all duration-300 border-2"
                style={{
                  borderColor: '#b76e79',
                  color: '#b76e79',
                  backgroundColor: 'transparent',
                }}
              >
                Book Styling Session
              </Link>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-8 pt-8 border-t"
              style={{ borderColor: '#e8e6e2' }}
            >
              <div>
                <p className="text-2xl md:text-3xl font-bold" style={{ color: '#1a1a1a' }}>
                  5,000+
                </p>
                <p className="text-sm" style={{ color: '#8b8b8b' }}>
                  Satisfied Clients
                </p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold" style={{ color: '#1a1a1a' }}>
                  500+
                </p>
                <p className="text-sm" style={{ color: '#8b8b8b' }}>
                  Curated Pieces
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image Column */}
          <motion.div
            className="relative h-full min-h-[500px] lg:min-h-[600px]"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            {/* Image Container with subtle border */}
            <div
              className="relative w-full h-full rounded-3xl overflow-hidden shadow-sm border"
              style={{ borderColor: '#e8e6e2' }}
            >
              <Image
                src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop"
                alt="Woman in cream linen blazer with rose gold jewelry"
                fill
                className="object-cover"
                priority
              />
              
              {/* Subtle overlay gradient for sophistication */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"
              ></div>
            </div>

            {/* Floating Product Card */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-md p-4 border"
              style={{ borderColor: '#e8e6e2' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            >
              <div className="flex items-center gap-3">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=100&h=100&fit=crop"
                    alt="Designer piece on marble"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: '#1a1a1a' }}>
                    Marble Collection
                  </p>
                  <p className="text-xs" style={{ color: '#b76e79' }}>
                    Handpicked Selection
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg
          className="w-6 h-6"
          style={{ color: '#b76e79' }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </section>
  );
}