import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown, Handshake, PackageSearch } from 'lucide-react';
import { heroImage, site } from '@/lib/site';

function MilkWaves() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 overflow-hidden md:h-56">
      <div className="absolute bottom-0 left-0 h-full w-[200%] animate-wave-slow">
        <svg
          viewBox="0 0 2880 200"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0,90 C240,140 480,40 720,80 C960,120 1200,50 1440,90 C1680,130 1920,40 2160,80 C2400,120 2640,60 2880,90 L2880,200 L0,200 Z"
            fill="rgba(255,255,255,0.35)"
          />
          <path
            d="M0,120 C240,80 480,150 720,120 C960,90 1200,150 1440,120 C1680,90 1920,150 2160,120 C2400,90 2640,140 2880,120 L2880,200 L0,200 Z"
            fill="rgba(255,255,255,0.65)"
          />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 h-2/3 w-full bg-white" />
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '38%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0 scale-110">
        <img
          src={heroImage}
          alt="Misty dairy pasture at sunrise"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dairy-950/85 via-dairy-900/60 to-dairy-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dairy-950/70 via-transparent to-dairy-950/40" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-40 pt-36 md:pb-52 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 backdrop-blur-sm"
        >
          <span className="h-2 w-2 animate-pulse-soft rounded-full bg-pasture-300" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90 md:text-sm">
            {site.tagline}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-3xl font-display text-4xl font-bold leading-[1.12] text-white md:text-6xl lg:text-7xl"
        >
          Pure Dairy.
          <br />
          <span className="bg-gradient-to-r from-dairy-200 via-white to-pasture-200 bg-clip-text text-transparent">
            Trusted Partnerships.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
        >
          Delivering quality dairy products through trusted farmer relationships
          and reliable bulk supply.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#products"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-dairy-900 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover md:text-base"
          >
            <PackageSearch className="h-5 w-5 text-dairy-600 transition-transform duration-300 group-hover:rotate-6" />
            Explore Our Products
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-pasture-600 px-8 py-4 text-sm font-semibold text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-pasture-700 hover:shadow-card-hover md:text-base"
          >
            <Handshake className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
            Become a Business Partner
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="absolute bottom-28 left-1/2 z-10 hidden -translate-x-1/2 md:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white/80"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.a>

      <MilkWaves />
    </section>
  );
}
