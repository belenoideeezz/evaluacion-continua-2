// Datos de eventos con códigos evt-0002 hasta evt-0010
// Las imágenes están en la carpeta local "assets"
const eventosData = [
  {
    codigo: "evt-0002",
    titulo: "🎻 Concierto Sinfónico de Verano",
    lugar: "Teatro Mayor - Bogotá",
    fecha: "05 de diciembre de 2025",
    hora: "19:30",
    precio: "$120",
    moneda: "COP",
    categoria: "concierto",
    colorAcento: "#3a6ea5",
    imagen: "assets/concierto-sinfonico.jpg",
    imagenFallback:
      "https://placehold.co/600x400/3a6ea5/white?text=Concierto+Sinfónico",
  },
  {
    codigo: "evt-0003",
    titulo: "🎤 Festival Urbano 2025",
    lugar: "Estudio Nacional - Lima",
    fecha: "20 de noviembre de 2025",
    hora: "18:00",
    precio: "PEN 150",
    moneda: "PEN",
    categoria: "festival",
    colorAcento: "#e07a5f",
    imagen: "assets/festival-urbano.jpg",
    imagenFallback:
      "https://placehold.co/600x400/e07a5f/white?text=Festival+Urbano",
  },
  {
    codigo: "evt-0004",
    titulo: "😂 Stand-Up Comedy Night",
    lugar: "Teatro Vortería - Buenos Aires",
    fecha: "18 de octubre de 2025",
    hora: "19:00",
    precio: "ARS 45",
    moneda: "ARS",
    categoria: "comedia",
    colorAcento: "#9c89b8",
    imagen: "assets/standup-comedy.jpg",
    imagenFallback:
      "https://placehold.co/600x400/9c89b8/white?text=Stand-Up+Comedy",
  },
  {
    codigo: "evt-0005",
    titulo: "🎭 La Casa de Bernarda Alba",
    lugar: "Teatro de la Ciudad - Ciudad de México",
    fecha: "15 de septiembre de 2025",
    hora: "21:00",
    precio: "MXN 60",
    moneda: "MXN",
    categoria: "teatro",
    colorAcento: "#b5838d",
    imagen: "assets/bernarda-alba.jpg",
    imagenFallback:
      "https://placehold.co/600x400/b5838d/white?text=La+Casa+de+Bernarda+Alba",
  },
  {
    codigo: "evt-0006",
    titulo: "🤘 Maratón Rock al Parque",
    lugar: "Parque Simón Bolívar - Bogotá",
    fecha: "10 de noviembre de 2025",
    hora: "14:00",
    precio: "Gratis",
    moneda: "COP",
    categoria: "gratis",
    colorAcento: "#4c9f70",
    imagen: "assets/rock-parque.jpg",
    imagenFallback:
      "https://placehold.co/600x400/4c9f70/white?text=Rock+al+Parque",
  },
  {
    codigo: "evt-0007",
    titulo: "🦢 Ballet: El Lago de los Cisnes",
    lugar: "Teatro Municipal - Santiago de Chile",
    fecha: "12 de diciembre de 2025",
    hora: "18:00",
    precio: "CLP 200",
    moneda: "CLP",
    categoria: "danza",
    colorAcento: "#5e7b9c",
    imagen: "assets/lago-cisnes.jpg",
    imagenFallback:
      "https://placehold.co/600x400/5e7b9c/white?text=El+Lago+de+los+Cisnes",
  },
  {
    codigo: "evt-0008",
    titulo: "💡 Conferencia Tecnología Futuro 2025",
    lugar: "Centro de Convenciones - Quito",
    fecha: "20 de agosto de 2025",
    hora: "09:00",
    precio: "US$ 100",
    moneda: "USD",
    categoria: "conferencia",
    colorAcento: "#2d6a4f",
    imagen: "assets/conferencia-tech.jpg",
    imagenFallback:
      "https://placehold.co/600x400/2d6a4f/white?text=Conferencia+Tech",
  },
  {
    codigo: "evt-0009",
    titulo: "🎷 Festival de Jazz en la Costa",
    lugar: "Plaza Principal - Cartagena",
    fecha: "15 de julio de 2025",
    hora: "20:00",
    precio: "$75",
    moneda: "USD",
    categoria: "festival",
    colorAcento: "#f4a261",
    imagen: "assets/jazz-costa.jpg",
    imagenFallback:
      "https://placehold.co/600x400/f4a261/white?text=Festival+de+Jazz",
  },
  {
    codigo: "evt-0010",
    titulo: "✨ Gracia",
    lugar: "Auditorio Principal - Lima",
    fecha: "22 de septiembre de 2025",
    hora: "19:00 hrs",
    precio: "Gratis",
    moneda: "Gratuito",
    categoria: "gratis",
    colorAcento: "#c44536",
    imagen: "assets/gracia.jpg",
    imagenFallback: "https://placehold.co/600x400/c44536/white?text=Gracia",
    infoExtra: "🎟️ 1500 cupos disponibles · Evento gratuito",
  },
];

// Evento especial de Cine al Aire Libre
const eventoCine = {
  codigo: "evt-0011",
  titulo: "🎬 Cine al Aire Libre: Ciclo de Clásicos",
  lugar: "Parque de los Deseos, Medellín",
  fecha: "Funciones: 25-27 julio 2025",
  hora: "19:00",
  precio: "Gratis",
  moneda: "Gratuito",
  categoria: "gratis",
  colorAcento: "#4f6d8a",
  imagen: "assets/cine-clasicos.jpg",
  imagenFallback:
    "https://placehold.co/600x400/4f6d8a/white?text=Cine+al+Aire+Libre",
  descripcion:
    "Proyección gratuita de películas clásicas bajo las estrellas. Lleva tu manta, tu pícnic y disfruta el cine como nunca antes.",
  lineup: "CineClub Urbano",
};

// Agregar el evento de Cine al array principal
eventosData.push(eventoCine);

// Función para obtener eventos
function getEventos() {
  return eventosData;
}

// Exportar para uso global
window.eventosData = eventosData;
window.getEventos = getEventos;

// Mostrar en consola las rutas de imágenes para verificación
console.log("📁 Imágenes cargadas desde carpeta: /assets/");
console.log("📋 Total eventos:", eventosData.length);
