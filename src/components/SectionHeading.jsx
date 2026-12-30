import { motion } from 'framer-motion';

export default function SectionHeading({ index, kicker, title, accent, subtitle, align = 'left' }) {
  const isCenter = align === 'center';

  return (
    <div className={`mb-14 md:mb-20 ${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className={`mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-[#ff2a4b] ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-[1px] w-8 bg-gradient-to-r from-[#ff2a4b] to-transparent" />
        <span>
          {index} // {kicker}
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl"
      >
        {title}{' '}
        {accent && <span className="text-crimson-gradient">{accent}</span>}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-base leading-relaxed text-[#c7b4b9] md:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
