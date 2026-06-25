/**
 * ============================================================
 * TECLINK — Data Layer
 * All static content data for the landing page
 * Centralized here so content is easy to update
 * ============================================================
 */

window.TecLinkData = {

  /* ── SERVICES ─────────────────────────────────────────── */
  services: [
    {
      icon: '🪛',
      title: 'Reparación Técnica',
      desc: 'Laptops, PCs, impresoras y equipos electrónicos reparados por especialistas con herramientas certificadas.',
      tag: 'Disponible 24/7',
      color: '#00d4ff'
    },
    {
      icon: '💧',
      title: 'Gasfitería',
      desc: 'Fugas de agua, instalaciones de tuberías, servicios sanitarios y reparaciones de emergencia en tu hogar.',
      tag: 'Emergencias',
      color: '#3b82f6'
    },
    {
      icon: '⚡',
      title: 'Electricidad',
      desc: 'Instalaciones eléctricas, cortocircuitos, tableros de control y luminarias. Trabajo seguro y garantizado.',
      tag: 'Certificados',
      color: '#f59e0b'
    },
    {
      icon: '🎨',
      title: 'Pintura',
      desc: 'Interiores y exteriores con acabados profesionales. Presupuesto por m² transparente antes de comenzar.',
      tag: 'Con portafolio',
      color: '#8b5cf6'
    },
    {
      icon: '🔑',
      title: 'Cerrajería',
      desc: 'Cambio de chapas, apertura de puertas, duplicado de llaves y sistemas de seguridad residencial.',
      tag: 'Urgencias',
      color: '#10b981'
    },
    {
      icon: '🏗️',
      title: 'Albañilería',
      desc: 'Pequeñas obras, remodelaciones, resanes de paredes y trabajos de construcción con maestros de obra.',
      tag: 'Proyectos',
      color: '#f97316'
    }
  ],

  /* ── HOW IT WORKS (STEPS) ─────────────────────────────── */
  steps: [
    {
      number: '01',
      icon: '🔍',
      title: 'Busca por GPS',
      desc: 'Ingresa el tipo de servicio que necesitas. TecLink detecta tu ubicación y muestra técnicos verificados cerca de ti en tiempo real.'
    },
    {
      number: '02',
      icon: '📋',
      title: 'Compara y elige',
      desc: 'Revisa perfiles verificados, calificaciones de otros clientes y cotizaciones detalladas. Sin sorpresas de precio.'
    },
    {
      number: '03',
      icon: '✅',
      title: 'Contrata con confianza',
      desc: 'Confirma el servicio, paga de forma segura dentro de la app y recibe tu comprobante digital con garantía post-servicio.'
    }
  ],

  /* ── TECHNICIANS (SHOWCASE) ───────────────────────────── */
  technicians: [
    {
      emoji: '⚡',
      name: 'Carlos Ruiz',
      specialty: 'Electricista',
      stars: 4.9,
      reviews: 87,
      location: 'San Juan de Lurigancho',
      badge: '✅ Verificado',
      time: '~8 min'
    },
    {
      emoji: '🎨',
      name: 'Luis Torres',
      specialty: 'Pintor Profesional',
      stars: 4.8,
      reviews: 64,
      location: 'Miraflores',
      badge: '✅ Verificado',
      time: '~12 min'
    },
    {
      emoji: '💧',
      name: 'Roberto Quispe',
      specialty: 'Gasfitero',
      stars: 5.0,
      reviews: 112,
      location: 'San Borja',
      badge: '✅ Verificado',
      time: '~6 min'
    },
    {
      emoji: '🪛',
      name: 'Miguel Sánchez',
      specialty: 'Técnico en Electrónica',
      stars: 4.7,
      reviews: 45,
      location: 'La Molina',
      badge: '✅ Verificado',
      time: '~15 min'
    },
    {
      emoji: '🔑',
      name: 'Jorge Mendoza',
      specialty: 'Cerrajero',
      stars: 4.9,
      reviews: 73,
      location: 'Lince',
      badge: '✅ Verificado',
      time: '~10 min'
    },
    {
      emoji: '🏗️',
      name: 'Antonio Flores',
      specialty: 'Maestro de Obra',
      stars: 4.8,
      reviews: 38,
      location: 'Barranco',
      badge: '✅ Verificado',
      time: '~20 min'
    }
  ],

  /* ── METRICS ─────────────────────────────────────────────── */
  metrics: [
    {
      icon: '👨‍🔧',
      value: '100+',
      label: 'Técnicos verificados',
      desc: 'Meta en el primer semestre de operación en Lima Metropolitana'
    },
    {
      icon: '🛠️',
      value: '300',
      label: 'Servicios al mes',
      desc: 'Servicios completados mensuales como objetivo inicial de operación'
    },
    {
      icon: '⏱️',
      value: '15 min',
      label: 'Tiempo promedio',
      desc: 'Desde la búsqueda hasta la confirmación del servicio en campo'
    },
    {
      icon: '😊',
      value: '80%',
      label: 'Satisfacción',
      desc: 'Tasa de satisfacción del usuario objetivo en los primeros meses'
    },
    {
      icon: '🔄',
      value: '60%',
      label: 'Retención',
      desc: 'Usuarios que vuelven a contratar en los primeros 90 días'
    },
    {
      icon: '📉',
      value: '-50%',
      label: 'Tasa de abandono',
      desc: 'Reducción del abandono durante el proceso de contratación'
    }
  ],

  /* ── TEAM MEMBERS ─────────────────────────────────────── */
  team: [
    {
      name: 'Juan Alarcón',
      role: 'UX/UI & Backend',
      id: 'u202510478',
      photo: 'Juan Ignbacio.png'
    },
    {
      name: 'Matheo Astudillo',
      role: 'Ing. Software / Tester',
      id: 'u202517618',
      photo: 'Matheo.png'
    },
    {
      name: 'Aaron Borja',
      role: 'Frontend Developer',
      id: 'u202513475',
      photo: 'Aaron.png'
    },
    {
      name: 'Luis Fabian',
      role: 'Backend & Arquitectura',
      id: 'u20251E028',
      photo: 'Fabian.png'
    },
    {
      name: 'Jose Silva',
      role: 'Líder de Análisis',
      id: 'u20251B345',
      photo: 'Jose.png'
    },
    {
      name: 'Nicolas Takayama',
      role: 'QA & Seguridad',
      id: 'u202519339',
      photo: 'Nicolas.png'
    },
    {
      name: 'Joaquin Valenzuela',
      role: 'DevOps & Despliegue',
      id: 'u202512763',
      photo: 'Joaquin.png'
    }
  ],

  /* ── TESTIMONIALS ─────────────────────────────────────── */
  testimonials: [
    {
      text: 'Tenía una fuga de agua a las 11pm y en 8 minutos ya tenía un gasfitero verificado en camino. Jamás pensé que fuera tan rápido. El precio fue exactamente lo que acordamos, sin sorpresas.',
      author: 'Andrea N.',
      role: 'Ama de casa · Surco',
      avatar: '👩',
      stars: 5
    },
    {
      text: 'Como técnico electricista, antes conseguía clientes solo por referencias. Con TecLink tengo un perfil verificado y recibo solicitudes cercanas automáticamente. Mis ingresos subieron un 40%.',
      author: 'José M.',
      role: 'Electricista certificado · La Molina',
      avatar: '👨‍🔧',
      stars: 5
    },
    {
      text: 'Me da mucha tranquilidad saber que el técnico tiene antecedentes revisados y que puedo ver las reseñas de otros clientes reales. Por fin una app que entiende la desconfianza que genera contratar a un desconocido.',
      author: 'Patricia R.',
      role: 'Profesional · Miraflores',
      avatar: '👩‍💼',
      stars: 5
    },
    {
      text: 'El chat integrado es genial. Pude explicar el problema con fotos, negociar el precio y coordinar el horario, todo sin salir de la app. El pago fue seguro y recibí mi comprobante al instante.',
      author: 'Carlos V.',
      role: 'Propietario · San Isidro',
      avatar: '👨',
      stars: 5
    }
  ]
};
