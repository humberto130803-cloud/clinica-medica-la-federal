import { motion } from 'framer-motion'
import { FaStethoscope, FaTooth, FaFlask, FaCertificate } from 'react-icons/fa'
import { TbDental } from 'react-icons/tb'
import { MdOutlineHealthAndSafety } from 'react-icons/md'
import { siteConfig } from '../siteConfig'

const iconMap = {
  stethoscope: FaStethoscope,
  tooth: FaTooth,
  braces: TbDental,
  denture: MdOutlineHealthAndSafety,
  flask: FaFlask,
  certificate: FaCertificate,
}

const bgImages = [
  'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=60',
  'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=60',
  'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=60',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=60',
  'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&q=60',
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=60',
]

export default function Services() {
  return (
    <section id="servicios" className="relative py-20 md:py-28 bg-white overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-gold to-accent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Nuestros Servicios</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-primary-dark mt-2 mb-4">
            Todo lo que necesitas en{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">un solo lugar</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Ofrecemos una amplia gama de servicios médicos y dentales para cuidar de ti y tu familia.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <img src={bgImages[i]} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-primary-dark/85" />
                </div>
                <div className="relative p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 group-hover:bg-white/20 flex items-center justify-center mb-5 transition-colors duration-500">
                    <Icon className="text-2xl text-primary group-hover:text-gold transition-colors duration-500" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-primary-dark group-hover:text-white mb-3 transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 group-hover:text-white/80 text-sm leading-relaxed transition-colors duration-500">
                    {service.description}
                  </p>
                </div>
                <div className="relative px-8 pb-6">
                  <a
                    href={`${siteConfig.whatsappLink}?text=${encodeURIComponent(`Hola, me interesa el servicio de ${service.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-gold transition-colors duration-500"
                  >
                    Consultar
                    <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
