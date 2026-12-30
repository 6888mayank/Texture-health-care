import { Mail, MapPin, Milk, Phone } from 'lucide-react';
import { navLinks, site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="bg-dairy-950 pb-10 pt-16 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-dairy-600 to-dairy-800">
                <Milk className="h-6 w-6 text-white" strokeWidth={1.8} />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-bold">{site.short}</span>
                <span className="block text-xs text-white/60">{site.name}</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              {site.tagline} Wholesale and bulk dairy supply for businesses
              across the region.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/60 transition-colors hover:text-pasture-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
              Get in Touch
            </p>
            <ul className="mt-5 space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-pasture-300" />
                <a href={site.phoneHref} className="transition-colors hover:text-pasture-300">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pasture-300" />
                <a
                  href={`mailto:${site.email}`}
                  className="break-all transition-colors hover:text-pasture-300"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pasture-300" />
                {site.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            B2B Wholesale · Bulk Supply · Distribution Partnerships
          </p>
        </div>
      </div>
    </footer>
  );
}
