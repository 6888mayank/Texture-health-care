import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PhoneCall } from 'lucide-react';
import { Reveal } from './Reveal';
import { bannerImage } from '@/lib/site';

export function PartnershipBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-36">
      <motion.div style={{ y: bgY }} className="absolute inset-0 scale-125">
        <img
          src={bannerImage}
          alt="Dairy cows grazing in a green pasture"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </motion.div>
      <div className="absolute inset-0 bg-dairy-900/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-dairy-950/60 via-transparent to-dairy-950/60" />

      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold leading-tight text-white md:text-5xl">
            Looking for a Reliable Dairy Supply Partner?
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-white/80 md:text-lg">
            Partner with Maa Tapti Dairy Products for your wholesale and bulk
            dairy requirements.
          </p>
          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-9 py-4 text-base font-semibold text-dairy-900 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
          >
            <PhoneCall className="h-5 w-5 text-pasture-600" />
            Contact Our Team Today
          </a>
        </Reveal>
      </div>
    </section>
  );
}
