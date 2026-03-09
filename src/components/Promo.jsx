import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiTag, FiArrowRight } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Promo() {
  return (
    <section id="promociones" className="relative py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/95 via-primary-dark/90 to-primary/85" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-gold/20 text-gold px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <FiTag />
            Ofertas Especiales
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Promociones <span className="text-gold">Vigentes</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {siteConfig.promotions.map((promo, i) => (
            <motion.div
              key={promo.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative rounded-3xl overflow-hidden ${
                promo.highlight
                  ? 'bg-gradient-to-br from-gold/20 to-gold/5 border-2 border-gold/40'
                  : 'bg-white/10 border border-white/20'
              } backdrop-blur-sm p-8`}
            >
              {promo.highlight && (
                <div className="absolute top-4 right-4 bg-gold text-primary-dark text-xs font-bold px-3 py-1 rounded-full">
                  POPULAR
                </div>
              )}
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">{promo.highlight ? '🦷' : '🔬'}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-xl text-white mb-2">{promo.title}</h3>
                  <p className="text-white/70 text-sm mb-4">{promo.description}</p>
                  {promo.price && (
                    <div className="mb-4">
                      <span className="font-heading font-extrabold text-3xl text-gold">{promo.price}</span>
                    </div>
                  )}
                  <a
                    href={`${siteConfig.whatsappLink}?text=${encodeURIComponent(`Hola, me interesa la promoción: ${promo.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-105"
                  >
                    <FaWhatsapp />
                    {promo.cta}
                    <FiArrowRight />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
