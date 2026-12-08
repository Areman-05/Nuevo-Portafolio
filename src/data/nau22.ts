import type { CaseBase, Tx } from "./cases"

const x = (es: string, ca: string, en: string): Tx => ({ es, ca, en })
const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`

// Nau 22 as seven spreads, from the brief to what I'd change
export const NAU: CaseBase = {
  id: "nau-22",
  number: "01",
  year: "2026",
  image: asset("work/nau-22-cover.webp"),
  // 0 inicio, 1 programa, 2 exposición, 3 artistas, 4 artista, 5 journal, 6 proyecto
  images: [1, 2, 3, 4, 5, 6, 7].map((n) => asset(`work/nau-22-${n}.webp`)),
  ready: true,
  repo: "https://github.com/Areman-05/Nau-22",
  live: "https://areman-05.github.io/Nau-22/",
  blocks: [
    {
      label: x("El encargo", "L'encàrrec", "The brief"),
      img: 0,
      body: [
        x(
          "Nau 22 es una galería de arte contemporáneo imaginada en una **antigua fábrica textil del Poblenou**. Me puse un encargo propio con tres condiciones: que la web transmitiera el edificio, que **la obra fuera siempre lo más grande de la pantalla** y que nadie tuviera que buscar el horario.",
          "Nau 22 és una galeria d'art contemporani imaginada en una **antiga fàbrica tèxtil del Poblenou**. Em vaig posar un encàrrec propi amb tres condicions: que la web transmetés l'edifici, que **l'obra fos sempre el més gran de la pantalla** i que ningú hagués de buscar l'horari.",
          "Nau 22 is a contemporary art gallery imagined inside a **former textile factory in Poblenou**. I set myself a brief with three conditions: the site had to feel like the building, **the artwork always had to be the largest thing on screen**, and nobody should have to hunt for opening hours.",
        ),
        x(
          "Casi todas las webs de galería que revisé caían en dos extremos: **catálogos fríos** de miniaturas o portadas de agencia que **gritan más que las obras**. Busqué un tercer camino: una web que se comportara como una sala recién pintada.",
          "Gairebé totes les webs de galeria que vaig revisar queien en dos extrems: **catàlegs freds** de miniatures o portades d'agència que **criden més que les obres**. Vaig buscar un tercer camí: una web que es comportés com una sala acabada de pintar.",
          "Almost every gallery site I reviewed fell into two extremes: **cold thumbnail catalogues** or agency homepages that **shout louder than the work**. I looked for a third way: a site that behaves like a freshly painted room.",
        ),
      ],
    },
    {
      label: x("Personas", "Persones", "People"),
      img: 3,
      body: [
        x(
          "Antes de abrir Figma escribí quién llega a la web de una galería. **La visitante** quiere saber qué hay ahora y hasta cuándo; **el coleccionista** vio una pieza en una feria y quiere preguntar por ella sin formularios; **la prensa y los artistas** buscan un archivo ordenado. De ahí salió la regla que ordena toda la arquitectura: cada perfil llega a lo suyo **en dos clics** y ninguno tropieza con lo que busca otro.",
          "Abans d'obrir Figma vaig escriure qui arriba a la web d'una galeria. **La visitant** vol saber què hi ha ara i fins quan; **el col·leccionista** va veure una peça en una fira i vol preguntar-hi sense formularis; **la premsa i els artistes** busquen un arxiu ordenat. D'aquí va sortir la regla que ordena tota l'arquitectura: cada perfil arriba al que busca **en dos clics** i cap no ensopega amb el que busca un altre.",
          "Before opening Figma I wrote down who lands on a gallery website. **The visitor** wants to know what's on and until when; **the collector** saw a piece at a fair and wants to ask about it without a form; **press and artists** look for a tidy archive. That gave the rule behind the whole architecture: every profile reaches what they need **in two clicks**, and none trips over what someone else is looking for.",
        ),
      ],
    },
    {
      label: x("Concepto", "Concepte", "Concept"),
      img: 2,
      body: [
        x(
          "El concepto salió de observar cómo se monta una exposición. Siempre hay tres capas y en el mismo orden: **la pared, la obra y la cartela**. Cada vista de la web respeta esa jerarquía.",
          "El concepte va sortir d'observar com es munta una exposició. Sempre hi ha tres capes i en el mateix ordre: **la paret, l'obra i la cartel·la**. Cada vista de la web respecta aquesta jerarquia.",
          "The concept came from watching how an exhibition is hung. There are always three layers, in the same order: **the wall, the work and the label**. Every view on the site keeps that hierarchy.",
        ),
        x(
          "Para la portada probé un **carrusel a pantalla completa**, que hacía pasar la obra como un anuncio, y una **rejilla de exposiciones**, que parecía un catálogo. Me quedé con una tercera vía: el nombre a escala de vinilo de pared, lo que está en sala y la próxima inauguración.",
          "Per a la portada vaig provar un **carrusel a pantalla completa**, que feia passar l'obra com un anunci, i una **graella d'exposicions**, que semblava un catàleg. Em vaig quedar amb una tercera via: el nom a escala de vinil de paret, el que hi ha a sala i la propera inauguració.",
          "For the homepage I tried a **full-screen carousel**, which made the work flash past like an ad, and an **exhibition grid**, which read as a catalogue. I kept a third route: the name at wall-vinyl scale, what's on now and the next opening.",
        ),
      ],
    },
    {
      label: x("Sistema", "Sistema", "System"),
      img: 1,
      specimen: {
        fonts: [
          {
            family: "Cormorant Garamond",
            css: "'Cormorant Garamond', Georgia, serif",
            weight: 500,
            sample: "NAU 22",
            size: "clamp(44px, 5.4vw, 80px)",
            role: x("Titulares", "Titulars", "Headlines"),
          },
          {
            family: "Montserrat",
            css: "Montserrat, 'Helvetica Neue', sans-serif",
            weight: 400,
            sample: "Aa Bb Cc",
            size: "clamp(28px, 3vw, 44px)",
            role: x("Lectura", "Lectura", "Reading"),
          },
          {
            family: "Monospace",
            css: "ui-monospace, SFMono-Regular, Menlo, monospace",
            weight: 400,
            sample: "EN SALA · 1992",
            size: "clamp(12px, 1.1vw, 15px)",
            tracking: "0.2em",
            role: x("Cartelas", "Cartel·les", "Labels"),
          },
        ],
        colors: [
          { hex: "#FFFFFF", name: x("Pared", "Paret", "Wall") },
          { hex: "#111111", name: x("Tinta", "Tinta", "Ink") },
          { hex: "#888888", name: x("Cartela", "Cartel·la", "Label") },
          { hex: "#0044CC", name: x("Señal", "Senyal", "Signal") },
        ],
      },
      body: [
        x(
          "Tres voces tipográficas y una paleta mínima, elegidas como los materiales de una sala. **Cormorant Garamond** en mayúsculas para los titulares, a escala de cartel; **Montserrat** para leer sin competir; y una **monoespaciada** para las cartelas. El color se reduce a pared, tinta y gris, con **un único acento azul** reservado para lo que está pasando ahora.",
          "Tres veus tipogràfiques i una paleta mínima, triades com els materials d'una sala. **Cormorant Garamond** en majúscules per als titulars, a escala de cartell; **Montserrat** per llegir sense competir; i una **monoespaiada** per a les cartel·les. El color es redueix a paret, tinta i gris, amb **un únic accent blau** reservat per al que està passant ara.",
          "Three typographic voices and a minimal palette, chosen like the materials of a room. **Cormorant Garamond** in capitals for headlines, at poster scale; **Montserrat** for reading without competing; and a **monospace** for labels. Colour comes down to wall, ink and grey, with **a single blue accent** kept for what's happening right now.",
        ),
      ],
    },
    {
      label: x("Decisiones", "Decisions", "Decisions"),
      img: 4,
      body: [
        x(
          "Lo que se quitó pesa tanto como lo que se puso. **No hay precios en pantalla**: un precio convierte una obra en producto, y las galerías lo dan bajo consulta. A cambio, **la consulta es un correo ya escrito** con la pieza, el artista y la exposición; el coleccionista solo añade su nombre.",
          "El que es va treure pesa tant com el que es va posar. **No hi ha preus a la pantalla**: un preu converteix una obra en producte, i les galeries el donen sota consulta. A canvi, **la consulta és un correu ja escrit** amb la peça, l'artista i l'exposició; el col·leccionista només hi afegeix el nom.",
          "What was removed matters as much as what was added. **There are no prices on screen**: a price turns a work into a product, and galleries share it on request. In exchange, **the enquiry is a pre-written email** with the piece, artist and exhibition; the collector only adds their name.",
        ),
        x(
          "Cada artista se presenta **como una cartela**: metadatos a un lado, biografía en el centro y una sola obra colgada a la derecha. Y en cada ficha, **la ruta de vuelta se lee antes que el contenido**.",
          "Cada artista es presenta **com una cartel·la**: metadades a un costat, biografia al centre i una sola obra penjada a la dreta. I a cada fitxa, **la ruta de tornada es llegeix abans que el contingut**.",
          "Each artist is introduced **like a wall label**: metadata on one side, the bio in the middle and a single work hung on the right. And on every page, **the way back reads before the content**.",
        ),
      ],
    },
    {
      label: x("Construcción", "Construcció", "Build"),
      img: 5,
      body: [
        x(
          "Next.js con exportación estática, React, TypeScript y Tailwind, desplegado en GitHub Pages **sin servidor ni CMS**. Cada exposición, artista y noticia tiene su propio modelo de datos y unos tests impiden publicar una ficha incompleta: un error de contenido es **un error de compilación, no una sorpresa en producción**.",
          "Next.js amb exportació estàtica, React, TypeScript i Tailwind, desplegat a GitHub Pages **sense servidor ni CMS**. Cada exposició, artista i notícia té el seu propi model de dades i uns tests impedeixen publicar una fitxa incompleta: un error de contingut és **un error de compilació, no una sorpresa en producció**.",
          "Next.js with static export, React, TypeScript and Tailwind, deployed to GitHub Pages **with no server or CMS**. Every exhibition, artist and news item has its own data model, and tests block incomplete entries: a content mistake is **a build error, not a surprise in production**.",
        ),
      ],
    },
    {
      label: x("Resultado", "Resultat", "Outcome"),
      img: 6,
      links: true,
      body: [
        x(
          "**Siete vistas** que se recorren como una visita: del portal al artista y del artista a la consulta, sin salir nunca del tono de la sala. La web está publicada y **el código es abierto**.",
          "**Set vistes** que es recorren com una visita: del portal a l'artista i de l'artista a la consulta, sense sortir mai del to de la sala. La web està publicada i **el codi és obert**.",
          "**Seven views** you walk through like a visit: from the entrance to the artist and from the artist to the enquiry, never leaving the tone of the room. The site is live and **the code is open**.",
        ),
      ],
    },
    {
      label: x("Qué haría distinto", "Què faria diferent", "What I'd do differently"),
      body: [
        x(
          "Probaría la portada **con visitantes reales**: la decidí mirando galerías, no viendo a gente usarlas. Subiría el contraste del gris de las cartelas, que se queda justo en el límite de legibilidad. Y si la galería creciera, llevaría el contenido a **un CMS ligero**.",
          "Provaria la portada **amb visitants reals**: la vaig decidir mirant galeries, no veient gent fer-les servir. Pujaria el contrast del gris de les cartel·les, que queda just al límit de llegibilitat. I si la galeria creixés, portaria el contingut a **un CMS lleuger**.",
          "I'd test the homepage **with real visitors**: I decided it by studying galleries, not by watching people use them. I'd raise the contrast of the label grey, which sits right at the edge of legibility. And if the gallery grew, I'd move the content into **a lightweight CMS**.",
        ),
      ],
    },
  ],
  copy: {
    es: {
      title: "Nau 22",
      kicker: "Galería de arte contemporáneo",
      outcome: "Diseñar la web de una galería como se monta una sala: primero la pared vacía, después la obra y, al final, la cartela.",
      discipline: "UX/UI · Frontend",
      facts: ["Diseño UX/UI y frontend", "2026", "Next.js, React, TypeScript"],
    },
    ca: {
      title: "Nau 22",
      kicker: "Galeria d'art contemporani",
      outcome: "Dissenyar la web d'una galeria com es munta una sala: primer la paret buida, després l'obra i, al final, la cartel·la.",
      discipline: "UX/UI · Frontend",
      facts: ["Disseny UX/UI i frontend", "2026", "Next.js, React, TypeScript"],
    },
    en: {
      title: "Nau 22",
      kicker: "Contemporary art gallery",
      outcome: "Designing a gallery website the way a room is hung: first the empty wall, then the work and, last, the label.",
      discipline: "UX/UI · Frontend",
      facts: ["UX/UI design and frontend", "2026", "Next.js, React, TypeScript"],
    },
  },
}
