import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Milk } from 'lucide-react';
import { site } from '@/lib/site';

export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          exit={{ opacity: 0, y: '-8%' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-dairy-600 to-dairy-800 shadow-card"
          >
            <Milk className="h-10 w-10 text-white" strokeWidth={1.6} />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="mt-6 font-display text-xl font-bold tracking-tight text-dairy-900"
          >
            {site.short}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="mt-1 text-sm text-dairy-700/70"
          >
            {site.name}
          </motion.p>
          <div className="mt-8 h-1 w-44 overflow-hidden rounded-full bg-dairy-100">
            <motion.div
              className="h-full w-1/2 rounded-full bg-gradient-to-r from-dairy-500 to-pasture-500"
              initial={{ x: '-100%' }}
              animate={{ x: '220%' }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
