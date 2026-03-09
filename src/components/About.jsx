import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'

const features = [
  'Múltiples especialidades bajo un solo techo',
  'Horarios amplios: abrimos desde las 6:00 a.m.',
  'Atención los 7 días de la semana',
  'Ubicación céntrica en David Centro',
  'Precios accesibles para toda la familia',
  'Personal altamente capacitado y amable',
]

export default function About() {
  return (
    <section id="nosotros" className="relative bg-surface py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/odontologia.jpg"
                alt="Servicio de odontología"
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
              <img
                src="/medicina-general.jpg"
                alt="Medicina general"
                className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3"
            >
              <span className="text-3xl font-heading font-bold text-gold">7</span>
              <div className="text-sm leading-tight">
                <div className="font-semibold">Días a la</div>
                <div className="text-white/80">semana abiertos</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Sobre Nosotros</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-primary-dark mt-2 mb-6">
              Tu salud y tu sonrisa,{' '}
              <span className="text-accent">nuestra prioridad</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              En Clínica Médica La Federal ofrecemos atención médica y dental de calidad en el corazón de David.
              Nuestro equipo de profesionales está comprometido con brindarte el mejor servicio, en un ambiente
              cálido y accesible para toda la familia.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-2"
                >
                  <FiCheckCircle className="text-primary mt-1 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{f}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
