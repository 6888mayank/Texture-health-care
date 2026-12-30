import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Milk } from 'lucide-react';
import { navLinks, site } from '@/lib/site';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 shadow-card backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-500 ${
              scrolled
                ? 'bg-gradient-to-br from-dairy-600 to-dairy-800'
                : 'bg-white/15 backdrop-blur-sm'
            }`}
          >
            <Milk className="h-6 w-6 text-white" strokeWidth={1.8} />
          </span>
          <span className="leading-tight">
            <span
              className={`block font-display text-lg font-bold tracking-tight transition-colors duration-500 ${
                scrolled ? 'text-dairy-900' : 'text-white'
              }`}
            >
              {site.short}
            </span>
            <span
              className={`block text-[11px] font-medium transition-colors duration-500 ${
                scrolled ? 'text-dairy-700/70' : 'text-white/80'
              }`}
            >
              Maa Tapti Dairy Products
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-300 hover:text-pasture-600 ${
                scrolled ? 'text-dairy-900/80' : 'text-white/90'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-pasture-600 px-6 py-2.5 text-sm font-semibold text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-pasture-700 hover:shadow-card-hover"
          >
            Become a Partner
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className={`flex h-11 w-11 items-center justify-center rounded-xl lg:hidden ${
            scrolled ? 'text-dairy-900' : 'text-white'
          }`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-white shadow-card lg:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-dairy-900 hover:bg-dairy-50"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-xl bg-pasture-600 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Become a Partner
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
