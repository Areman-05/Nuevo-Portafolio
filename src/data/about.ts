// About page content: Pablo's own story, principles, path and tools. Real data only.
import type { Lang } from "../i18n"

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`

export const PHOTO = asset("pablo.png")
// Drop the PDF at public/cv/pablo-arenas-cv.pdf and this link starts working
export const CV = asset("cv/pablo-arenas-cv.pdf")

export type Cat = "design" | "ai" | "front" | "back" | "tools"
export const STACK: { name: string; slug?: string; cat: Cat }[] = [
  { name: "Figma", slug: "figma", cat: "design" },
  { name: "Framer", slug: "framer", cat: "design" },
  { name: "Axure", cat: "design" },
  { name: "Miro", slug: "miro", cat: "design" },
  { name: "Mobbin", cat: "design" },
  { name: "v0", slug: "v0", cat: "ai" },
  { name: "HTML5", slug: "html5", cat: "front" },
  { name: "CSS", slug: "css", cat: "front" },
  { name: "JavaScript", slug: "javascript", cat: "front" },
  { name: "TypeScript", slug: "typescript", cat: "front" },
  { name: "React", slug: "react", cat: "front" },
  { name: "Next.js", slug: "nextdotjs", cat: "front" },
  { name: "Tailwind", slug: "tailwindcss", cat: "front" },
  { name: "Flutter", slug: "flutter", cat: "front" },
  { name: "Node.js", slug: "nodedotjs", cat: "back" },
  { name: "PHP", slug: "php", cat: "back" },
  { name: "Laravel", slug: "laravel", cat: "back" },
  { name: "MySQL", slug: "mysql", cat: "back" },
  { name: "Kotlin", slug: "kotlin", cat: "back" },
  { name: "Java", slug: "openjdk", cat: "back" },
  { name: "Python", slug: "python", cat: "back" },
  { name: "Figma", slug: "figma", cat: "tools" },
  { name: "GitHub", slug: "github", cat: "tools" },
  { name: "WordPress", slug: "wordpress", cat: "tools" },
  { name: "VS Code", cat: "tools" },
  { name: "Cursor", slug: "cursor", cat: "ai" },
  { name: "Android Studio", slug: "androidstudio", cat: "tools" },
  { name: "Antigravity", cat: "ai" },
  { name: "Claude", cat: "ai" },
  { name: "Grok", cat: "ai" },
  { name: "Copilot", cat: "ai" },
]

export type AboutCopy = {
  h: [string, string, string]
  manifesto: string[]
  thinkTitle: string
  principles: { t: string; d: string }[]
  pathTitle: string
  kinds: { work: string; study: string }
  path: { years: string; title: string; place: string; kind: "work" | "study"; desc: string }[]
  stackTitle: string
  stackIntro: string
  cats: Record<"all" | Cat, string>
  outsideTitle: string
  cv: string
  outside: string
}

export const ABOUT: Record<Lang, AboutCopy> = {
  es: {
    h: ["Diseño", "y programo.", "Con criterio."],
    manifesto: [
      "Soy Pablo, diseño interfaces y las programo.",
      "Vengo del código: estudio Desarrollo de Aplicaciones Multiplataforma y Web en La Salle Gràcia y trabajo como desarrollador en Solucions Socials Sostenibles. Por eso, cuando diseño, ya sé cómo se va a construir, y cuando programo, pienso en quien lo va a usar.",
    ],
    thinkTitle: "Cómo pienso",
    principles: [
      { t: "Una identidad que se siente", d: "La usabilidad es la base, pero lo que me mueve es lo que transmite una pantalla: la atmósfera, el ritmo, la sensación que deja. Busco que cada web tenga una identidad propia y que se reconozca antes de leer una sola palabra." },
      { t: "Entender antes de dibujar", d: "Empiezo por quién lo va a usar y qué necesita resolver. Las pantallas llegan después, cuando ya sé qué pregunta responde cada una." },
      { t: "Orientar antes que decorar", d: "Una interfaz funciona como una señal: tiene que entenderse de un vistazo. Si algo necesita explicación, el problema está en el diseño." },
      { t: "Quitar hasta que funcione", d: "Antes de añadir, pregunto qué sobra. Lo que queda tiene que tener una razón." },
      { t: "Diseñar sabiendo construir", d: "Diseño y programo, así que cada decisión visual ya cuenta con cómo se va a construir, y cada línea de código con quien la va a usar." },
      { t: "El detalle es el producto", d: "Una transición, un estado vacío, un error bien escrito. Ahí se nota el cuidado." },
    ],
    pathTitle: "Trayectoria",
    kinds: { work: "Experiencia", study: "Formación" },
    path: [
      { years: "2025—26", title: "Desarrollador de software", place: "Solucions Socials Sostenibles", kind: "work", desc: "Diseño e implementación de interfaces para plataformas logísticas. Lógica de negocio conectando frontend y backend con estructuras de datos pensadas para la interfaz." },
      { years: "2024—", title: "Desarrollo de Aplicaciones Multiplataforma", place: "La Salle Gràcia", kind: "study", desc: "Programación orientada a objetos, apps móviles y de escritorio, bases de datos y arquitectura de software." },
      { years: "2026—", title: "Desarrollo de Aplicaciones Web", place: "La Salle Gràcia", kind: "study", desc: "Desarrollo web cliente y servidor, diseño de interfaces, despliegue y accesibilidad." },
    ],
    stackTitle: "Herramientas",
    stackIntro: "Del primer boceto a producción.",
    cats: { all: "Todo", design: "Diseño", ai: "IA", front: "Frontend", back: "Backend", tools: "Plataformas" },
    outsideTitle: "Fuera de la pantalla",
    cv: "Descargar CV",
    outside: "Por Barcelona me fijo en el diseño que no se anuncia: la arquitectura, el mobiliario urbano, cómo se ordena una plaza o una fachada. Muchas de mis ideas empiezan ahí, no delante del ordenador.",
  },
  ca: {
    h: ["Dissenyo", "i programo.", "Amb criteri."],
    manifesto: [
      "Sóc en Pablo, dissenyo interfícies i les programo.",
      "Vinc del codi: estudio Desenvolupament d'Aplicacions Multiplataforma i Web a La Salle Gràcia i treballo com a desenvolupador a Solucions Socials Sostenibles. Per això, quan dissenyo, ja sé com es construirà, i quan programo, penso en qui ho farà servir.",
    ],
    thinkTitle: "Com penso",
    principles: [
      { t: "Una identitat que es nota", d: "La usabilitat és la base, però el que em mou és el que transmet una pantalla: l'atmosfera, el ritme, la sensació que deixa. Busco que cada web tingui una identitat pròpia i que es reconegui abans de llegir una sola paraula." },
      { t: "Entendre abans de dibuixar", d: "Començo per qui ho farà servir i què necessita resoldre. Les pantalles arriben després, quan ja sé quina pregunta respon cadascuna." },
      { t: "Orientar abans que decorar", d: "Una interfície funciona com un senyal: s'ha d'entendre d'un cop d'ull. Si alguna cosa necessita explicació, el problema és al disseny." },
      { t: "Treure fins que funcioni", d: "Abans d'afegir, pregunto què sobra. El que queda ha de tenir una raó." },
      { t: "Dissenyar sabent construir", d: "Dissenyo i programo, així que cada decisió visual ja compta amb com es construirà, i cada línia de codi amb qui la farà servir." },
      { t: "El detall és el producte", d: "Una transició, un estat buit, un error ben escrit. Aquí es nota la cura." },
    ],
    pathTitle: "Trajectòria",
    kinds: { work: "Experiència", study: "Formació" },
    path: [
      { years: "2025—26", title: "Desenvolupador de programari", place: "Solucions Socials Sostenibles", kind: "work", desc: "Disseny i implementació d'interfícies per a plataformes logístiques. Lògica de negoci connectant frontend i backend amb estructures de dades pensades per a la interfície." },
      { years: "2024—", title: "Desenvolupament d'Aplicacions Multiplataforma", place: "La Salle Gràcia", kind: "study", desc: "Programació orientada a objectes, apps mòbils i d'escriptori, bases de dades i arquitectura de programari." },
      { years: "2026—", title: "Desenvolupament d'Aplicacions Web", place: "La Salle Gràcia", kind: "study", desc: "Desenvolupament web client i servidor, disseny d'interfícies, desplegament i accessibilitat." },
    ],
    stackTitle: "Eines",
    stackIntro: "Del primer esbós a producció.",
    cats: { all: "Tot", design: "Disseny", ai: "IA", front: "Frontend", back: "Backend", tools: "Plataformes" },
    outsideTitle: "Fora de la pantalla",
    cv: "Descarregar CV",
    outside: "Per Barcelona em fixo en el disseny que no s'anuncia: l'arquitectura, el mobiliari urbà, com s'ordena una plaça o una façana. Moltes de les meves idees comencen allà, no davant de l'ordinador.",
  },
  en: {
    h: ["I design", "and build.", "With judgement."],
    manifesto: [
      "I'm Pablo. I design interfaces and I build them.",
      "I come from code: I'm studying Cross-platform and Web Application Development at La Salle Gràcia and work as a developer at Solucions Socials Sostenibles. So when I design, I already know how it will be built, and when I code, I think about who will use it.",
    ],
    thinkTitle: "How I think",
    principles: [
      { t: "An identity you can feel", d: "Usability is the foundation, but what drives me is what a screen conveys: the atmosphere, the rhythm, the feeling it leaves. I want every site to have its own identity, recognisable before you read a single word." },
      { t: "Understand before drawing", d: "I start with who will use it and what they need to solve. Screens come later, once I know which question each one answers." },
      { t: "Guide before decorating", d: "An interface works like a sign: it has to be understood at a glance. If something needs explaining, the problem is in the design." },
      { t: "Remove until it works", d: "Before adding, I ask what's unnecessary. Whatever stays needs a reason." },
      { t: "Design knowing how to build", d: "I design and I code, so every visual decision already accounts for how it will be built, and every line of code for who will use it." },
      { t: "Detail is the product", d: "A transition, an empty state, a well-written error. That's where care shows." },
    ],
    pathTitle: "Path",
    kinds: { work: "Experience", study: "Education" },
    path: [
      { years: "2025—26", title: "Software developer", place: "Solucions Socials Sostenibles", kind: "work", desc: "Designed and built interfaces for logistics platforms. Business logic connecting frontend and backend with data structures shaped around the interface." },
      { years: "2024—", title: "Cross-platform Application Development", place: "La Salle Gràcia", kind: "study", desc: "Object-oriented programming, mobile and desktop apps, databases and software architecture." },
      { years: "2026—", title: "Web Application Development", place: "La Salle Gràcia", kind: "study", desc: "Client and server-side web development, interface design, deployment and accessibility." },
    ],
    stackTitle: "Tools",
    stackIntro: "From first sketch to production.",
    cats: { all: "All", design: "Design", ai: "AI", front: "Frontend", back: "Backend", tools: "Platforms" },
    outsideTitle: "Off screen",
    cv: "Download CV",
    outside: "Around Barcelona I notice the design nobody advertises: architecture, street furniture, the way a square or a façade is put together. Many of my ideas start there, not in front of the computer.",
  },
}
