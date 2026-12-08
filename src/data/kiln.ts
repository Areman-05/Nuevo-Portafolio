import type { CaseBase, Tx } from "./cases"

const x = (es: string, ca: string, en: string): Tx => ({ es, ca, en })
const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`

// Files keep the numbering of the original captures (03 still to come)
const SHOTS = ["01", "02", "04", "05", "06", "07", "08", "09", "10", "11", "12"]
const at = (n: string) => SHOTS.indexOf(n)

// Kiln, a specialty roaster in Gràcia: from the brief to what I'd change
export const KILN: CaseBase = {
  id: "kiln",
  number: "02",
  year: "2026",
  image: asset("work/kiln-cover.jpg"),
  images: SHOTS.map((n) => asset(`work/kiln-${n}.webp`)),
  ratio: "1364 / 1238",
  ready: true,
  repo: "https://github.com/Areman-05/Kiln",
  live: "https://areman-05.github.io/Kiln/",
  blocks: [
    {
      label: x("El encargo", "L'encàrrec", "The brief"),
      img: at("01"),
      body: [
        x(
          "Kiln es un tostadero de café de especialidad en **Gràcia, Barcelona**. No quería un marketplace ni un panel de e-commerce, sino algo más cercano a la pizarra de la barra: **la carta de temporada, el origen, la suscripción y la visita**, en una interfaz que no se pusiera delante del café.",
          "Kiln és un torrador de cafè d'especialitat a **Gràcia, Barcelona**. No volia un marketplace ni un panell d'e-commerce, sinó una cosa més propera a la pissarra de la barra: **la carta de temporada, l'origen, la subscripció i la visita**, en una interfície que no es posés davant del cafè.",
          "Kiln is a specialty coffee roaster in **Gràcia, Barcelona**. I didn't want a marketplace or an e-commerce dashboard, but something closer to the chalkboard behind the bar: **the seasonal menu, origin, subscription and a visit**, in an interface that never stands in front of the coffee.",
        ),
        x(
          "Las tiendas de café online suelen hablar el idioma del descuento: banners, contadores y etiquetas de oferta. Las referencias fueron otras, **Sey, Tim Wendelboe y Assembly**, tostaderos que venden con calma y dejan que el producto se explique solo.",
          "Les botigues de cafè en línia solen parlar l'idioma del descompte: bàners, comptadors i etiquetes d'oferta. Les referències van ser unes altres, **Sey, Tim Wendelboe i Assembly**, torradors que venen amb calma i deixen que el producte s'expliqui sol.",
          "Online coffee shops usually speak the language of discounts: banners, countdowns and sale badges. My references were different, **Sey, Tim Wendelboe and Assembly**, roasters that sell calmly and let the product explain itself.",
        ),
      ],
    },
    {
      label: x("Personas", "Persones", "People"),
      img: at("02"),
      body: [
        x(
          "Escribí cinco motivos para entrar en la web: **descubrir qué se tuesta esta semana**, recibir café a un ritmo fijo, prepararlo bien en casa, saber de quién viene y pasar por la barra. Por eso Novedades no es el catálogo entero, sino **una selección corta de la cosecha estacional**, con la fecha de tueste a la vista.",
          "Vaig escriure cinc motius per entrar a la web: **descobrir què es torra aquesta setmana**, rebre cafè a un ritme fix, preparar-lo bé a casa, saber de qui ve i passar per la barra. Per això Novetats no és el catàleg sencer, sinó **una selecció curta de la collita estacional**, amb la data de torrat a la vista.",
          "I wrote down five reasons to visit: **discovering what's roasting this week**, getting coffee on a set rhythm, brewing it well at home, knowing who grew it and dropping by the bar. That's why New in isn't the full catalogue but **a short selection of the seasonal harvest**, with the roast date in plain sight.",
        ),
      ],
    },
    {
      label: x("Arquitectura", "Arquitectura", "Architecture"),
      img: at("12"),
      body: [
        x(
          "La regla fue **una vista, una pregunta**: Inicio responde qué hay hoy; Café, qué compro; Origen, de quién; Preparar, cómo; y Visítanos, dónde. Todo el recorrido cabe en un viaje: de «qué hay esta semana» a «este lote», y de ahí a prepararlo o pedirlo.",
          "La regla va ser **una vista, una pregunta**: Inici respon què hi ha avui; Cafè, què compro; Origen, de qui; Preparar, com; i Visita'ns, on. Tot el recorregut cap en un viatge: de «què hi ha aquesta setmana» a «aquest lot», i d'aquí a preparar-lo o demanar-lo.",
          "The rule was **one view, one question**: Home answers what's on today; Coffee, what to buy; Origin, from whom; Brew, how; and Visit, where. The whole journey fits in one path: from “what's in this week” to “this lot”, then to brewing or ordering it.",
        ),
        x(
          "La cabecera solo tiene **Menú, kiln y Cesta**. Las secciones viven en un panel lateral, con las seis principales en grande, las secundarias en pequeño y un buscador arriba: la navegación aparece cuando se pide y desaparece cuando no.",
          "La capçalera només té **Menú, kiln i Cistella**. Les seccions viuen en un panell lateral, amb les sis principals en gran, les secundàries en petit i un cercador a dalt: la navegació apareix quan es demana i desapareix quan no.",
          "The header holds only **Menu, kiln and Bag**. Sections live in a side panel, the six main ones large, the secondary ones small, with search at the top: navigation shows up when asked for and disappears when it isn't.",
        ),
      ],
    },
    {
      label: x("Sistema", "Sistema", "System"),
      img: at("05"),
      specimen: {
        fonts: [
          {
            family: "Jost",
            css: "Jost, 'Helvetica Neue', sans-serif",
            weight: 300,
            sample: "kiln",
            size: "clamp(52px, 6vw, 92px)",
            tracking: "0.04em",
            role: x("Estructura", "Estructura", "Structure"),
          },
          {
            family: "Newsreader",
            css: "Newsreader, Georgia, serif",
            weight: 400,
            sample: "Recién tostado",
            size: "clamp(26px, 2.6vw, 40px)",
            role: x("Entradillas", "Entradetes", "Ledes"),
          },
        ],
        colors: [
          { hex: "#050505", name: x("Fondo", "Fons", "Ground") },
          { hex: "#FFFFFF", name: x("Texto", "Text", "Text") },
          { hex: "#B8B8B8", name: x("Lectura", "Lectura", "Reading") },
          { hex: "#5F5F5F", name: x("Apoyo", "Suport", "Support") },
        ],
      },
      body: [
        x(
          "Dos voces y ningún color. **Jost**, geométrica y ligera, sostiene la estructura: títulos, menú y precios. **Newsreader**, editorial, abre cada página con una entradilla que suena a cartela de especialidad. La paleta es **monocroma** y la fotografía, en escala de grises con mucho contraste, para que lo único que tenga color sea la taza.",
          "Dues veus i cap color. **Jost**, geomètrica i lleugera, sosté l'estructura: títols, menú i preus. **Newsreader**, editorial, obre cada pàgina amb una entradeta que sona a cartell d'especialitat. La paleta és **monocroma** i la fotografia, en escala de grisos amb molt contrast, perquè l'única cosa amb color sigui la tassa.",
          "Two voices and no colour. **Jost**, geometric and light, holds the structure: titles, menu and prices. **Newsreader**, editorial, opens every page with a lede that reads like a specialty menu card. The palette is **monochrome** and photography is high-contrast greyscale, so the only thing with colour is the cup.",
        ),
      ],
    },
    {
      label: x("Fichas", "Fitxes", "Product pages"),
      img: at("04"),
      body: [
        x(
          "La ficha de lote es **el corazón comercial** de la web. Abre con su ruta de vuelta, «← Café / Halo Hartume», y una foto a sangre que se recorre con dos flechas; debajo, tueste, notas, origen, molienda y tamaño, en el orden en que se decide un café en la barra. Añadir a la cesta es **el último gesto**, no el primero.",
          "La fitxa de lot és **el cor comercial** de la web. S'obre amb la seva ruta de tornada, «← Cafè / Halo Hartume», i una foto a sang que es recorre amb dues fletxes; a sota, torrat, notes, origen, mòlta i mida, en l'ordre en què es decideix un cafè a la barra. Afegir a la cistella és **l'últim gest**, no el primer.",
          "The lot page is **the commercial heart** of the site. It opens with its way back, “← Coffee / Halo Hartume”, and a full-bleed photo you browse with two arrows; below come roast, notes, origin, grind and size, in the order you'd choose a coffee at the bar. Adding to the bag is **the last gesture**, not the first.",
        ),
      ],
    },
    {
      label: x("Objetos", "Objectes", "Objects"),
      img: at("06"),
      body: [
        x(
          "Objetos sigue **el mismo molde** con pocas referencias: herramientas para preparar, servir y guardar, y cerámica de colaboración. El catálogo se mantiene **a dos columnas también en móvil**, con un velo oscuro bajo el nombre y el precio, y al pasar el cursor **un trazo blanco recorre el borde** de cada pieza, de abajo a la izquierda hasta arriba a la derecha.",
          "Objectes segueix **el mateix motlle** amb poques referències: eines per preparar, servir i guardar, i ceràmica de col·laboració. El catàleg es manté **a dues columnes també al mòbil**, amb un vel fosc sota el nom i el preu, i en passar el cursor **un traç blanc recorre la vora** de cada peça, de baix a l'esquerra fins a dalt a la dreta.",
          "Objects follows **the same mould** with few references: tools to brew, serve and store, plus collaborative ceramics. The catalogue stays **two columns on mobile too**, with a dark scrim under name and price, and on hover **a white line traces the edge** of each piece, from bottom left to top right.",
        ),
      ],
    },
    {
      label: x("Suscripción", "Subscripció", "Subscription"),
      img: at("07"),
      body: [
        x(
          "La suscripción **complementa la compra puntual, no la sustituye**. Se configura como se pide en la barra: el café, la molienda y cada cuánto, y el tueste se hace la semana del envío.",
          "La subscripció **complementa la compra puntual, no la substitueix**. Es configura com es demana a la barra: el cafè, la mòlta i cada quant, i el torrat es fa la setmana de l'enviament.",
          "The subscription **complements one-off purchases rather than replacing them**. You set it up the way you'd order at the bar: the coffee, the grind and how often, and it's roasted the week it ships.",
        ),
        x(
          "Nada de pop-ups de urgencia ni descuentos por apuntarse: suscribirse es **un gesto claro** dentro de la página, con pausas y envíos explicados sin jerga de checkout.",
          "Res de pop-ups d'urgència ni descomptes per apuntar-s'hi: subscriure's és **un gest clar** dins de la pàgina, amb pauses i enviaments explicats sense argot de checkout.",
          "No urgency pop-ups or sign-up discounts: subscribing is **a clear gesture** within the page, with pauses and shipping explained without checkout jargon.",
        ),
      ],
    },
    {
      label: x("Dos relatos", "Dos relats", "Two stories"),
      img: at("09"),
      body: [
        x(
          "Origen e Historia son **dos relatos distintos a propósito**. Origen habla de las fincas y de las personas que cultivan el café; Historia, de la nave de Gràcia, del tueste y del criterio. Mezclarlos habría convertido el sourcing en marketing.",
          "Origen i Història són **dos relats diferents a propòsit**. Origen parla de les finques i de les persones que cultiven el cafè; Història, de la nau de Gràcia, del torrat i del criteri. Barrejar-los hauria convertit el sourcing en màrqueting.",
          "Origin and Story are **two separate stories on purpose**. Origin covers the farms and the people who grow the coffee; Story covers the Gràcia warehouse, the roasting and the judgement behind it. Merging them would have turned sourcing into marketing.",
        ),
        x(
          "Para que nadie se pierda entre ambos, cada uno termina **señalando al otro**: «¿Las fincas y el precio? — Ir a Origen».",
          "Perquè ningú no es perdi entre tots dos, cadascun acaba **assenyalant l'altre**: «Les finques i el preu? — Anar a Origen».",
          "So nobody gets lost between them, each one ends by **pointing to the other**: “The farms and the price? — Go to Origin”.",
        ),
      ],
    },
    {
      label: x("La barra", "La barra", "The bar"),
      img: at("11"),
      body: [
        x(
          "Visítanos lleva la web a la calle: **barra y recogida en Carrer de Verdi**, con horario y una foto real del espacio. Profesionales, Ayuda y Envíos usan **el mismo molde editorial** que el resto, para que hasta la letra pequeña suene a Kiln.",
          "Visita'ns porta la web al carrer: **barra i recollida al Carrer de Verdi**, amb horari i una foto real de l'espai. Professionals, Ajuda i Enviaments fan servir **el mateix motlle editorial** que la resta, perquè fins i tot la lletra petita soni a Kiln.",
          "Visit takes the site onto the street: **bar and pick-up on Carrer de Verdi**, with opening hours and a real photo of the space. Wholesale, Help and Shipping use **the same editorial mould** as everything else, so even the small print sounds like Kiln.",
        ),
      ],
    },
    {
      label: x("Construcción", "Construcció", "Build"),
      img: at("10"),
      body: [
        x(
          "Vite, **React 19 y TypeScript**, sin backend ni CMS. Lotes, productores, objetos y fotos viven en un único archivo de datos tipado, y las rutas más pesadas se cargan bajo demanda con React.lazy.",
          "Vite, **React 19 i TypeScript**, sense backend ni CMS. Lots, productors, objectes i fotos viuen en un únic fitxer de dades tipat, i les rutes més pesades es carreguen sota demanda amb React.lazy.",
          "Vite, **React 19 and TypeScript**, with no backend or CMS. Lots, producers, objects and photos live in a single typed data file, and the heaviest routes load on demand with React.lazy.",
        ),
        x(
          "Es un prototipo honesto: **cuenta, cesta, suscripción y checkout funcionan en el navegador** con localStorage y sessionStorage, la sesión aguanta una recarga y se cierra con la pestaña. No hay cobro real, pero el recorrido completo se puede probar de principio a fin.",
          "És un prototip honest: **compte, cistella, subscripció i checkout funcionen al navegador** amb localStorage i sessionStorage, la sessió aguanta una recàrrega i es tanca amb la pestanya. No hi ha cobrament real, però el recorregut sencer es pot provar de principi a fi.",
          "It's an honest prototype: **account, bag, subscription and checkout run in the browser** with localStorage and sessionStorage, the session survives a reload and ends with the tab. There's no real payment, but the full journey can be tried end to end.",
        ),
      ],
    },
    {
      label: x("Resultado", "Resultat", "Outcome"),
      img: at("08"),
      links: true,
      body: [
        x(
          "Una tienda que se recorre **como una visita al tostadero**: lo que hay esta semana, de dónde viene, cómo prepararlo y cómo recibirlo, con el mismo tono en cada pantalla, desde Novedades hasta Regalos. Está publicada y **el código es abierto**.",
          "Una botiga que es recorre **com una visita al torrador**: el que hi ha aquesta setmana, d'on ve, com preparar-lo i com rebre'l, amb el mateix to a cada pantalla, des de Novetats fins a Regals. Està publicada i **el codi és obert**.",
          "A shop you move through **like a visit to the roastery**: what's in this week, where it comes from, how to brew it and how to get it, with the same tone on every screen, from New in to Gifts. It's live and **the code is open**.",
        ),
      ],
    },
    {
      label: x("Qué haría distinto", "Què faria diferent", "What I'd do differently"),
      body: [
        x(
          "Conectaría **un pago real y un backend** para cuentas y suscripciones; el recorrido ya está, falta que sea de verdad. Probaría «encuentra tu café» con gente que no sabe de especialidad. Y revisaría el gris de apoyo, que **sobre negro se queda corto de contraste** en textos pequeños.",
          "Connectaria **un pagament real i un backend** per a comptes i subscripcions; el recorregut ja hi és, falta que sigui de veritat. Provaria «troba el teu cafè» amb gent que no sap d'especialitat. I revisaria el gris de suport, que **sobre negre es queda curt de contrast** en textos petits.",
          "I'd connect **real payments and a backend** for accounts and subscriptions; the journey is there, it just needs to be real. I'd test “find your coffee” with people who know nothing about specialty. And I'd revisit the support grey, which **falls short on contrast against black** in small text.",
        ),
      ],
    },
  ],
  copy: {
    es: {
      title: "Kiln",
      kicker: "Tostadero de café de especialidad",
      outcome: "Una tienda de café que se comporta como la barra de un tostadero: qué se tuesta esta semana, de quién viene y cómo prepararlo, sin banners de por medio.",
      discipline: "UX/UI · Frontend",
      facts: ["Diseño UX/UI y frontend", "2026", "Vite, React 19, TypeScript"],
    },
    ca: {
      title: "Kiln",
      kicker: "Torrador de cafè d'especialitat",
      outcome: "Una botiga de cafè que es comporta com la barra d'un torrador: què es torra aquesta setmana, de qui ve i com preparar-lo, sense bàners pel mig.",
      discipline: "UX/UI · Frontend",
      facts: ["Disseny UX/UI i frontend", "2026", "Vite, React 19, TypeScript"],
    },
    en: {
      title: "Kiln",
      kicker: "Specialty coffee roaster",
      outcome: "A coffee shop that behaves like a roastery bar: what's roasting this week, who grew it and how to brew it, with no banners in the way.",
      discipline: "UX/UI · Frontend",
      facts: ["UX/UI design and frontend", "2026", "Vite, React 19, TypeScript"],
    },
  },
}
