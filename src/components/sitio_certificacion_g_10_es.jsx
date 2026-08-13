import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, BrainCircuit, Cloud, Sparkles, Workflow, CheckCircle2, GraduationCap, Clock, Filter, ChevronRight, ShieldCheck, Database, Award, ExternalLink, MonitorPlay } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import logoOne from '@/assets/logo-one.png';
import logoAlura from '@/assets/logoalura.png';

const ALURA_GUIDE_URL = 'https://app.aluracursos.com/formacao-oci-ai-foundations-one';
const ORACLE_MYLEARN_URL = 'https://mylearn.oracle.com/ou/home';
const SIMULATOR_URL = 'https://simulador-oci-ai-latam.onrender.com/';
const OCI_FOUNDATIONS_ROUTE_URL = 'https://app.aluracursos.com/formacao-certificacion-oci-one';
// Curso que agrupa los 4 dominios de introducción (IA, ML, Deep Learning e IA Generativa/LLMs)
const INTRO_COURSE_URL = 'https://app.aluracursos.com/course/oci-ai-foundations';
// Curso que cubre OCI Generative AI/Database 23ai y los Servicios de IA de OCI
const IA_SERVICES_COURSE_URL = 'https://app.aluracursos.com/course/certificacion-oci-ai-foundations-servicios-soluciones-ia';

// Dominios oficiales del examen OCI AI Foundations Associate (1Z0-1122),
// según el blueprint publicado por Oracle University.
const domains = [
  {
    id: 'fundamentos-ia',
    title: 'Introducción a los Fundamentos de la IA',
    badge: 'Peso en el examen: 10%',
    icon: Sparkles,
    weight: 10,
    category: 'Fundamentos IA',
    summary: '¿Qué es la Inteligencia Artificial?, cómo se diferencia del Machine Learning y el Deep Learning, y qué tipos de datos utiliza.',
    content: [
      '¿Qué es la Inteligencia Artificial? Historia y evolución del campo',
      'Diferencias entre Inteligencia Artificial, Machine Learning y Deep Learning',
      'Tipos de datos utilizados en soluciones de IA (estructurados y no estructurados)',
      'Casos de uso reales de IA en distintas industrias',
    ],
    color: 'from-slate-50 to-slate-100',
    link: INTRO_COURSE_URL,
  },
  {
    id: 'machine-learning',
    title: 'Introducción a los Fundamentos de Machine Learning',
    badge: 'Peso en el examen: 15%',
    icon: BrainCircuit,
    weight: 15,
    category: 'Machine Learning',
    summary: 'Los enfoques de aprendizaje supervisado, no supervisado y por refuerzo, y cómo se entrena y evalúa un modelo.',
    content: [
      'Aprendizaje supervisado, no supervisado y por refuerzo',
      'Algoritmos de clasificación, regresión y agrupamiento',
      'Ciclo de vida de un modelo de Machine Learning',
      'Métricas de evaluación y validación de modelos',
    ],
    color: 'from-violet-50 to-indigo-100',
    link: INTRO_COURSE_URL,
  },
  {
    id: 'deep-learning',
    title: 'Introducción a los Fundamentos de Deep Learning',
    badge: 'Peso en el examen: 15%',
    icon: Workflow,
    weight: 15,
    category: 'Deep Learning',
    summary: 'Redes neuronales artificiales, arquitecturas para visión y secuencias, y cómo se entrena una red profunda.',
    content: [
      'Redes neuronales artificiales y su arquitectura básica',
      'Redes neuronales convolucionales (CNN) aplicadas a visión',
      'Redes neuronales recurrentes (RNN) para datos secuenciales',
      'Entrenamiento, funciones de pérdida y optimización',
    ],
    color: 'from-emerald-50 to-teal-100',
    link: INTRO_COURSE_URL,
  },
  {
    id: 'generativa-llm',
    title: 'Introducción a la IA Generativa y los LLMs',
    badge: 'Peso en el examen: 15%',
    icon: Sparkles,
    weight: 15,
    category: 'IA Generativa',
    summary: 'Modelos de lenguaje de gran tamaño, transformers, modelos de difusión y las técnicas para guiarlos y ajustarlos.',
    content: [
      'Modelos de lenguaje de gran tamaño (LLMs) y arquitectura transformer',
      'Modelos de difusión para generación de imágenes',
      'Prompt engineering y técnicas de ajuste de respuestas',
      'Fine-tuning y Retrieval-Augmented Generation (RAG)',
    ],
    color: 'from-sky-50 to-cyan-100',
    link: INTRO_COURSE_URL,
  },
  {
    id: 'portafolio-oci',
    title: 'Primeros pasos con el Portafolio de IA de OCI',
    badge: 'Peso en el examen: 15%',
    icon: Cloud,
    weight: 15,
    category: 'Servicios OCI IA',
    summary: 'Panorama general de los servicios de IA de Oracle Cloud Infrastructure y su infraestructura de cómputo especializada.',
    content: [
      'Panorama general de los servicios de IA en Oracle Cloud Infrastructure',
      'AI Infrastructure: GPUs y superclusters para entrenamiento',
      'OCI Data Science para el desarrollo de modelos propios',
      'Integración de servicios de IA en arquitecturas cloud',
    ],
    color: 'from-orange-50 to-amber-100',
    link: IA_SERVICES_COURSE_URL,
  },
  {
    id: 'genai-23ai',
    title: 'OCI Generative AI y Oracle Database 23ai',
    badge: 'Peso en el examen: 10%',
    icon: Database,
    weight: 10,
    category: 'Oracle 23ai',
    summary: 'El servicio OCI Generative AI, sus modelos preentrenados y la búsqueda vectorial de Oracle Database 23ai.',
    content: [
      'Servicio OCI Generative AI y modelos preentrenados disponibles',
      'Oracle Database 23ai y su motor de búsqueda vectorial (Vector Search)',
      'Casos de uso de RAG combinando LLMs con bases de datos vectoriales',
      'Seguridad y gobernanza de datos en soluciones generativas',
    ],
    color: 'from-rose-50 to-pink-100',
    link: IA_SERVICES_COURSE_URL,
  },
  {
    id: 'servicios-ia-oci',
    title: 'Introducción a los Servicios de IA de OCI',
    badge: 'Peso en el examen: 20% (el más importante)',
    icon: ShieldCheck,
    weight: 20,
    category: 'Servicios OCI IA',
    summary: 'Los servicios de IA listos para usar de Oracle Cloud: lenguaje, visión, voz, documentos y asistentes virtuales.',
    content: [
      'OCI Language: análisis de texto y procesamiento de lenguaje natural',
      'OCI Vision: reconocimiento de imágenes y detección de objetos',
      'OCI Speech: transcripción de audio a texto',
      'OCI Document Understanding: extracción de datos en documentos',
      'OCI Digital Assistant: chatbots y asistentes virtuales',
    ],
    color: 'from-slate-50 to-indigo-100',
    link: IA_SERVICES_COURSE_URL,
  },
];

// Las dos formaciones disponibles en Alura Latam para esta fase: una
// prepara para la certificación obligatoria y la otra para una segunda
// certificación opcional, distinta y no obligatoria.
const aluraFormations = [
  {
    id: 'oci-ai-foundations',
    title: 'Formación OCI AI Foundations Associate - ONE',
    badge: 'Certificación obligatoria',
    mandatory: true,
    icon: BrainCircuit,
    summary: 'Esta es la formación principal de la fase. Te prepara para la certificación obligatoria OCI AI Foundations Associate, cubriendo los 7 dominios oficiales del examen: fundamentos de IA, Machine Learning, Deep Learning, IA Generativa y los servicios de IA de Oracle Cloud Infrastructure.',
    topics: domains.map((d) => d.title),
    link: ALURA_GUIDE_URL,
    cta: 'Ir a la formación en Alura',
  },
  {
    id: 'oci-foundations',
    title: 'Formación Ruta hacia la certificación OCI Foundations Associate - ONE',
    badge: 'Certificación opcional (no obligatoria)',
    mandatory: false,
    icon: Cloud,
    summary: 'Una segunda certificación de Oracle, distinta de la OCI AI Foundations Associate y no obligatoria para el programa. Se enfoca en los fundamentos generales de Oracle Cloud Infrastructure: cómputo, almacenamiento, redes, seguridad y gobernanza. Ideal si quieres sumar una certificación extra a tu perfil.',
    topics: [
      'Primeros pasos con OCI: regiones, availability domains y consola',
      'Servicios core de OCI: cómputo, almacenamiento y redes',
      'Seguridad y modelo de responsabilidad compartida',
      'Gobernanza, administración, monitoreo y facturación',
    ],
    link: OCI_FOUNDATIONS_ROUTE_URL,
    cta: 'Ir a la formación en Alura',
  },
];

const filters = ['Todas', 'Fundamentos IA', 'Machine Learning', 'Deep Learning', 'IA Generativa', 'Servicios OCI IA', 'Oracle 23ai'];

const steps = [
  {
    id: 'preparacion',
    title: 'Prepárate con Alura Latam antes de presentar el examen',
    icon: BookOpen,
    level: 'Sin prerrequisitos',
    format: '100% online, a tu ritmo',
    cost: 'Incluido en el programa ONE',
    steps: [
      'Ingresa a la formación "OCI AI Foundations Associate - ONE" en Alura Latam',
      'Completa los cursos en el orden sugerido',
      'Practica con los ejercicios y el simulador de examen',
      'Repasa los 7 dominios oficiales del examen',
    ],
    note: 'Este es el paso esencial antes de presentar el examen. La formación en Alura está organizada para cubrir todos los dominios que evalúa la certificación oficial de Oracle.',
    cta: { label: 'Ir a la formación en Alura', href: ALURA_GUIDE_URL },
  },
  {
    id: 'registro',
    title: 'Ingresa a Oracle myLearn y sigue los pasos del sitio',
    icon: GraduationCap,
    level: 'Iniciante',
    format: 'On-line',
    cost: 'Sin costo',
    steps: [
      'Crea o inicia sesión en tu cuenta de Oracle myLearn',
      'Busca e ingresa a "Become an OCI AI Foundations Associate"',
      'Sigue los pasos que el propio site te indique para habilitar el examen',
    ],
    note: 'No es obligatorio consumir el curso ni el examen de práctica encontrado dentro de myLearn: ese contenido ya lo aprendiste en la formación de Alura y ya lo practicaste con nuestro simulador.',
    cta: { label: 'Ir a Oracle myLearn', href: ORACLE_MYLEARN_URL },
  },
  {
    id: 'certificacion',
    title: 'Presenta el examen y obtén tu insignia',
    icon: Award,
    level: 'Iniciante',
    format: 'On-line',
    cost: 'Sin costo',
    steps: [
      'Presenta el examen OCI AI Foundations Associate (1Z0-1122-26) en Oracle myLearn',
      'Recibe tu resultado y certificado digital al aprobar',
      'Descarga tu insignia digital (digital badge) de Oracle',
      'Compártela en tu perfil de LinkedIn y en tu portafolio',
    ],
    note: 'En myLearn solo sigue los pasos que el sitio te indique para realizar el examen.',
    cta: { label: 'Ver detalles del examen', href: ORACLE_MYLEARN_URL },
  },
];

function totalWeight(items) {
  return items.reduce((sum, item) => sum + item.weight, 0);
}

export default function CertificacionG10Site() {
  const [activeFilter, setActiveFilter] = useState('Todas');
  const [expandedDomains, setExpandedDomains] = useState({});

  const toggleDomain = (domainId) => {
    setExpandedDomains((prev) => ({
      ...prev,
      [domainId]: !prev[domainId],
    }));
  };

  const visibleDomains = useMemo(() => {
    if (activeFilter === 'Todas') return domains;
    return domains.filter((d) => d.category === activeFilter);
  }, [activeFilter]);

  const examWeight = totalWeight(domains);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden px-6 pb-16 pt-6 sm:px-10 lg:px-20">
        <div className="absolute inset-0 opacity-30" aria-hidden="true">
          <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-indigo-500 blur-3xl" />
          <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-cyan-500 blur-3xl" />
        </div>

        {/* Header section with brand logos and program tracks */}
        <header className="relative z-10 mx-auto mb-16 flex max-w-7xl flex-col gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-center gap-6">
            <img src={logoOne} alt="G10 ONE Logo" className="h-8 md:h-9 w-auto object-contain" />
            <img src={logoAlura} alt="Alura Logo" className="h-7 md:h-8 w-auto object-contain" />
          </div>

          <div className="flex items-center">
            <div className="rounded-full bg-white px-5 py-1.5 text-xs md:text-sm font-semibold tracking-wider text-slate-950 shadow-md">
              Fase Certificación • OCI AI Foundations Associate
            </div>
          </div>
        </header>

        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-cyan-100 backdrop-blur">
              <ShieldCheck className="h-4 w-4" /> Certificación OCI AI Foundations Associate
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Obtén tu certificación oficial OCI AI Foundations Associate
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              En esta fase, cada estudiante debe realizar la certificación obligatoria <strong className="text-white">OCI AI Foundations Associate</strong> de Oracle. Primero te preparas en la plataforma de Alura Latam y después presentas el examen oficial en Oracle University myLearn.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={ALURA_GUIDE_URL} target="_blank" rel="noopener noreferrer">
                <Button className="rounded-2xl px-5 py-6 text-base">Formación OCI AI Foundations Associate</Button>
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.1 }}>
            <Card className="rounded-[2rem] border-white/10 bg-white/10 text-white shadow-2xl backdrop-blur">
              <CardContent className="p-7">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-3xl bg-white/10 p-5">
                    <p className="text-sm text-slate-300">Formaciones</p>
                    <p className="mt-2 text-4xl font-bold">2</p>
                  </div>
                  <div className="rounded-3xl bg-white/10 p-5">
                    <p className="text-sm text-slate-300">Cursos sugeridos</p>
                    <p className="mt-2 text-4xl font-bold">6</p>
                  </div>
                  <div className="rounded-3xl bg-white/10 p-5">
                    <p className="text-sm text-slate-300">Carga total</p>
                    <p className="mt-2 text-4xl font-bold">18 H</p>
                  </div>
                  <div className="rounded-3xl bg-white/10 p-5">
                    <p className="text-sm text-slate-300">Obligatorio</p>
                    <p className="mt-2 text-4xl font-bold">1</p>
                    <p className="mt-1 text-xs text-slate-300">Certificación OCI AI Foundation Associate</p>
                  </div>
                </div>
                <div className="mt-5 rounded-3xl border border-cyan-200/20 bg-cyan-300/10 p-5">
                  <p className="flex items-center gap-2 font-semibold text-cyan-100"><CheckCircle2 className="h-5 w-5" /> Cómo usar este sitio</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">Busca y realiza la formación que te ayudará a prepararte para la certificación obligatoria de esta fase.</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section id="formaciones-alura" className="bg-white px-6 py-16 text-slate-900 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Formaciones en Alura Latam</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">¿Cuál formación me ayudará a prepararme para la certificación?</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">En Alura Latam encontrarás el contenido que te prepara para la certificación obligatoria de esta fase, y también una segunda formación opcional para quienes quieran sumar una certificación adicional de Oracle. La formación que te ayudará a prepararte para la certificación obligatoria de esta fase es 'OCI AI Foundation Associate'.</p>
          </div>

          <div className="mt-10 grid gap-6">
            {aluraFormations.map((formation, index) => {
              const Icon = formation.icon;
              return (
                <motion.article key={formation.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.05 }}>
                  <Card className={`overflow-hidden rounded-[2rem] shadow-sm ${formation.mandatory ? 'border-indigo-200 bg-gradient-to-br from-indigo-50 to-violet-100' : 'border-slate-200 bg-gradient-to-br from-slate-50 to-sky-50'}`}>
                    <CardContent className="grid gap-6 p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
                      <div>
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                          <Icon className="h-7 w-7 text-slate-900" />
                        </div>
                        <p className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] ${formation.mandatory ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                          {formation.mandatory ? <ShieldCheck className="h-3.5 w-3.5" /> : <Award className="h-3.5 w-3.5" />}
                          {formation.badge}
                        </p>
                        <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{formation.title}</h3>
                        <p className="mt-4 leading-7 text-slate-700">{formation.summary}</p>
                        <a href={formation.link} target="_blank" rel="noopener noreferrer">
                          <Button className="mt-4 rounded-full">{formation.cta}</Button>
                        </a>
                      </div>

                      <div className="rounded-3xl bg-white/80 p-5 shadow-sm">
                        <p className="mb-4 flex items-center gap-2 font-bold text-slate-900"><BookOpen className="h-5 w-5" /> Lo que vas a estudiar</p>
                        <ul className="space-y-2.5">
                          {formation.topics.map((topic) => (
                            <li key={topic} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-700">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="proceso" className="bg-slate-50 px-6 py-16 text-slate-900 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Proceso de certificación</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">¿Cómo obtengo mi certificación?</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Sigue estos 3 pasos en orden: primero te preparas en Alura, después ingresas a Oracle myLearn y sigues los pasos que el sitio te indique, y finalmente presentas el examen para obtener tu insignia oficial.</p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.id} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.05 }}>
                  <Card className="h-full rounded-3xl border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Paso {index + 1}</p>
                      <h3 className="mt-1 text-xl font-bold">{step.title}</h3>
                      <div className="mt-5 space-y-3">
                        {step.steps.map((item, itemIndex) => (
                          <div key={item} className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">{itemIndex + 1}</div>
                            <p className="text-sm font-medium text-slate-700">{item}</p>
                          </div>
                        ))}
                      </div>

                      <a href={step.cta.href} target="_blank" rel="noopener noreferrer">
                        <Button className="mt-4 rounded-full">{step.cta.label}</Button>
                      </a>

                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl bg-slate-100 p-3">
                          <p className="text-xs text-slate-500">Nivel</p>
                          <p className="text-sm font-bold">{step.level}</p>
                        </div>
                        <div className="rounded-2xl bg-slate-100 p-3">
                          <p className="text-xs text-slate-500">Formato</p>
                          <p className="text-sm font-bold">{step.format}</p>
                        </div>
                        <div className="rounded-2xl bg-slate-100 p-3">
                          <p className="text-xs text-slate-500">Costo</p>
                          <p className="text-sm font-bold">{step.cost}</p>
                        </div>
                      </div>
                      <p className="mt-5 rounded-2xl bg-slate-100 p-4 text-sm leading-6 text-slate-600">{step.note}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="simulador" className="bg-slate-950 px-6 py-16 text-white sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <Card className="overflow-hidden rounded-[2rem] border-white/10 bg-white/5 shadow-sm">
            <CardContent className="grid gap-8 p-0 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="bg-gradient-to-br from-indigo-600 to-cyan-600 p-8 text-white sm:p-10">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <MonitorPlay className="h-7 w-7" />
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Practica antes del examen real</p>
                <h2 className="mt-3 text-3xl font-bold">Simulador de la prueba de certificación</h2>
                <p className="mt-4 leading-7 text-white/90">Practica con un simulador que reproduce el formato del examen real de OCI AI Foundations Associate: mismas condiciones, mismo tipo de preguntas. Úsalo después de estudiar en Alura y antes de presentar tu examen oficial en Oracle myLearn.</p>
              </div>
              <div className="p-8 sm:p-10">
                <div className="rounded-3xl border-2 border-dashed border-white/20 bg-white/5 p-8 text-center">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">Simulador recomendado</p>
                  <div className="mt-3 text-left">
                    <p className="text-2xl font-semibold text-center">El simulador te permite:</p>
                    <ul className="mt-4 space-y-2 pl-5 text-lg leading-8 text-slate-200 text-center">
                      <li>Responder preguntas de opción múltiple similares a las del examen real.</li>
                      <li>Practicar bajo condiciones de tiempo, tal como en el examen oficial.</li>
                      <li>Identificar los dominios donde necesitas repasar más.</li>
                      <li>Llegar con más confianza al examen en Oracle myLearn.</li>
                    </ul>
                  </div>
                  <div className="mt-6">
                    <a
                      href={SIMULATOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
                    >
                      Abrir el simulador <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="certificacion-obligatoria" className="bg-white px-6 py-16 text-slate-900 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <Card className="overflow-hidden rounded-[2rem] border-indigo-100 shadow-sm">
            <CardContent className="grid gap-8 p-0 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="bg-slate-900 p-8 text-white sm:p-10">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Certificación obligatoria</p>
                <h2 className="mt-3 text-3xl font-bold">OCI AI Foundations Associate</h2>
                <p className="mt-4 leading-7 text-slate-300">En esta fase la certificación oficial de Oracle es obligatoria para todos los estudiantes del programa Oracle Next Education. Una vez que te hayas preparado, la prueba de certificación se presenta directamente en el sitio oficial de Oracle University myLearn.</p>
              </div>
              <div className="p-8 sm:p-10">
                <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Certificación obligatoria</p>
                  <div className="mt-3 text-left">
                    <p className="text-2xl font-semibold text-center">La certificación OCI AI Foundations Associate incluye:</p>
                    <ul className="mt-4 space-y-2 pl-5 text-lg leading-8 text-slate-700 text-center">
                  
                      <li>Examen oficial presentado directamente en Oracle University myLearn.</li>
                      <li>Examen de opción múltiple: 40 preguntas en 60 minutos.</li>
                      <li>Insignia digital (digital badge) al aprobar, verificable y compartible.</li>
                    </ul>
                  </div>
                  <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-600 font-semibold uppercase">Fase Certificación.</p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a href={ORACLE_MYLEARN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                      Presentar examen en Oracle myLearn <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="dominios" className="bg-slate-50 px-6 py-16 text-slate-900 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Contenido del examen</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Explora los dominios oficiales del examen</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">Estos son los {domains.length} dominios que evalúa el examen OCI AI Foundations Associate (peso total {examWeight}%), tal como los organiza Oracle University. Úsalos para repasar antes de tu examen.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-2 text-sm font-medium text-slate-500"><Filter className="h-4 w-4" /> Filtrar:</span>
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeFilter === filter ? 'bg-slate-900 text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6">
            {visibleDomains.map((domain, index) => {
              const Icon = domain.icon;
              return (
                <motion.article key={domain.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.04 }}>
                  <Card className={`overflow-hidden rounded-[2rem] border-slate-200 bg-gradient-to-br ${domain.color} shadow-sm`}>
                    <CardContent className="grid gap-6 p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
                      <div>
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                          <Icon className="h-7 w-7 text-slate-900" />
                        </div>
                        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">{domain.badge}</p>
                        <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{domain.title}</h3>
                        <p className="mt-4 leading-7 text-slate-700">{domain.summary}</p>
                        <a href={domain.link || ALURA_GUIDE_URL} target="_blank" rel="noopener noreferrer">
                          <Button className="mt-4 rounded-full">Estudiar este dominio en Alura</Button>
                        </a>
                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                          <div className="rounded-2xl bg-white/70 p-4">
                            <p className="flex items-center gap-2 text-sm font-semibold text-slate-500"><Clock className="h-4 w-4" /> Peso en el examen</p>
                            <p className="mt-1 text-2xl font-bold">{domain.weight}%</p>
                          </div>
                          <div className="rounded-2xl bg-white/70 p-4">
                            <p className="text-sm font-semibold text-slate-500">Categoría</p>
                            <p className="mt-1 text-lg font-bold">{domain.category}</p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-3xl bg-white/80 p-5 shadow-sm">
                        <p className="mb-4 flex items-center gap-2 font-bold text-slate-900"><BookOpen className="h-5 w-5" /> Temas de este dominio</p>
                        <div className="space-y-3">
                          {(() => {
                            const domainId = domain.id;
                            const isExpanded = expandedDomains[domainId];
                            return (
                              <div className="rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:shadow-md">
                                <div
                                  className="flex gap-3 cursor-pointer select-none"
                                  onClick={() => toggleDomain(domainId)}
                                >
                                  <ChevronRight className={`mt-1 h-4 w-4 shrink-0 text-indigo-600 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                                  <div className="flex-1">
                                    <h4 className="font-semibold leading-6 text-slate-900 transition-colors hover:text-indigo-600">Ver subtemas del dominio</h4>
                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{domain.content.length} temas</span>
                                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">{domain.category}</span>
                                    </div>
                                  </div>
                                </div>

                                <AnimatePresence initial={false}>
                                  {isExpanded && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: 'auto', opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                                      className="overflow-hidden"
                                    >
                                      <div className="mt-4 border-t border-slate-100 pt-3 text-sm text-slate-600">
                                        <p className="font-semibold text-slate-800 mb-2">Lo que cubre este dominio:</p>
                                        <ul className="list-disc list-inside space-y-1.5 pl-1 text-slate-600">
                                          {domain.content.map((item, idx) => (
                                            <li key={idx}>{item}</li>
                                          ))}
                                        </ul>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })()}
                        </div>
                        <div className="mt-5 rounded-2xl bg-slate-900 p-4 text-white">
                          <p className="text-sm font-semibold">¿Dónde lo estudio?</p>
                          <p className="mt-2 text-sm leading-6 text-slate-300">En la formación "OCI AI" de Alura Latam. El examen oficial se presenta después en Oracle myLearn.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 text-slate-900 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="rounded-3xl border-slate-200 shadow-sm lg:col-span-2">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold">Consejo final para estudiantes</h2>
                <p className="mt-4 text-lg leading-8 text-slate-600">No dejes el examen para el último momento. Avanza en la formación de Alura por dominios, practica con nuestro simulador antes del examen real y presenta tu examen en Oracle myLearn con margen antes de la fecha límite del programa.</p>
              </CardContent>
            </Card>
            <Card className="rounded-3xl border-slate-200 bg-slate-900 text-white shadow-sm">
              <CardContent className="p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Recordatorio</p>
                <h3 className="mt-3 text-2xl font-bold">Esta certificación es obligatoria</h3>
                <p className="mt-4 leading-7 text-slate-300">En esta fase todos los estudiantes deben completar la certificación OCI AI Foundations Associate.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-indigo blur-3 text-white px-6 py-12 sm:px-10 lg:px-20 border-t border-[#C8A27A]/20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 items-start">

            {/* Coluna 1: Logo e Marca */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 border-l-2 border-[#C8A27A] pl-4">
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-tighter uppercase leading-none">ONE</span>
                  <span className="text-lg font-medium leading-tight opacity-70">Oracle Next Education</span>
                </div>
                <div className="h-8 w-px bg-white/20" />
                <span className="text-xl font-bold tracking-tighter text-[#C8A27A]">AI FOR TECH</span>
              </div>
              <p className="text-md text-slate-400 max-w-xs leading-relaxed">
                Fase de Certificación: preparación y examen oficial OCI AI Foundations Associate de Oracle.
              </p>
            </div>

            {/* Coluna 2: Contato (Destaque) */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8A27A]">
                Soporte y Contacto
              </h4>
              <div className="flex flex-col gap-2">
                <p className="text-md text-slate-400">¿Tienes dudas sobre el programa?</p>
                <a
                  href="mailto:contacto-one@aluracursos.com"
                  className="text-lg font-semibold hover:text-[#C8A27A] transition-colors flex items-center gap-2 group"
                >
                  contacto-one@aluracursos.com
                  <div className="h-1 w-1 rounded-full bg-[#C8A27A] opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            {/* Coluna 3: Enlaces oficiales */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8A27A]">
                Enlaces oficiales
              </h4>
              <div className="flex flex-col gap-2">
                <a href={ALURA_GUIDE_URL} target="_blank" rel="noopener noreferrer" className="text-md text-slate-400 hover:text-[#C8A27A] transition-colors flex items-center gap-2">
                  Formación OCI AI en Alura <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a href={ORACLE_MYLEARN_URL} target="_blank" rel="noopener noreferrer" className="text-md text-slate-400 hover:text-[#C8A27A] transition-colors flex items-center gap-2">
                  Oracle University myLearn <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a href={SIMULATOR_URL} target="_blank" rel="noopener noreferrer" className="text-md text-slate-400 hover:text-[#C8A27A] transition-colors flex items-center gap-2">
                  Simulador del examen <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a href={OCI_FOUNDATIONS_ROUTE_URL} target="_blank" rel="noopener noreferrer" className="text-md text-slate-400 hover:text-[#C8A27A] transition-colors flex items-center gap-2">
                  Formación OCI Foundations (opcional) <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

          </div>

          {/* Linha Inferior: Copyright */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs uppercase tracking-widest text-slate-500">
              © 2026 AI FOR TECH - Todos los derechos reservados
            </p>
            <div className="flex gap-6">
              {/* Espaço para ícones de redes sociais se houver */}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
