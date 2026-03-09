import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiMinus } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

function FAQItem({ item, isOpen, toggle }) {
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-5 px-1 text-left group"
      >
        <span className={`font-heading font-semibold text-lg pr-8 transition-colors ${isOpen ? 'text-primary' : 'text-primary-dark group-hover:text-primary'}`}>
          {item.question}
        </span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-primary/10 text-primary'}`}>
          {isOpen ? <FiMinus /> : <FiPlus />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 px-1 text-gray-600 leading-relaxed">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-white py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-primary-dark mt-2 mb-4">
              Preguntas <span className="text-accent">Frecuentes</span>
            </h2>
            <p className="text-gray-500 mb-6">
              ¿Tienes alguna duda? Aquí encontrarás las respuestas a las preguntas más comunes. Si necesitas más información, no dudes en contactarnos.
            </p>
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80"
              alt="Consulta médica"
              className="rounded-2xl shadow-lg w-full h-64 object-cover hidden lg:block"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-surface rounded-2xl p-6 md:p-8"
          >
            {siteConfig.faq.map((item, i) => (
              <FAQItem
                key={i}
                item={item}
                isOpen={openIndex === i}
                toggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
