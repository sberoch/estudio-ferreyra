export const SITE_NAME = "Estudio Contable Ferreyra"

export const CONTACT = {
  name: "Estudio Contable Ferreyra",
  title: "Soluciones Contables e Impositivas",
  university: "Universidad Nacional de la Patagonia San Juan Bosco (UNPSJB)",
  email: "soluciones@estudiocontableferreyra.com.ar",
  phone: "+54 297 452-5781",
  phone2: "+54 294 413-5473",
  whatsappUrl:
    "https://wa.me/5492974525781?text=Hola!%20Quisiera%20consultar%20sobre%20sus%20servicios",
  instagram: "estudio_contable_ferreyra",
  instagramUrl: "https://instagram.com/estudio_contable_ferreyra",
  facebookUrl:
    "https://www.facebook.com/Estudio-Contable-Ferreyra-101588311643014/",
  offices: [
    {
      name: "Comodoro Rivadavia, Chubut",
      address: "Alvear 1236, Comodoro Rivadavia, Chubut, Argentina",
    },
  ],
  hours: "Lunes a viernes de 10 a 18 hs",
}

export const TEAM = [
  {
    name: "Martin Ferreyra",
    title: "Contador Publico",
    university: "Egresado de UNPSJB",
    matricula: "Matricula 1847 - CPCCE Chubut",
    specialization: "Especialista en impuestos y planificacion fiscal",
  },
  {
    name: "Carolina Mendez",
    title: "Contadora Publica",
    university: "Egresada de UNPSJB",
    matricula: "Matricula 2103 - CPCCE Chubut",
    specialization: "Especialista en liquidacion de sueldos",
  },
  {
    name: "Lucas Ibarra",
    title: "Contador Publico",
    university: "Egresado de UNPSJB",
    matricula: "Matricula 2256 - CPCCE Chubut",
    specialization: null,
  },
]

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Sobre Nosotros", href: "/sobre-nosotros" },
  { label: "Contacto", href: "/contacto" },
]

export const SERVICES = [
  {
    slug: "impositivos",
    title: "Asesoramiento Impositivo",
    icon: "Receipt" as const,
    shortDescription:
      "No hace falta que te preocupes mas. Nos encargamos de la liquidacion de impuestos para que vos te dediques a tu negocio.",
    longDescription:
      "Brindamos asesoramiento integral en materia impositiva. Nos ocupamos de todas tus obligaciones tributarias a nivel nacional, provincial y municipal para que evites multas y optimices tu carga fiscal.",
    bullets: [
      "Tramitacion de inscripciones ante AFIP, DGI y organismos municipales",
      "Liquidacion mensual y anual de tributos nacionales, provinciales y municipales",
      "Monotributo y Responsables Inscriptos: altas, bajas, recategorizacion y asesoramiento",
      "Regimenes de Informacion y Retencion",
      "Confeccion y presentacion de moratorias y planes de facilidades de pago",
      "Planificacion fiscal para optimizar la carga impositiva",
      "Asistencia en la atencion de inspecciones y requerimientos",
    ],
  },
  {
    slug: "contables",
    title: "Asesoramiento Contable",
    icon: "BookOpen" as const,
    shortDescription:
      "Estados contables que expresan la situacion patrimonial y financiera de tu empresa a un momento determinado.",
    longDescription:
      "Nos encargamos de la organizacion contable integral de tu empresa o emprendimiento, desde la registracion hasta la elaboracion de estados contables y certificaciones.",
    bullets: [
      "Preparacion de Estados Contables (EECC)",
      "Confeccion de anexos y notas complementarias",
      "Organizacion contable de todo tipo de entes",
      "Elaboracion del plan de cuentas y registraciones contables",
      "Analisis y proyeccion de Estados Contables",
      "Certificaciones y servicios de aseguramiento",
      "Auditoria de Estados Contables",
    ],
  },
  {
    slug: "laborales",
    title: "Liquidacion de Sueldos",
    icon: "Users" as const,
    shortDescription:
      "Proceso de alta, baja y liquidacion de sueldos. Gestion laboral completa para tu equipo.",
    longDescription:
      "Gestionamos todo lo relacionado con tus empleados y obligaciones previsionales, desde la liquidacion de sueldos hasta el asesoramiento en normativa laboral vigente.",
    bullets: [
      "Liquidacion de sueldos, jornales y cargas sociales",
      "Confeccion y presentacion de declaraciones juradas",
      "Emision de recibos de haberes y registracion en el libro de sueldos",
      "Liquidaciones finales y certificaciones de servicios",
      "Inscripciones varias, altas y bajas de empleados",
      "Asistencia en la atencion de inspecciones laborales",
      "Asesoramiento en normativa laboral y convenios colectivos",
    ],
  },
  {
    slug: "societario",
    title: "Asesoramiento Societario",
    icon: "Building" as const,
    shortDescription:
      "Tenes la idea, el equipo y los fondos. No pierdas tiempo en tramites y gestiones administrativas.",
    longDescription:
      "Te acompanamos en la constitucion y administracion de tu sociedad. Nos ocupamos de todos los tramites y gestiones para que te concentres en hacer crecer tu empresa.",
    bullets: [
      "Constitucion de sociedades (SRL, SA, SAS)",
      "Tramites de inscripcion y habilitacion",
      "Confeccion de actas y documentacion societaria",
      "Modificaciones estatutarias",
      "Asesoramiento en estructura juridica optima",
      "Gestion ante organismos de control",
      "Planificacion y reorganizacion societaria",
    ],
  },
]

export const STATS = [
  { value: "10+", label: "Anos de experiencia" },
  { value: "3", label: "Profesionales matriculados" },
  { value: "300+", label: "Clientes activos" },
  { value: "1", label: "Oficina en Comodoro Rivadavia" },
]

export const TESTIMONIALS = [
  {
    name: "Roberto Alvarez",
    role: "Comerciante - Comodoro Rivadavia",
    quote:
      "Desde que empece a trabajar con el Estudio Ferreyra me olvide de los dolores de cabeza con los impuestos. Son claros, rapidos y siempre estan disponibles.",
  },
  {
    name: "Laura Perez",
    role: "Emprendedora gastronomica - Comodoro Rivadavia",
    quote:
      "Arranque mi negocio sin saber nada de tramites. Me guiaron desde el monotributo hasta que creci y pase a responsable inscripto. Excelente atencion.",
  },
  {
    name: "Diego Mansilla",
    role: "Dueno de PyME - Rada Tilly",
    quote:
      "Nos llevan los sueldos, los impuestos y la contabilidad. Tener todo en un mismo estudio simplifica mucho. Son muy profesionales y la atencion online es un golazo.",
  },
  {
    name: "Natalia Fuentes",
    role: "Profesional independiente - Comodoro Rivadavia",
    quote:
      "Lo mejor del estudio es la atencion en linea. No necesito ir a la oficina para nada, todo se resuelve rapido y de forma digital. Muy recomendable.",
  },
]
