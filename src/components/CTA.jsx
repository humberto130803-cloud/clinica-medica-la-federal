import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiPhone } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/95 to-primary/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(218,165,32,0.2)_0%,_transparent_50%)]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
            ¿Listo para cuidar tu{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light">
              salud y tu sonrisa
            </span>
            ?
          </h2>
          <p className="text-white/80 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
            Agenda tu cita hoy y descubre por qué somos la clínica preferida de David Centro. ¡Te esperamos!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href={`${siteConfig.whatsappLink}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-2xl text-lg font-bold shadow-lg shadow-green-500/30 transition-colors"
            >
              <FaWhatsapp className="text-2xl" />
              Agendar por WhatsApp
            </motion.a>
            <a
              href={`tel:+507${siteConfig.phone.replace(/-/g, '')}`}
              className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white px-10 py-5 rounded-2xl text-lg font-semibold border border-white/20 transition-colors backdrop-blur-sm"
            >
              <FiPhone className="text-xl" />
              Llamar: {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
