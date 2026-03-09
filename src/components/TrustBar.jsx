import { motion } from 'framer-motion'
import { FiClock, FiMapPin, FiShield, FiHeart } from 'react-icons/fi'

const items = [
  { icon: FiClock, label: 'Horarios Amplios', detail: 'Desde las 6 a.m.' },
  { icon: FiMapPin, label: 'Ubicación Céntrica', detail: 'David Centro' },
  { icon: FiShield, label: 'Profesionales Capacitados', detail: 'Equipo experto' },
  { icon: FiHeart, label: 'Precios Accesibles', detail: 'Para toda la familia' },
]

export default function TrustBar() {
  return (
    <section className="relative bg-white py-6 -mt-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-3 p-3"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <item.icon className="text-primary text-xl" />
              </div>
              <div>
                <div className="font-heading font-semibold text-primary-dark text-sm">{item.label}</div>
                <div className="text-xs text-gray-500">{item.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
