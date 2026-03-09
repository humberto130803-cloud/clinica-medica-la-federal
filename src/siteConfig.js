export const siteConfig = {
  name: 'Clínica Médica La Federal',
  tagline: 'Tu sonrisa en manos profesionales',
  subtitle: 'Medicina General · Odontología · Laboratorio Clínico',
  description: 'Clínica médica y dental en el corazón de David Centro. Múltiples especialidades bajo un solo techo, horarios amplios y precios accesibles para toda la familia.',
  phone: '730-7263',
  cellphone: '6288-7173',
  whatsappLink: 'https://wa.me/50762887173',
  whatsappMessage: '¡Hola! Me gustaría agendar una cita en Clínica Médica La Federal.',
  instagram: '@clinicamedicalafederal',
  instagramUrl: 'https://www.instagram.com/clinicamedicalafederal',
  address: 'Frente al Canal Bank, Plaza del 123, David Centro, Chiriquí',
  addressShort: 'Plaza del 123, David Centro',
  mapQuery: 'Clínica+Médica+La+Federal+David+Chiriquí+Panamá',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d-82.4308!3d8.4284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa61634ba429c3b%3A0x4a6bab649f03a66!2sCl%C3%ADnica%20M%C3%A9dica%20La%20Federal!5e0!3m2!1ses!2spa!4v1700000000000',

  hours: [
    { day: 'Lunes a Viernes', time: '6:00 a.m. – 8:00 p.m.' },
    { day: 'Sábado', time: '7:00 a.m. – 8:00 p.m.' },
    { day: 'Domingo', time: '8:00 a.m. – 2:00 p.m.' },
  ],

  services: [
    {
      id: 'medicina',
      title: 'Medicina General',
      description: 'Consultas médicas generales con profesionales altamente capacitados. Atención para toda la familia.',
      icon: 'stethoscope',
    },
    {
      id: 'odontologia',
      title: 'Odontología',
      description: 'Servicios dentales generales: limpiezas, extracciones, restauraciones y más. Tu sonrisa en manos profesionales.',
      icon: 'tooth',
    },
    {
      id: 'ortodoncia',
      title: 'Ortodoncia',
      description: 'Colocación de brackets con jornadas especiales. ¡Consulta por nuestras promociones sin abono inicial!',
      icon: 'braces',
    },
    {
      id: 'protesis',
      title: 'Prótesis Dentales',
      description: 'Dale otra oportunidad a tu sonrisa. Consulta y colocación de prótesis dentales con los mejores especialistas.',
      icon: 'denture',
    },
    {
      id: 'laboratorio',
      title: 'Laboratorio Clínico',
      description: 'Análisis de sangre, orina, detección de colesterol, diabetes y paquetes de chequeo de salud. Alianza con HEMOLAB.',
      icon: 'flask',
    },
    {
      id: 'carnet',
      title: 'Carnet de Manipulación de Alimentos',
      description: 'Paquete completo de exámenes de laboratorio para obtener tu carnet de manipulación de alimentos.',
      icon: 'certificate',
    },
  ],

  promotions: [
    {
      title: 'Ortodoncia sin Abono Inicial',
      description: 'Jornadas especiales de colocación de brackets. ¡Sin abono inicial!',
      cta: 'Consultar disponibilidad',
      highlight: true,
    },
    {
      title: 'Carnet de Manipulación de Alimentos',
      description: 'Paquete completo de exámenes de laboratorio',
      price: 'B/. 25.00',
      cta: 'Agendar cita',
      highlight: false,
    },
  ],

  reviews: [
    {
      name: 'Monicka Morales',
      text: 'Excelentes profesionales altamente capacitados, todo muy amables y atentos. ¡Súper Recomendada!',
      stars: 5,
    },
    {
      name: 'Sara Meneses',
      text: 'Son muy amables, excelentes precios y buen ortodoncista.',
      stars: 5,
    },
    {
      name: 'Claudia Morales',
      text: 'Excelentes médicos y excelente servicio. Hay médicos todo el tiempo, todo en un solo lugar y súper céntrico.',
      stars: 5,
    },
    {
      name: 'Ana Morales',
      text: 'Me encantó la atención. Fui a Odontología y me fue súper.',
      stars: 5,
    },
    {
      name: 'Yenni Smith',
      text: 'La clínica médica La Federal cuenta con un personal altamente capacitado y con una atención de suma calidad. Felicito a todos los doctores, doctoras y sobre todo al personal de Enfermería por su cálida atención.',
      stars: 5,
    },
    {
      name: 'Anisabel González',
      text: 'Excelentes doctores y muy buena atención!!!',
      stars: 5,
    },
  ],

  faq: [
    {
      question: '¿Necesito cita previa para medicina general?',
      answer: 'No es necesario. Atendemos por orden de llegada durante todo nuestro horario de atención. También puedes escribirnos por WhatsApp para consultar disponibilidad.',
    },
    {
      question: '¿Cuáles son los requisitos para ortodoncia?',
      answer: 'Te invitamos a contactarnos por WhatsApp o visitarnos en la clínica para conocer los requisitos y las fechas de nuestras jornadas de colocación de brackets.',
    },
    {
      question: '¿Aceptan seguros médicos?',
      answer: 'Te recomendamos contactarnos directamente para consultar sobre los seguros que aceptamos y las opciones de pago disponibles.',
    },
    {
      question: '¿Dónde están ubicados exactamente?',
      answer: 'Estamos en la Plaza del 123, frente al Canal Bank, en David Centro, Chiriquí. ¡Muy fácil de encontrar!',
    },
    {
      question: '¿Atienden los domingos?',
      answer: 'Sí, abrimos los domingos de 8:00 a.m. a 2:00 p.m. para tu comodidad.',
    },
    {
      question: '¿Qué incluye el paquete de Carnet de Manipulación de Alimentos?',
      answer: 'Incluye todos los exámenes de laboratorio necesarios para obtener tu carnet. El paquete completo tiene un costo de B/. 25.00.',
    },
  ],

  differentiators: [
    { label: 'Ubicación Céntrica', detail: 'David Centro, fácil acceso' },
    { label: 'Horarios Amplios', detail: 'Desde las 6:00 a.m.' },
    { label: 'Todo en un Solo Lugar', detail: 'Múltiples especialidades' },
    { label: 'Precios Accesibles', detail: 'Para toda la familia' },
  ],
}
