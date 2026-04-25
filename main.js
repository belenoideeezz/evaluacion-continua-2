// Variables globales
let eventosActuales = [];

// Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
  if (window.eventosData) {
    eventosActuales = [...window.eventosData];
    renderizarEventos(eventosActuales);
  } else {
    console.error("No se encontraron datos de eventos");
    document.getElementById("eventsGrid").innerHTML =
      '<div class="loading-spinner">❌ Error cargando eventos</div>';
  }

  inicializarFiltros();
  inicializarBotones();
});

// Función para renderizar eventos (con manejo de imágenes locales)
function renderizarEventos(eventos) {
  const gridContainer = document.getElementById("eventsGrid");

  if (!gridContainer) return;

  if (!eventos || eventos.length === 0) {
    gridContainer.innerHTML =
      '<div class="loading-spinner"><i class="fas fa-info-circle"></i> No hay eventos en esta categoría</div>';
    return;
  }

  let html = "";

  eventos.forEach((evento) => {
    const esGratis =
      evento.precio === "Gratis" || evento.precio.includes("Gratis");
    const precioClass = esGratis ? "price-value free" : "price-value";
    const categoriaIcono = getCategoriaIcono(evento.categoria);

    html += `
      <div class="event-card" data-codigo="${evento.codigo}" data-categoria="${
      evento.categoria
    }">
        <div class="event-image">
          <img src="${evento.imagen}" 
               alt="${evento.titulo}" 
               loading="lazy"
               onerror="this.onerror=null; this.src='${
                 evento.imagenFallback
               }'; this.style.opacity='0.8'">
          <div class="code-badge">${evento.codigo}</div>
          <div class="category-badge">${categoriaIcono} ${
      evento.categoria.charAt(0).toUpperCase() + evento.categoria.slice(1)
    }</div>
        </div>
        <div class="card-accent" style="background: ${
          evento.colorAcento
        };"></div>
        <div class="card-content">
          <h2 class="event-title">${evento.titulo}</h2>
          <div class="event-detail">
            <i class="fas fa-map-marker-alt"></i>
            <span><strong>${evento.lugar}</strong></span>
          </div>
          <div class="event-detail">
            <i class="far fa-calendar-alt"></i>
            <span>${evento.fecha}</span>
            <i class="far fa-clock" style="margin-left: 0.3rem;"></i>
            <span>${evento.hora}</span>
          </div>
          ${
            evento.descripcion
              ? `
            <div class="event-description">
              <i class="fas fa-info-circle"></i> ${evento.descripcion}
            </div>
          `
              : ""
          }
          ${
            evento.lineup
              ? `
            <div class="lineup-info">
              <i class="fas fa-users"></i> ${evento.lineup}
            </div>
          `
              : ""
          }
          ${
            evento.infoExtra
              ? `
            <div class="extra-info">
              <i class="fas fa-ticket-alt"></i> ${evento.infoExtra}
            </div>
          `
              : ""
          }
          <div class="event-price">
            <span>🎟️ Desde</span>
            <span class="${precioClass}">${evento.precio}</span>
          </div>
          <button class="btn-ticket" data-codigo="${
            evento.codigo
          }" data-nombre="${evento.titulo}" 
                  data-precio="${evento.precio}" data-lugar="${evento.lugar}">
            <i class="fas fa-ticket-alt"></i> ${
              esGratis ? "Reservar entrada gratuita" : "Comprar entradas"
            }
          </button>
        </div>
      </div>
    `;
  });

  gridContainer.innerHTML = html;
  inicializarBotones();
}

// Función para obtener ícono según categoría
function getCategoriaIcono(categoria) {
  const iconos = {
    concierto: "🎵",
    festival: "🎪",
    teatro: "🎭",
    comedia: "😂",
    danza: "🩰",
    conferencia: "💡",
    gratis: "✨",
  };
  return iconos[categoria] || "🎫";
}

// Inicializar filtros
function inicializarFiltros() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((btn) => {
    btn.removeEventListener("click", handleFilterClick);
    btn.addEventListener("click", handleFilterClick);
  });
}

// Manejador de filtros
function handleFilterClick(event) {
  const filter = event.currentTarget.getAttribute("data-filter");

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.currentTarget.classList.add("active");

  let eventosFiltrados;

  if (filter === "all") {
    eventosFiltrados = [...window.eventosData];
  } else if (filter === "gratis") {
    eventosFiltrados = window.eventosData.filter(
      (e) => e.precio === "Gratis" || e.precio.includes("Gratis")
    );
  } else {
    eventosFiltrados = window.eventosData.filter((e) => e.categoria === filter);
  }

  const grid = document.getElementById("eventsGrid");
  grid.style.opacity = "0.5";

  setTimeout(() => {
    renderizarEventos(eventosFiltrados);
    grid.style.opacity = "1";
  }, 200);
}

// Inicializar botones de compra
function inicializarBotones() {
  const botones = document.querySelectorAll(".btn-ticket");

  botones.forEach((boton) => {
    boton.removeEventListener("click", handleTicketClick);
    boton.addEventListener("click", handleTicketClick);
  });
}

// Manejador de clic en botones
function handleTicketClick(event) {
  event.stopPropagation();
  const boton = event.currentTarget;
  const eventCodigo = boton.getAttribute("data-codigo");
  const eventName = boton.getAttribute("data-nombre");
  const eventPrice = boton.getAttribute("data-precio");
  const eventLugar = boton.getAttribute("data-lugar");

  boton.style.transform = "scale(0.96)";
  setTimeout(() => {
    boton.style.transform = "";
  }, 150);

  const esGratis = eventPrice === "Gratis" || eventPrice.includes("Gratis");

  let mensaje = "";
  let tituloModal = "";

  if (esGratis) {
    tituloModal = "🎟️ ¡Reserva confirmada!";
    mensaje = `Has reservado tu lugar para "${eventName}" (${eventCodigo}) en ${eventLugar}. El evento es gratuito. ¡Te esperamos! 🎉`;
  } else {
    tituloModal = "✨ ¡Entradas agregadas!";
    mensaje = `Seleccionaste "${eventName}" (${eventCodigo}) por ${eventPrice}. Pronto recibirás un correo con las instrucciones de pago.`;
  }

  // Guardar en localStorage
  const carrito = JSON.parse(localStorage.getItem("carritoEventos") || "[]");
  if (!carrito.some((item) => item.codigo === eventCodigo)) {
    carrito.push({
      codigo: eventCodigo,
      nombre: eventName,
      precio: eventPrice,
      lugar: eventLugar,
      fechaReserva: new Date().toISOString(),
    });
    localStorage.setItem("carritoEventos", JSON.stringify(carrito));
    mostrarToast(`✅ ${eventName.substring(0, 35)} agregado`);
  } else {
    mostrarToast(`⚠️ Ya tienes este evento en tu carrito`);
  }

  mostrarModal(tituloModal, mensaje);
}

// Mostrar modal
function mostrarModal(titulo, mensaje) {
  const modal = document.getElementById("bookingModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalMessage = document.getElementById("modalMessage");

  if (modal && modalTitle && modalMessage) {
    modalTitle.textContent = titulo;
    modalMessage.textContent = mensaje;
    modal.style.display = "block";

    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) {
      closeBtn.onclick = () => {
        modal.style.display = "none";
      };
    }

    window.onclick = (event) => {
      if (event.target === modal) {
        modal.style.display = "none";
      }
    };
  }
}

// Mostrar toast notification
function mostrarToast(mensaje) {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toastMessage");

  if (toast && toastMessage) {
    toastMessage.textContent = mensaje;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }
}

// Función global para cerrar modal
function closeModal() {
  const modal = document.getElementById("bookingModal");
  if (modal) {
    modal.style.display = "none";
  }
}

// Función para verificar que todas las imágenes existan
function verificarImagenes() {
  const eventos = window.eventosData;
  console.group("📸 Verificación de imágenes en carpeta assets/");
  eventos.forEach((evento) => {
    console.log(
      `${evento.codigo}: ${evento.imagen} ${
        evento.imagenFallback ? "(fallback disponible)" : ""
      }`
    );
  });
  console.groupEnd();
}

// Exportar funciones útiles
window.getEventoByCodigo = (codigo) =>
  window.eventosData.find((e) => e.codigo === codigo);
window.verificarImagenes = verificarImagenes;
window.mostrarToast = mostrarToast;

console.log("🎉 Cartelera Cultural cargada");
console.log("📁 Las imágenes deben estar en la carpeta: /assets/");
verificarImagenes();
