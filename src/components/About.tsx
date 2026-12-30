import { motion } from 'framer-motion';
import { Handshake, Sprout, BadgeCheck, Truck, Users } from 'lucide-react';
import { Reveal } from './Reveal';
import { aboutImage } from '@/lib/site';

const highlights = [
  {
    icon: Sprout,
    title: 'Farmer-connected sourcing',
    text: 'Our milk is collected directly from farmers we know and work with every day.',
  },
  {
    icon: BadgeCheck,
    title: 'Focus on product quality',
    text: 'Careful collection and handling at every step, so quality reaches your business.',
  },
  {
    icon: Truck,
    title: 'Reliable B2B supply',
    text: 'Consistent wholesale and bulk deliveries tuned to your business schedule.',
  },
  {
    icon: Handshake,
    title: 'Long-term relationships',
    text: 'We grow with our partners — honest dealings, season after season.',
  },
  {
    icon: Users,
    title: 'Customer-focused distribution',
    text: 'Flexible supply arrangements built around what your business actually needs.',
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream-50 py-24 md:py-32">
      <div
        className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-dairy-100 blur-3xl"
        aria-hidden
      />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <div className="relative">
            <motion.div
              className="overflow-hidden rounded-[2rem] shadow-card"
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={aboutImage}
                alt="Traditional dairy milk cans ready for collection"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="absolute -bottom-8 -left-4 rounded-2xl bg-white p-5 shadow-card md:-left-10"
            >
              <p className="font-display text-2xl font-bold text-dairy-800">MTDP</p>
              <p className="mt-1 max-w-[10rem] text-xs leading-relaxed text-dairy-950/60">
                Connecting farmers and businesses through dairy.
              </p>
            </motion.div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pasture-600">
              About Us
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-dairy-950 md:text-5xl">
              Rooted in Trust.
              <br />
              Driven by Quality.
            </h2>
            <p className="mt-6 leading-relaxed text-dairy-950/70 md:text-lg">
              Maa Tapti Dairy Products (MTDP) is a dairy products business that
              connects farmers, dairy products and businesses through reliable
              supply partnerships. From our base in Mulati, Madhya Pradesh, we
              supply wholesale and bulk dairy to businesses that depend on
              consistency, honesty and quality.
            </p>
          </Reveal>

          <div className="mt-10 space-y-5">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.08}>
                <div className="group flex items-start gap-4">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-dairy-700 shadow-card transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-dairy-600 group-hover:text-white">
                    <h.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-dairy-950">
                      {h.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-dairy-950/60">
                      {h.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
