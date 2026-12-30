import { motion } from 'framer-motion';
import {
  Warehouse,
  Milk,
  UtensilsCrossed,
  Store,
  Building2,
  Handshake,
  ArrowRight,
} from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal';
import { site } from '@/lib/site';

const solutions = [
  {
    icon: Warehouse,
    title: 'Wholesale Dairy Supply',
    text: 'Volume supply of dairy products for wholesalers and trade buyers at workable commercial terms.',
  },
  {
    icon: Milk,
    title: 'Bulk Milk Supply',
    text: 'Regular bulk milk supply for processors, tea stalls chains, canteens and institutions.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Hotels & Restaurants Supply',
    text: 'Fresh milk, ghee, butter, paneer and curd delivered on schedule for kitchens of every size.',
  },
  {
    icon: Store,
    title: 'Retailers & Distributors',
    text: 'Consistent stock and dependable fulfilment for retail counters and distribution networks.',
  },
  {
    icon: Building2,
    title: 'Food Businesses & Institutions',
    text: 'Bulk dairy requirements for food manufacturers, caterers, canteens and institutions.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Supply Partnerships',
    text: 'Season-on-season supply agreements built on transparent pricing and dependable service.',
  },
];

export function B2BSolutions() {
  return (
    <section
      id="b2b"
      className="relative overflow-hidden bg-gradient-to-b from-dairy-950 via-dairy-900 to-dairy-950 py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-dairy-500/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 animate-milk-float rounded-full bg-pasture-500/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pasture-300">
            B2B Dairy Solutions
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white md:text-5xl">
            Your Trusted Dairy Supply Partner.
          </h2>
          <p className="mt-5 leading-relaxed text-white/70 md:text-lg">
            B2B supply is our core business. Whether you run a retail counter, a
            hotel kitchen or a distribution network, MTDP delivers dairy your
            business can plan around.
          </p>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <StaggerItem key={s.title} className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="group h-full rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm transition-colors duration-300 hover:border-pasture-300/40 hover:bg-white/[0.09]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-dairy-400/30 to-pasture-400/30 text-dairy-200 transition-all duration-300 group-hover:scale-110 group-hover:from-pasture-400 group-hover:to-pasture-600 group-hover:text-white">
                  <s.icon className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                  {s.text}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.15} className="mt-14 text-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-pasture-500 px-9 py-4 text-base font-semibold text-white shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 hover:bg-pasture-600"
          >
            Let's Build a Business Partnership
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <p className="mt-4 text-sm text-white/50">
            Call us on {site.phone} or send an enquiry — we respond promptly.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
