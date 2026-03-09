import { FiMapPin, FiPhone, FiInstagram } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const quickLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Promociones', href: '#promociones' },
  { label: 'Opiniones', href: '#opiniones' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Preguntas Frecuentes', href: '#faq' },
]

export default function Footer() {
  return (
    <footer className="bg-primary-dark pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt={siteConfig.name} className="h-12 w-12 rounded-lg object-cover" />
              <div>
                <h3 className="font-heading font-bold text-white text-lg">La Federal</h3>
                <span className="text-gold text-xs font-medium tracking-wider uppercase">Clínica Médica</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {siteConfig.tagline}. Medicina general, odontología y laboratorio clínico en el corazón de David Centro.
            </p>
            <div className="flex gap-3">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Instagram"
              >
                <FiInstagram />
              </a>
              <a
                href={`${siteConfig.whatsappLink}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FiMapPin className="text-gold mt-1 flex-shrink-0" />
                <span className="text-white/60 text-sm">{siteConfig.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-gold flex-shrink-0" />
                <span className="text-white/60 text-sm">{siteConfig.phone} / {siteConfig.cellphone}</span>
              </div>
              <div className="flex items-center gap-3">
                <FiInstagram className="text-gold flex-shrink-0" />
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-gold text-sm transition-colors"
                >
                  {siteConfig.instagram}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} {siteConfig.name}. Todos los derechos reservados.
          </p>
          <p className="text-white/40 text-xs">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/60 hover:text-gold transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
