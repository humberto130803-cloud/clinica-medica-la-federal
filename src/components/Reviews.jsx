import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const reviews = siteConfig.reviews

  const next = () => setCurrent((p) => (p + 1) % reviews.length)
  const prev = () => setCurrent((p) => (p - 1 + reviews.length) % reviews.length)

  return (
    <section id="opiniones" className="relative py-20 md:py-28 bg-white overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Testimonios</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-primary-dark mt-2 mb-4">
            Lo que dicen nuestros <span className="text-accent">pacientes</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-surface to-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm"
              >
                <FaQuoteLeft className="text-4xl text-primary/15 mb-6" />
                <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 italic">
                  "{reviews[current].text}"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-heading font-bold text-lg">
                      {reviews[current].name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-heading font-semibold text-primary-dark">{reviews[current].name}</div>
                      <div className="text-sm text-gray-500">Paciente verificado · Google</div>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: reviews[current].stars }).map((_, j) => (
                      <FaStar key={j} className="text-gold text-lg" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-colors"
                aria-label="Anterior"
              >
                <FiChevronLeft />
              </button>
              <div className="flex gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      i === current ? 'bg-primary w-8' : 'bg-primary/20'
                    }`}
                    aria-label={`Ver reseña ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-colors"
                aria-label="Siguiente"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
