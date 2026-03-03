// data.js — contenido editable (si mañana RouteNote cambia el UI, ustedes editan esto y ya)
export const APP = {
  title: "Guía: subir música a plataformas",
  subtitle: "Distribución independiente · RouteNote",
};

export const HOME = {
  headline: "¿Cómo subo mi música a Spotify y otras plataformas?",
  intro:
    "Para subir música normalmente NO le escribes a Spotify. Usas un distribuidor (RouteNote, DistroKid, CD Baby, etc.) que la envía a las tiendas. Esta guía te deja el proceso clarito y sin misticismo.",
  bullets: [
    "Aprende la diferencia entre distribuidor y plataforma.",
    "Decide si te conviene plan gratis o pago.",
    "Sigue el paso a paso (RouteNote) como si fuera un juego con misiones."
  ],
  quickFacts: [
    { label: "Lo que más tumba lanzamientos", value: "portadas con logos / texto raro" },
    { label: "Lo que más confunde", value: "ISRC/UPC y créditos" },
    { label: "Lo que más duele", value: "cambiar metadata después" },
  ]
};

export const GLOSSARY = [
  { term: "Distribuidor", def: "Servicio que envía tu música a Spotify/Apple/Deezer y gestiona reportes/pagos." },
  { term: "ISRC", def: "Identificador único de una canción (la 'cédula' del track). Uno por canción." },
  { term: "UPC/EAN", def: "Identificador del lanzamiento (single/EP/álbum). Uno por release." },
  { term: "Metadata", def: "Información del lanzamiento: títulos, artistas, autores, género, créditos, etc." },
  { term: "Split", def: "Porcentaje de participación de autores/productores (quién se gana qué)." },
  { term: "Content ID", def: "Sistema para monetizar/detectar usos en YouTube. Puede traer reclamos si se usa mal." },
];

export const CHECKLIST = {
  headline: "Checklist antes de subir (para evitar llorar después)",
  items: [
    { title: "Audio listo", detail: "Ideal WAV (calidad alta). Evita MP3 re-comprimido si puedes." },
    { title: "Portada en alta", detail: "Cuadrada, mínimo 3000x3000, sin logos de tiendas, sin URLs, sin texto 'Available now'." },
    { title: "Nombres consistentes", detail: "Artista, canción y release escritos igual en todo lado. Sin emojis en títulos (mejor no tentar al destino)." },
    { title: "Créditos claros", detail: "Autores/compositores/productores. Si hay colaboradores: deja todo acordado." },
    { title: "¿Cover?", detail: "Ojo con licencias. No todos los distribuidores cubren eso igual." },
    { title: "Fecha de lanzamiento", detail: "Pon una fecha futura para que dé tiempo de revisión y pitch." },
  ]
};

export const QUIZ = {
  headline: "Primero, define tu caso (para darte la ruta correcta)",
  questions: [
    {
      id: "budget",
      label: "¿Quieres pagar o prefieres empezar gratis?",
      options: [
        { value: "free", label: "Gratis (me aguanto comisiones/esperas)" },
        { value: "paid", label: "Pago (quiero más control/rapidez)" },
      ]
    },
    {
      id: "releaseType",
      label: "¿Qué vas a lanzar?",
      options: [
        { value: "single", label: "Single (1 canción)" },
        { value: "ep", label: "EP (2–6 canciones)" },
        { value: "album", label: "Álbum (7+ canciones)" },
      ]
    },
    {
      id: "isCover",
      label: "¿Alguna canción es cover (no es composición tuya)?",
      options: [
        { value: "no", label: "No" },
        { value: "yes", label: "Sí" },
      ]
    }
  ]
};

// Wizard RouteNote: pasos + notas + validaciones “humanas”
export const ROUTENOTE_STEPS = [
  {
    id: "rn-0",
    title: "Paso 0 · Checklist express",
    tag: "preparación",
    body: [
      "Antes de entrar a RouteNote, deja listo lo básico:",
      "- Audio final (ideal WAV).",
      "- Portada cuadrada (mínimo 3000x3000).",
      "- Títulos y nombre de artista bien escritos.",
      "- Créditos: autores/compositores/productores."
    ],
    tips: [
      "Pro tip: escribir 'Version', 'Remaster', '(Live)' sin que sea verdad = problemas. No inventen."
    ]
  },
  {
    id: "rn-1",
    title: "Paso 1 · Crear cuenta y perfil",
    tag: "cuenta",
    body: [
      "Crea tu cuenta en RouteNote y completa datos básicos.",
      "Configura desde temprano cómo vas a recibir pagos (para no acordarte tres meses después)."
    ],
    tips: [
      "Usa un correo que no vayas a perder. Parece obvio, pero el mundo está lleno de sorpresas."
    ]
  },
  {
    id: "rn-2",
    title: "Paso 2 · Crear un Release",
    tag: "release",
    body: [
      "En RouteNote, crea un nuevo lanzamiento (Release).",
      "Elige si es Single / EP / Album y define el artista principal.",
      "Revisa que el nombre de artista quede EXACTO como lo quieres ver en Spotify."
    ],
    tips: [
      "Si ya tienes perfil en Spotify: usa el mismo nombre tal cual, para evitar duplicados."
    ]
  },
  {
    id: "rn-3",
    title: "Paso 3 · Subir audio",
    tag: "audio",
    body: [
      "Sube los archivos de audio de cada track.",
      "Verifica el orden de canciones si es EP/álbum.",
      "Marca explícito/clean si aplica."
    ],
    tips: [
      "No uses 'final_final_ahora_si.wav'. Nombra archivos con orden y título."
    ]
  },
  {
    id: "rn-4",
    title: "Paso 4 · Subir portada",
    tag: "arte",
    body: [
      "Sube la portada del lanzamiento.",
      "Evita logos, URLs, redes sociales y textos tipo 'Disponible en Spotify'.",
      "Procura que se vea bien en miniatura (celular)."
    ],
    tips: [
      "Si la portada se ve bien solo cuando haces zoom, se ve mal. Así de cruel."
    ]
  },
  {
    id: "rn-5",
    title: "Paso 5 · Metadata y créditos",
    tag: "metadata",
    body: [
      "Completa: título de canciones, autores/compositores, género, idioma, letras (si aplica).",
      "Si hay colaboradores, deja claro 'featured' y roles.",
      "Revisa acentos y mayúsculas. Spotify no corrige por amor."
    ],
    tips: [
      "Los errores de metadata son los más demorados de corregir. Respira y revisa."
    ]
  },
  {
    id: "rn-6",
    title: "Paso 6 · Tiendas y territorios",
    tag: "tiendas",
    body: [
      "Selecciona las tiendas donde quieres distribuir (Spotify, Apple Music, YouTube Music, Deezer...).",
      "Puedes elegir territorios (países) según tu estrategia."
    ],
    tips: [
      "Para empezar, marca las principales. Distribuir a 200 tiendas no te vuelve famoso automáticamente."
    ]
  },
  {
    id: "rn-7",
    title: "Paso 7 · Fecha de lanzamiento y revisión",
    tag: "fecha",
    body: [
      "Elige una fecha futura para el lanzamiento.",
      "Haz revisión final: audio, portada y metadata.",
      "Envía el release para aprobación."
    ],
    tips: [
      "Recomendación: deja margen de varios días. Las revisiones no obedecen a tu afán."
    ]
  },
  {
    id: "rn-8",
    title: "Paso 8 · Después de publicar",
    tag: "post",
    body: [
      "Reclama tus perfiles:",
      "- Spotify for Artists",
      "- Apple Music for Artists",
      "Organiza links oficiales y material para promo (bio, fotos, canvas si aplica)."
    ],
    tips: [
      "Tu música ya está arriba. Ahora toca la parte donde sí tienes que moverte: promoción."
    ]
  }
];

export const WARNINGS = {
  cover:
    "Ojo: si es cover, revisa licencias y políticas del distribuidor. No es solo 'la subo y ya'.",
  freeVsPaid: {
    free:
      "Plan gratis: normalmente implica comisión/porcentaje para el distribuidor y/o pagos más lentos.",
    paid:
      "Plan pago: suele dar más control y velocidad, pero revisa costos (anual, por release, extras como Content ID)."
  }
};
