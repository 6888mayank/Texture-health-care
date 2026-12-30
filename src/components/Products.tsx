import { motion } from 'framer-motion';
import { ArrowUpRight, Milk, Droplets, Cookie, Layers, GlassWater, Sparkles } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal';
import { productImages } from '@/lib/site';

const products = [
  {
    icon: Milk,
    name: 'Fresh Milk',
    image: productImages.freshMilk,
    desc: 'Farm-collected fresh milk supplied in bulk for retailers, hotels and food businesses.',
  },
  {
    icon: Droplets,
    name: 'Pure Ghee',
    image: productImages.ghee,
    desc: 'Traditional pure ghee for wholesalers, sweet shops and culinary businesses.',
  },
  {
    icon: Cookie,
    name: 'Butter',
    image: productImages.butter,
    desc: 'Quality butter for bakeries, restaurants and bulk buyers.',
  },
  {
    icon: GlassWater,
    name: 'Paneer',
    image: productImages.paneer,
    desc: 'Fresh paneer supplied to restaurants, caterers and distributors.',
  },
  {
    icon: Layers,
    name: 'Curd / Dahi',
    image: productImages.curd,
    desc: 'Fresh curd for retail stores, hotels and institutional kitchens.',
  },
  {
    icon: Sparkles,
    name: 'Other Dairy Products',
    image: productImages.others,
    desc: 'A growing range of dairy products — ask us about current availability.',
  },
];

export function Products() {
  return (
    <section id="products" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div
        className="pointer-events-none absolute -left-32 top-40 h-80 w-80 animate-milk-float rounded-full bg-pasture-50 blur-3xl"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pasture-600">
            Our Dairy Products
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-dairy-950 md:text-5xl">
            Quality Dairy Products for Every Business.
          </h2>
          <p className="mt-5 leading-relaxed text-dairy-950/70 md:text-lg">
            Wholesale and bulk supply across core dairy categories. Product
            availability varies by season and demand — reach out with your
            requirement and our team will confirm.
          </p>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <StaggerItem key={p.name} className="h-full [perspective:1200px]">
              <motion.article
                whileHover={{ rotateX: 4, rotateY: -4, y: -8 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card hover:shadow-card-hover"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dairy-950/50 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-dairy-700 shadow-card transition-colors duration-300 group-hover:bg-pasture-600 group-hover:text-white">
                    <p.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-semibold text-dairy-950">
                    {p.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-dairy-950/60">
                    {p.desc}
                  </p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-dairy-700 transition-colors hover:text-pasture-600"
                  >
                    Enquire in bulk
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.1} className="mt-10 text-center">
          <p className="text-sm text-dairy-950/50">
            Product categories shown are indicative and can be tailored to your
            business requirement.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
