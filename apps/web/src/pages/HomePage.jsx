import React, { useState } from 'react';
import Helmet from 'react-helmet';
import { motion } from 'framer-motion';
import {
  ChefHat, Check, Clock, CalendarDays, Flame, Scale, Boxes, Lightbulb, Plug, Droplets,
  Sparkles, Ruler, Warehouse, ShieldCheck, TrendingUp, MapPin, Rocket, PiggyBank,
  Bike, Mail, Phone, Menu, X, ArrowRight, Instagram, Facebook,
} from 'lucide-react';

const WA_MSG = encodeURIComponent('Hola. Estoy interesado en alquilar una cocina en Delicias Ocultas. Quisiera recibir información.');
const WA = `https://wa.me/573174288742?text=${WA_MSG}`;
const LOGO = '/images/logo-delicias-ocultas.jpg';
const HERO = '/images/cocina-dotada-general.jpeg';
const ABOUT = 'https://images.hostinger.com/7035e85e-c384-4172-bd57-b7012c937779.png';
const P = {
  general: '/images/cocina-dotada-general.jpeg',
  lavado: '/images/cocina-dotada-lavado.jpeg',
  horno: '/images/cocina-dotada-coccion.jpeg',
  estufa: '/images/cocina-dotada-coccion.jpeg',
  vacio: '/images/cocina-contrato-03.jpg',
};

const COCINAS_DOTADAS = [
  [P.general, 'Vista general de una cocina industrial dotada'],
  [P.estufa, 'Área de cocción con plancha, estufas y campana extractora'],
  [P.lavado, 'Área de lavado y preparación con equipos industriales'],
];

const ESPACIOS_DISPONIBLES = [
  ['/images/cocina-contrato-01.jpg', 'Espacio disponible con acabados sanitarios y puntos eléctricos'],
  ['/images/cocina-contrato-02.jpg', 'Área disponible con drenaje y conexiones listas'],
  ['/images/cocina-contrato-03.jpg', 'Cocina disponible para adecuar según tu operación'],
  ['/images/cocina-contrato-04.jpg', 'Vista amplia de espacio de cocina disponible'],
];

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={fade}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

const NAV = [
  ['Nosotros', '#nosotros'],
  ['Servicios', '#servicios'],
  ['La cocina', '#incluye'],
  ['Galería', '#galeria'],
  ['Cómo funciona', '#como'],
  ['FAQ', '#faq'],
];

const INCLUYE = [
  [Ruler, 'Mesones industriales', 'Acero inoxidable, amplios y resistentes.'],
  [Droplets, 'Lavaplatos industriales', 'Poza profunda y desagüe adecuado.'],
  [ChefHat, 'Área de preparación', 'Espacio limpio y ordenado para producir.'],
  [Sparkles, 'Área de lavado', 'Zona separada para higiene total.'],
  [Flame, 'Horno industrial y estufas', 'Horno de convección, plancha y fogones.'],
  [Scale, 'Balanza digital', 'Control exacto de porciones e insumos.'],
  [Boxes, 'Almacenamiento', 'Estantería, congelación y refrigeración.'],
  [Lightbulb, 'Excelente iluminación', 'Luz blanca uniforme en toda el área.'],
  [Plug, 'Instalaciones eléctricas', 'Puntos suficientes y contador independiente.'],
  [Warehouse, 'Puntos hidráulicos', 'Agua y gas listos para conectar.'],
  [ShieldCheck, 'Conexiones listas', 'Campana extractora y ductos operativos.'],
  [Sparkles, 'Espacios higienizados', 'Cumplimiento sanitario asesorado.'],
];

const BENEFICIOS = [
  [Rocket, 'Empieza a producir el mismo día'],
  [PiggyBank, 'Ahorra millones en infraestructura'],
  [Flame, 'No compres equipos industriales'],
  [TrendingUp, 'Reduce tus costos fijos'],
  [ArrowRight, 'Escala rápidamente'],
  [CalendarDays, 'Flexibilidad total de horarios'],
  [MapPin, 'Ubicación estratégica en El Poblado'],
  [ShieldCheck, 'Imagen profesional para tu marca'],
  [Bike, 'Ideal para domicilios'],
  [Sparkles, 'Espacios completamente higienizados'],
];

const PASOS = [
  ['Nos contactas', 'Escríbenos por WhatsApp o déjanos tus datos. Respondemos el mismo día.'],
  ['Agendamos una visita', 'Conoces la cocina, los equipos y la zona de entrega para domiciliarios.'],
  ['Escoges el plan', 'Semanas o meses, con el metraje que se ajusta a tu producción.'],
  ['Empiezas a cocinar', 'Entregamos la cocina lista para operar. Tú solo llegas y produces.'],
];

const FAQS = [
  ['¿Qué incluye el alquiler?', 'Incluye la cocina dotada con mesones, lavaplatos, horno, estufas, campana, balanza, almacenamiento, iluminación, puntos eléctricos e hidráulicos, además de mantenimiento, administración, zona de entrega para domiciliarios, corredores, zona de basuras y de cargue y descargue. Los servicios públicos se cobran por consumo, ya que cada cocina tiene contadores independientes.'],
  ['¿Puedo alquilar por semanas?', 'Sí. El plan por semanas está pensado para emprendedores, lanzamientos, validación de productos y eventos. Empiezas de inmediato y sin contratos largos.'],
  ['¿Hay permanencia mínima?', 'En el plan por semanas no hay contratos largos. En el plan por meses se firma un contrato de concesión de uso de espacio con condiciones claras y flexibles según tu proyección.'],
  ['¿Puedo recibir domicilios?', 'Claro. Nuestras cocinas están diseñadas para delivery: los domiciliarios tienen una zona exclusiva de espera y entrega, sin atravesar las áreas de producción.'],
  ['¿Cómo agendo una visita?', 'Escríbenos por WhatsApp al 3174288742, llena el formulario de esta página o envíanos un correo a sasrginversiones@gmail.com y coordinamos la visita.'],
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl divide-y divide-neutral-200 border-t border-neutral-200">
      {FAQS.map(([q, a], idx) => (
        <div key={q}>
          <button
            onClick={() => setOpen(open === idx ? -1 : idx)}
            aria-expanded={open === idx}
            className="flex w-full items-center justify-between gap-6 py-6 text-left"
          >
            <span className="font-display text-lg font-bold sm:text-xl">{q}</span>
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[hsl(var(--cream))] text-primary transition-transform duration-200 ${open === idx ? 'rotate-45' : ''}`}>
              <span className="text-xl leading-none">+</span>
            </span>
          </button>
          {open === idx && <p className="max-w-2xl pb-6 leading-relaxed text-neutral-600">{a}</p>}
        </div>
      ))}
    </div>
  );
}

function Contacto() {
  const [form, setForm] = useState({ nombre: '', empresa: '', correo: '', telefono: '', tipo: '', plan: 'Cocina por semanas', mensaje: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const t = `Hola Delicias Ocultas. Soy ${form.nombre}${form.empresa ? ` de ${form.empresa}` : ''}.
Correo: ${form.correo}
Teléfono: ${form.telefono}
Tipo de negocio: ${form.tipo}
Plan de interés: ${form.plan}
Mensaje: ${form.mensaje}`;
    window.open(`https://wa.me/573174288742?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
  };

  const field = 'w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20';

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre" className="text-sm font-medium">Nombre</label>
        <input id="nombre" required value={form.nombre} onChange={set('nombre')} className={field} placeholder="Tu nombre completo" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="empresa" className="text-sm font-medium">Empresa o marca</label>
        <input id="empresa" value={form.empresa} onChange={set('empresa')} className={field} placeholder="Nombre de tu negocio" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="correo" className="text-sm font-medium">Correo</label>
        <input id="correo" type="email" required value={form.correo} onChange={set('correo')} className={field} placeholder="tucorreo@ejemplo.com" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="telefono" className="text-sm font-medium">Teléfono</label>
        <input id="telefono" required value={form.telefono} onChange={set('telefono')} className={field} placeholder="300 000 0000" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="tipo" className="text-sm font-medium">Tipo de negocio</label>
        <input id="tipo" value={form.tipo} onChange={set('tipo')} className={field} placeholder="Repostería, catering, delivery..." />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="plan" className="text-sm font-medium">Plan de interés</label>
        <select id="plan" value={form.plan} onChange={set('plan')} className={field}>
          <option>Cocina por semanas</option>
          <option>Cocina por meses</option>
          <option>Centro de producción</option>
          <option>Almacenamiento</option>
        </select>
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="mensaje" className="text-sm font-medium">Mensaje</label>
        <textarea id="mensaje" rows={4} value={form.mensaje} onChange={set('mensaje')} className={field} placeholder="Cuéntanos qué produces y cuándo quieres empezar." />
      </div>
      <button type="submit" className="sm:col-span-2 mt-2 min-h-[56px] w-full rounded-2xl bg-primary px-8 text-lg font-semibold text-white shadow-[0_18px_40px_-18px_rgba(225,75,37,0.7)] transition hover:brightness-95 active:scale-[0.985]">
        Solicitar información
      </button>
      <p className="sm:col-span-2 text-center text-sm text-neutral-500">También puedes escribirnos directamente al 317 428 8742 o a sasrginversiones@gmail.com</p>
    </form>
  );
}

function HomePage() {
  const [nav, setNav] = useState(false);

  return (
    <div className="bg-white">
      <Helmet>
        <title>Delicias Ocultas | Alquiler de cocinas ocultas y ghost kitchen en Medellín</title>
        <meta name="description" content="Alquila cocinas ocultas completamente equipadas en El Poblado, Medellín. Ghost kitchen y dark kitchen por semanas o meses para emprendedores, restaurantes, repostería, catering y delivery." />
        <meta name="keywords" content="Ghost Kitchen Medellín, Cocina Oculta Medellín, Alquiler Cocina Industrial Medellín, Cocinas Compartidas Medellín, Cocina para Emprendedores, Espacios para Producción de Alimentos, Dark Kitchen Medellín" />
      </Helmet>

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <img src={LOGO} alt="Logo Delicias Ocultas" className="h-12 w-12 rounded-full object-cover" width="48" height="48" />
            <span className="font-display text-lg font-extrabold leading-none">Delicias<br />Ocultas</span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} className="text-sm font-medium text-neutral-600 transition hover:text-primary">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contacto" className="hidden min-h-[44px] items-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition hover:brightness-95 active:scale-95 sm:inline-flex">Solicitar cotización</a>
            <button onClick={() => setNav(!nav)} aria-label="Abrir menú" className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 lg:hidden">
              {nav ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {nav && (
          <div className="border-t border-black/5 bg-white px-5 pb-6 pt-2 lg:hidden">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setNav(false)} className="block border-b border-neutral-100 py-3 font-medium">{l}</a>
            ))}
            <a href="#contacto" onClick={() => setNav(false)} className="mt-4 flex min-h-[48px] items-center justify-center rounded-full bg-primary font-semibold text-white">Solicitar cotización</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative flex min-h-[100dvh] items-center overflow-hidden">
        <img src={HERO} alt="Cocina industrial completamente equipada en Medellín" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />
        <div className="relative mx-auto w-full max-w-[80rem] px-5 py-24 sm:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--cream))]/95 px-4 py-2 text-sm font-semibold text-[#8c2703]">
              <MapPin className="h-4 w-4" /> El Poblado, Medellín · Zona de los Parra
            </span>
            <h1 className="font-display mt-6 text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              La cocina que tu negocio necesita para <span className="text-[hsl(var(--accent))]">empezar a vender desde hoy.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
              Nuestras cocinas dotadas se alquilan por horas, días, semanas o por proyecto. Si buscas un espacio sin dotación para adecuar a tu medida, contamos con contratos desde un año.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contacto" className="inline-flex min-h-[56px] items-center justify-center rounded-full bg-primary px-8 text-base font-semibold text-white shadow-[0_18px_45px_-15px_rgba(225,75,37,0.8)] transition hover:brightness-95 active:scale-[0.98]">Solicitar cotización</a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center justify-center rounded-full bg-white px-8 text-base font-semibold text-neutral-900 transition hover:bg-[hsl(var(--cream))] active:scale-[0.98]">Hablar por WhatsApp</a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {['Cocina completamente equipada', 'Lista para operar', 'Flexibilidad total'].map((t) => (
                <li key={t} className="flex items-center gap-2 text-white/90">
                  <Check className="h-5 w-5 text-[hsl(var(--lime))]" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-black/5 bg-[#0D0D0D] py-4">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-10">
              {['Ghost Kitchen', 'Dark Kitchen', 'Repostería', 'Catering', 'Delivery', 'Centro de producción', 'Marcas de comida', 'Emprendedores'].map((w) => (
                <span key={w} className="font-display flex items-center gap-10 text-lg font-bold uppercase tracking-wide text-white/85">
                  {w} <span className="text-primary">•</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* NOSOTROS */}
      <section id="nosotros" className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <img src={ABOUT} alt="Emprendedores gastronómicos empacando domicilios en una cocina oculta" className="w-full rounded-[2rem] object-cover shadow-[0_30px_80px_-40px_rgba(13,13,13,0.5)]" loading="lazy" />
              <div className="absolute -bottom-6 -right-4 hidden rounded-3xl bg-primary px-6 py-5 text-white shadow-xl sm:block">
                <p className="font-display text-3xl font-extrabold leading-none">30%</p>
                <p className="text-sm text-white/90">de descuento en asesoría sanitaria</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-4">
              <img src={LOGO} alt="Logo Delicias Ocultas" className="h-16 w-16 rounded-full object-cover shadow-md" loading="lazy" />
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">¿Qué es Delicias Ocultas?</p>
            </div>
            <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">Espacios profesionales donde puedes producir de inmediato</h2>
            <p className="mt-6 text-lg leading-relaxed text-neutral-600">
              Somos una empresa familiar de Inversiones Restrepo Guzmán SAS. Alquilamos cocinas industriales adecuadas, con cumplimiento de la normativa sanitaria vigente, para domicilios y centros de producción. Puedes elegir espacios con dotación de equipos y menaje, o sin dotación para adecuarlos a las necesidades de tu operación.
            </p>
            <blockquote className="font-display mt-8 rounded-[1.75rem] border-l-4 border-primary bg-[hsl(var(--cream))] p-7 text-xl font-bold leading-snug sm:text-2xl">
              «No inviertas cientos de millones montando una cocina. Nosotros ya hicimos esa inversión por ti.»
            </blockquote>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all">
              Cuéntanos tu proyecto <ArrowRight className="h-5 w-5" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="bg-[hsl(var(--cream))] py-24 sm:py-32">
        <div className="mx-auto max-w-[80rem] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Servicios</p>
            <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">Escoge el plan que va al ritmo de tu negocio</h2>
          </Reveal>
          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            {[
              { icon: Clock, t: 'Cocina por horas, días, semanas o proyecto', d: 'Perfecta para emprendedores, lanzamientos, validación culinaria, estandarización de recetas y eventos.', b: ['Cocina completamente dotada', 'Sin contratos largos', 'Empieza inmediatamente', 'Servicios públicos y mantenimiento preventivo de equipos incluidos'], cta: 'Quiero más información', dark: false },
              { icon: CalendarDays, t: 'Cocina por meses', d: 'Ideal para negocios establecidos y marcas en crecimiento.', b: ['Espacio permanente', 'Mayor estabilidad', 'Escalabilidad real', 'Más rentable por pedido'], cta: 'Solicitar asesoría', dark: true },
            ].map((s, i) => (
              <Reveal key={s.t} delay={i * 0.1}>
                <div className={`flex h-full flex-col rounded-[2.25rem] p-9 sm:p-11 ${s.dark ? 'bg-[#0D0D0D] text-white' : 'bg-white'} shadow-[0_30px_70px_-45px_rgba(13,13,13,0.45)]`}>
                  <div className={`grid h-14 w-14 place-items-center rounded-2xl ${s.dark ? 'bg-primary text-white' : 'bg-[hsl(var(--cream))] text-primary'}`}>
                    <s.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-display mt-6 text-2xl font-extrabold sm:text-3xl">{s.t}</h3>
                  <p className={`mt-3 leading-relaxed ${s.dark ? 'text-white/70' : 'text-neutral-600'}`}>{s.d}</p>
                  <ul className="mt-7 space-y-3">
                    {s.b.map((x) => (
                      <li key={x} className="flex items-start gap-3">
                        <Check className={`mt-0.5 h-5 w-5 shrink-0 ${s.dark ? 'text-[hsl(var(--lime))]' : 'text-primary'}`} strokeWidth={3} />
                        <span className={s.dark ? 'text-white/90' : 'text-neutral-700'}>{x}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#contacto" className={`mt-9 inline-flex min-h-[52px] items-center justify-center rounded-full px-7 font-semibold transition active:scale-[0.98] ${s.dark ? 'bg-white text-neutral-900 hover:bg-[hsl(var(--cream))]' : 'bg-primary text-white hover:brightness-95'}`}>{s.cta}</a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INCLUYE */}
      <section id="incluye" className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">¿Qué incluye la cocina?</p>
              <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">Todo dotado. Tú solo traes tu materia prima.</h2>
              <p className="mt-5 text-lg leading-relaxed text-neutral-600">La cocina dotada por horas, días, semanas o proyecto incluye equipos industriales, conexiones listas y áreas separadas para preparación y lavado. Fotografías de nuestras cocinas actuales.</p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <img src={P.horno} alt="Horno industrial de convección y balanza digital" className="aspect-[4/3] w-full rounded-2xl object-cover" loading="lazy" />
                <img src={P.lavado} alt="Área de lavado con lavaplatos industrial" className="aspect-[4/3] w-full rounded-2xl object-cover" loading="lazy" />
              </div>
              <a href="#contacto" className="mt-8 inline-flex min-h-[52px] items-center rounded-full bg-primary px-7 font-semibold text-white transition hover:brightness-95 active:scale-[0.98]">Agenda tu visita</a>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {INCLUYE.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={(i % 4) * 0.05}>
                <div className="flex h-full gap-4 rounded-3xl border border-neutral-200/80 p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_40px_-28px_rgba(225,75,37,0.5)]">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[hsl(var(--cream))] text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug">{t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-500">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="bg-[#0D0D0D] py-24 text-white sm:py-32">
        <div className="mx-auto max-w-[80rem] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[hsl(var(--accent))]">Beneficios</p>
            <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">Lo que ganas al cocinar con nosotros</h2>
          </Reveal>
          <div className="mt-14 grid divide-y divide-white/10 border-t border-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5">
            {BENEFICIOS.map(([Icon, t], i) => (
              <Reveal key={t} delay={(i % 5) * 0.05}>
                <div className="flex h-full flex-col gap-4 border-white/10 p-6 sm:border-b sm:border-r">
                  <Icon className="h-7 w-7 text-primary" />
                  <p className="font-display text-lg font-bold leading-snug">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-12 inline-flex min-h-[56px] items-center rounded-full bg-primary px-8 font-semibold text-white transition hover:brightness-95 active:scale-[0.98]">Quiero estos beneficios</a>
          </Reveal>
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Galería</p>
          <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">Cocinas equipadas, reales y listas</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            [COCINAS_DOTADAS[0][0], COCINAS_DOTADAS[0][1], 'lg:col-span-2 aspect-[16/10]'],
            [COCINAS_DOTADAS[1][0], COCINAS_DOTADAS[1][1], 'aspect-[16/10] lg:aspect-auto'],
            [COCINAS_DOTADAS[2][0], COCINAS_DOTADAS[2][1], 'aspect-[16/10]'],
          ].map(([src, alt, cls]) => (
            <Reveal key={src + alt} className={cls?.includes('col-span-2') ? 'lg:col-span-2' : ''}>
              <img src={src} alt={alt} className={`h-full w-full rounded-[1.75rem] object-cover transition duration-500 hover:scale-[1.02] ${cls}`} loading="lazy" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <h3 className="font-display text-2xl font-extrabold sm:text-3xl">Nuestras instalaciones</h3>
          <p className="mt-3 max-w-2xl text-neutral-600">Espacios disponibles con acabados sanitarios, puntos eléctricos e hidráulicos listos para adecuar según tu operación.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ESPACIOS_DISPONIBLES.map(([src, alt]) => (
              <img key={src} src={src} alt={alt} className="aspect-[16/10] w-full rounded-[1.75rem] object-cover" loading="lazy" />
            ))}
          </div>
          <a href="#contacto" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary transition-all hover:gap-3">Ver disponibilidad y metrajes <ArrowRight className="h-5 w-5" /></a>
        </Reveal>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como" className="bg-[hsl(var(--cream))] py-24 sm:py-32">
        <div className="mx-auto max-w-[80rem] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">¿Cómo funciona?</p>
            <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">Cuatro pasos y estás cocinando</h2>
          </Reveal>
          <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PASOS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <li className="relative border-t-2 border-primary/25 pt-6">
                  <span className="font-display absolute -top-9 left-0 text-5xl font-extrabold text-primary/25">0{i + 1}</span>
                  <h3 className="font-display text-xl font-extrabold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-neutral-600">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-14 inline-flex min-h-[56px] items-center rounded-full bg-[#0D0D0D] px-8 font-semibold text-white transition hover:bg-neutral-800 active:scale-[0.98]">Empezar ahora por WhatsApp</a>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="mx-auto mb-12 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Preguntas frecuentes</p>
          <h2 className="font-display mt-4 text-3xl font-extrabold sm:text-5xl">Resolvemos tus dudas</h2>
        </Reveal>
        <Faq />
        <p className="mx-auto mt-10 max-w-3xl text-neutral-600">
          ¿Tienes otra pregunta? <a href={WA} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-primary/40 underline-offset-4">Escríbenos por WhatsApp</a> y te respondemos hoy mismo.
        </p>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="bg-[#0D0D0D] py-24 text-white sm:py-32">
        <div className="mx-auto grid max-w-[80rem] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[hsl(var(--accent))]">Contacto</p>
            <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">Agenda tu visita y conoce la cocina</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">Déjanos tus datos y nuestra dirección comercial te contacta con la propuesta ideal según tu producción y metraje.</p>
            <ul className="mt-10 space-y-5">
              <li className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-primary"><Phone className="h-5 w-5" /></span><a href="tel:+573174288742" className="text-lg font-semibold">317 428 8742</a></li>
              <li className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-primary"><Mail className="h-5 w-5" /></span><a href="mailto:sasrginversiones@gmail.com" className="break-all text-lg font-semibold">sasrginversiones@gmail.com</a></li>
              <li className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-primary"><MapPin className="h-5 w-5" /></span><span className="text-lg font-semibold">El Poblado, zona de los Parra · Medellín</span></li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[2rem] bg-white p-7 text-neutral-900 sm:p-10">
              <Contacto />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[hsl(var(--cream))] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-[80rem]">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <img src={LOGO} alt="Delicias Ocultas" className="h-12 w-12 rounded-full object-cover" loading="lazy" width="48" height="48" />
                <span className="font-display text-lg font-extrabold leading-none">Delicias<br />Ocultas</span>
              </div>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-600">Alquiler de cocinas ocultas completamente equipadas en Medellín. Un proyecto de Inversiones Restrepo Guzmán SAS.</p>
              <div className="mt-5 flex gap-3">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-white text-primary transition hover:bg-primary hover:text-white"><Instagram className="h-4 w-4" /></a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-white text-primary transition hover:bg-primary hover:text-white"><Facebook className="h-4 w-4" /></a>
              </div>
            </div>
            <div>
              <p className="font-display font-bold">Navegación</p>
              <ul className="mt-4 space-y-2 text-sm text-neutral-600">
                {NAV.map(([l, h]) => <li key={h}><a href={h} className="hover:text-primary">{l}</a></li>)}
                <li><a href="#contacto" className="hover:text-primary">Contacto</a></li>
              </ul>
            </div>
            <div>
              <p className="font-display font-bold">Contacto</p>
              <ul className="mt-4 space-y-2 text-sm text-neutral-600">
                <li><a href={WA} target="_blank" rel="noopener noreferrer" className="hover:text-primary">WhatsApp 317 428 8742</a></li>
                <li><a href="mailto:sasrginversiones@gmail.com" className="break-all hover:text-primary">sasrginversiones@gmail.com</a></li>
                <li>El Poblado, zona de los Parra, Medellín</li>
                <li>Lunes a sábado, 7:00 a.m. – 7:00 p.m.</li>
              </ul>
            </div>
            <div>
              <p className="font-display font-bold">Legal</p>
              <ul className="mt-4 space-y-2 text-sm text-neutral-600">
                <li><a href="#faq" className="hover:text-primary">Política de privacidad</a></li>
                <li><a href="#faq" className="hover:text-primary">Términos y condiciones</a></li>
              </ul>
            </div>
          </div>
          <p className="mt-12 border-t border-black/10 pt-6 text-sm text-neutral-500">© {new Date().getFullYear()} Delicias Ocultas · Inversiones Restrepo Guzmán SAS. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* FLOATING ACTIONS */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        <a href="#contacto" className="hidden min-h-[48px] items-center rounded-full bg-[#0D0D0D] px-6 text-sm font-semibold text-white shadow-xl transition hover:bg-neutral-800 active:scale-95 sm:inline-flex">Solicitar cotización</a>
        <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] shadow-[0_16px_40px_-12px_rgba(37,211,102,0.8)] transition hover:scale-105 active:scale-95">
          <svg viewBox="0 0 24 24" className="h-8 w-8 fill-white" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.95 1.16-.17.2-.35.22-.65.07-.3-.15-1.12-.41-2.14-1.32-.79-.7-1.33-1.57-1.49-1.87-.15-.3-.02-.47.13-.62.15-.15.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.19-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.46s1.06 2.86 1.21 3.06c.15.2 2.09 3.2 5.07 4.37 2.98 1.16 2.98.77 3.52.72.54-.05 1.75-.71 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.02 2C6.5 2 2.02 6.48 2.02 12c0 1.77.46 3.42 1.27 4.86L2 22l5.29-1.39A9.93 9.93 0 0 0 12.02 22c5.52 0 10-4.48 10-10s-4.48-10-10-10zm0 18.2c-1.6 0-3.1-.44-4.38-1.2l-.31-.19-3.14.83.84-3.06-.2-.32A8.16 8.16 0 0 1 3.82 12c0-4.52 3.68-8.2 8.2-8.2s8.2 3.68 8.2 8.2-3.68 8.2-8.2 8.2z" /></svg>
        </a>
      </div>
    </div>
  );
}

export default HomePage;
