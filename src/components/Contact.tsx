import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { site } from '@/lib/site';
import { submitEnquiry } from '@/lib/supabase';

const productOptions = [
  'Fresh Milk',
  'Pure Ghee',
  'Butter',
  'Paneer',
  'Curd / Dahi',
  'Other Dairy Products',
  'Mixed / Bulk Requirement',
];

const inputClass =
  'w-full rounded-xl border border-dairy-100 bg-dairy-50/50 px-4 py-3 text-sm text-dairy-950 placeholder:text-dairy-950/35 outline-none transition-all duration-300 focus:border-dairy-500 focus:bg-white focus:ring-4 focus:ring-dairy-500/10';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    setErrorMsg('');

    const error = await submitEnquiry({
      name: String(data.get('name') || '').trim(),
      businessName: String(data.get('businessName') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      email: String(data.get('email') || '').trim(),
      productRequirement: String(data.get('productRequirement') || '').trim(),
      message: String(data.get('message') || '').trim(),
    });

    if (error) {
      setErrorMsg(
        'Something went wrong while sending your enquiry. Please try again, or reach us directly on phone or WhatsApp.'
      );
      setStatus('error');
      return;
    }
    form.reset();
    setStatus('success');
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div
        className="pointer-events-none absolute -right-24 bottom-24 h-72 w-72 animate-milk-float rounded-full bg-pasture-50 blur-3xl"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pasture-600">
            Contact Us
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-dairy-950 md:text-5xl">
            Let's Talk About Your Dairy Requirement.
          </h2>
          <p className="mt-5 leading-relaxed text-dairy-950/70 md:text-lg">
            Wholesale, bulk or long-term supply — our team is ready to discuss
            what your business needs.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-14">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-5 rounded-3xl bg-gradient-to-br from-dairy-950 to-dairy-900 p-8 text-white shadow-card md:p-10">
              <div>
                <p className="font-display text-xl font-bold">{site.name}</p>
                <p className="mt-1 text-sm text-white/60">({site.short})</p>
              </div>

              <div className="space-y-5">
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-start gap-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 transition-colors group-hover:bg-pasture-500">
                    <Mail className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-white/50">
                      Email
                    </span>
                    <span className="mt-0.5 block break-all text-sm font-medium text-white/90 group-hover:text-pasture-200">
                      {site.email}
                    </span>
                  </span>
                </a>

                <a href={site.phoneHref} className="group flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 transition-colors group-hover:bg-pasture-500">
                    <Phone className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-white/50">
                      Phone
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-white/90 group-hover:text-pasture-200">
                      {site.phone}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <MapPin className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-white/50">
                      Location
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-white/90">
                      {site.address}
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-auto space-y-3 pt-6">
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-dairy-900 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4 text-dairy-700" />
                  Call Our Team
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" />
                  Send an Email
                </a>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-pasture-500 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-pasture-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-dairy-100 bg-white p-8 shadow-card md:p-10"
            >
              <h3 className="font-display text-xl font-semibold text-dairy-950">
                Business Enquiry Form
              </h3>
              <p className="mt-2 text-sm text-dairy-950/55">
                Fill in your requirement and we will get back to you.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-dairy-950">
                    Name <span className="text-pasture-600">*</span>
                  </label>
                  <input id="name" name="name" required placeholder="Your full name" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="businessName" className="mb-1.5 block text-sm font-medium text-dairy-950">
                    Business Name
                  </label>
                  <input id="businessName" name="businessName" placeholder="Your business / firm" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-dairy-950">
                    Phone Number <span className="text-pasture-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 ..."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-dairy-950">
                    Email
                  </label>
                  <input id="email" name="email" type="email" placeholder="you@business.com" className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="productRequirement" className="mb-1.5 block text-sm font-medium text-dairy-950">
                    Product Requirement <span className="text-pasture-600">*</span>
                  </label>
                  <select id="productRequirement" name="productRequirement" required defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Select a product category
                    </option>
                    {productOptions.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-dairy-950">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about volumes, delivery location, frequency..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: status === 'sending' ? 1 : 1.015 }}
                whileTap={{ scale: status === 'sending' ? 1 : 0.985 }}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-dairy-700 px-8 py-4 text-sm font-semibold text-white shadow-card transition-colors duration-300 hover:bg-dairy-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === 'sending' ? (
                  'Sending...'
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Enquiry
                  </>
                )}
              </motion.button>

              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-pasture-50 px-4 py-3 text-sm font-medium text-pasture-700"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  Thank you! Your enquiry has been received — our team will contact you shortly.
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  {errorMsg}
                </motion.p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
