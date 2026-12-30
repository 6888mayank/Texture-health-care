import { motion } from 'framer-motion';
import { BadgeCheck, Sprout, Truck, Handshake, CalendarCheck, HeartHandshake } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal';

const reasons = [
  {
    icon: BadgeCheck,
    title: 'Quality-Focused Approach',
    text: 'Quality guides how we collect, handle and supply every product.',
  },
  {
    icon: Sprout,
    title: 'Farmer Connections',
    text: 'Direct relationships with farmers keep sourcing honest and traceable.',
  },
  {
    icon: Truck,
    title: 'Reliable Supply',
    text: 'Deliveries your business can plan around, order after order.',
  },
  {
    icon: Handshake,
    title: 'Business-Friendly Partnerships',
    text: 'Fair terms and flexible arrangements that work for both sides.',
  },
  {
    icon: CalendarCheck,
    title: 'Consistent Service',
    text: 'The same dependable service in week one and year five.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    text: 'We measure ourselves by how our partners\' businesses grow.',
  },
];

export function WhyMTDP() {
  return (
    <section className="relative overflow-hidden bg-cream-50 py-24 md:py-32">
      <div
        className="pointer-events-none absolute -top-20 left-1/4 h-64 w-64 rounded-full bg-dairy-100 blur-3xl"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pasture-600">
            Why Choose Us
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-dairy-950 md:text-5xl">
            Why Choose MTDP?
          </h2>
          <p className="mt-5 leading-relaxed text-dairy-950/70 md:text-lg">
            Businesses stay with suppliers they trust. Here is what partners
            value about working with Maa Tapti Dairy Products.
          </p>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <StaggerItem key={r.title} className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="group flex h-full items-start gap-5 rounded-3xl bg-white p-7 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
              >
                <motion.span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-dairy-50 text-dairy-700"
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                >
                  <r.icon className="h-7 w-7" strokeWidth={1.7} />
                </motion.span>
                <div>
                  <h3 className="font-display text-base font-semibold text-dairy-950">
                    {r.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-dairy-950/60">
                    {r.text}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
