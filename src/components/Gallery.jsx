import { motion } from 'framer-motion'

const images = [
  { src: '/clinic-exterior.jpg', alt: 'Fachada de la clínica', span: 'col-span-2 row-span-2' },
  { src: '/odontologia.jpg', alt: 'Servicio de odontología', span: '' },
  { src: '/ortodoncia.jpg', alt: 'Ortodoncia', span: '' },
  { src: '/protesis.jpg', alt: 'Prótesis dentales', span: '' },
  { src: '/laboratorio-servicios.jpg', alt: 'Servicios de laboratorio', span: '' },
  { src: '/medicina-general.jpg', alt: 'Medicina general', span: 'col-span-2' },
  { src: '/dentist-day.jpg', alt: 'Equipo odontológico', span: '' },
  { src: '/laboratorio-promo.jpg', alt: 'Laboratorio clínico', span: '' },
]

export default function Gallery() {
  return (
    <section className="bg-surface py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Galería</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-primary-dark mt-2 mb-4">
            Conoce nuestras <span className="text-accent">instalaciones</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`${img.span} rounded-2xl overflow-hidden group relative`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-sm font-medium">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
