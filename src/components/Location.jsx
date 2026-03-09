import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiClock, FiInstagram } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="relative py-20 md:py-28 bg-surface overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Encuéntranos</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-primary-dark mt-2 mb-4">
            Visítanos en <span className="text-accent">David Centro</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="text-accent text-xl" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-primary-dark mb-1">Dirección</h3>
                  <p className="text-gray-600 text-sm">{siteConfig.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <FiPhone className="text-primary text-xl" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-primary-dark mb-1">Teléfonos</h3>
                  <p className="text-gray-600 text-sm">Fijo: {siteConfig.phone}</p>
                  <p className="text-gray-600 text-sm">Cel: {siteConfig.cellphone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <FiInstagram className="text-gold text-xl" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-primary-dark mb-1">Instagram</h3>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-sm hover:underline"
                  >
                    {siteConfig.instagram}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <FiClock className="text-primary text-xl" />
                <h3 className="font-heading font-semibold text-primary-dark">Horarios</h3>
              </div>
              <div className="space-y-3">
                {siteConfig.hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center text-sm">
                    <span className="text-gray-700 font-medium">{h.day}</span>
                    <span className="text-primary font-semibold bg-primary/5 px-3 py-1 rounded-full text-xs">
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={`${siteConfig.whatsappLink}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-2xl font-bold transition-all hover:scale-[1.02] w-full shadow-lg shadow-green-500/20"
            >
              <FaWhatsapp className="text-2xl" />
              Escríbenos por WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 rounded-2xl overflow-hidden shadow-lg border border-gray-200 min-h-[400px]"
          >
            <iframe
              src={`https://www.google.com/maps?q=${siteConfig.mapQuery}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Clínica Médica La Federal"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
