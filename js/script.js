// inicialiar para los iconos de lucide //




         // testimonio activo del carrusel


document.addEventListener("DOMContentLoaded", () => {
  // inicializar íconos de Lucide
  if (window.lucide) {
    lucide.createIcons();
  }});


  // reproducir video
// Selecciona todas las tarjetas que contienen un video.
const videoCards = document.querySelectorAll('[data-video-card]');




// Detecta si el dispositivo dispone de ratón/trackpad y puede usar hover.
const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');




/**
Actualiza el texto, el icono y los atributos accesibles del botón.
@param {HTMLElement} card - Tarjeta que contiene el video.
@param {boolean} isPlaying - Indica si el video se está reproduciendo.
 */
function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector('[data-video-toggle]');
  const toggleText = card.querySelector('[data-toggle-text]');
  const toggleIcon = card.querySelector('[data-toggle-icon]');




  if (!toggleButton || !toggleText || !toggleIcon) return;




  toggleButton.setAttribute('aria-pressed', String(isPlaying));
  toggleButton.setAttribute(
    'aria-label',
    isPlaying ? 'Pausar video' : 'Reproducir video'
  );




  toggleText.textContent = isPlaying ? 'Pausar video' : 'Reproducir video';
  toggleIcon.textContent = isPlaying ? 'Ⅱ' : '▶';
}




/**
Reproduce el video de una tarjeta.
play() devuelve una promesa; se captura el error por si el navegador
bloquea la reproducción automática.
@param {HTMLElement} card - Tarjeta del video.
 */
async function playCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;




  try {
    // El video está silenciado para permitir la reproducción automática.
    video.muted = true;
    await video.play();
    card.classList.add('is-playing');
    updateVideoButton(card, true);
  } catch (error) {
    // Si el navegador no permite reproducirlo, se conserva el estado visual.
    console.warn('No se pudo iniciar el video:', error);
    updateVideoButton(card, false);
  }
}




/**
Pausa el video y lo devuelve al primer fotograma.
@param {HTMLElement} card - Tarjeta del video.
 */
function pauseCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;




  video.pause();




  // Volver al inicio permite que el video arranque desde el principio
  // cada vez que el usuario vuelva a pasar el cursor por encima.
  try {
    video.currentTime = 0;
  } catch (error) {
    // Algunos navegadores pueden no permitir cambiar currentTime antes
    // de que los metadatos del video estén disponibles.
  }




  card.classList.remove('is-playing');
  updateVideoButton(card, false);
}




// Configuración individual de cada tarjeta de video.
videoCards.forEach((card) => {
  const video = card.querySelector('[data-hover-video]');
  const toggleButton = card.querySelector('[data-video-toggle]');




  if (!video) return;




  // Estado inicial del botón.
  updateVideoButton(card, false);




  // En computadoras: comenzar al entrar con el cursor.
  card.addEventListener('pointerenter', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      playCardVideo(card);
    }
  });




  // En computadoras: pausar al salir de la tarjeta.
  card.addEventListener('pointerleave', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      pauseCardVideo(card);
    }
  });




  // En celular/tablet: el botón permite iniciar y pausar el video con un toque.
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove('is-playing');
        updateVideoButton(card, false);
      }
    });
  }




  // Si el video termina por alguna razón, sincroniza el control.
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove('is-playing');
      updateVideoButton(card, false);
    }
  });
}); 

//Catalogo de sueteres Arte Urbano//

const catalogoarteurbano = [

  //Seccion de gorras//
    {
      id: 1,
      nombre: "Gorra drawing",
      categoria: "Gorras",
      image:"img/gorra1.jpg",
      etiqueta: "Gorras",
      descripcion: "gorra perfecta para contrastar con un outfit negro o full blanco",
      precio: 450
    },
    {
      id: 2,
      nombre: "gorra Esmad",
      categoria: "Gorras",
      image:"img/gorra2.jpg",
      etiqueta: "Gorras",
      descripcion: "gorra con diseño único, perfecta para cualquier outfit.",
      precio: 450
    },
    {
      id: 3,
      nombre: "gorra gris",
      categoria: "Gorras",
      image:"img/gorra3.jpg",
      etiqueta: "Gorras",
      descripcion: "gorra gris, perfecta para cualquier outfit.",
      precio: 450
    },
    {
      id: 4,
      nombre: "gorra gastada",
      categoria: "Gorras",
      image:"img/gorra4.jpg",
      etiqueta: "Gorras",
      descripcion: "gorra gastada, perfecta para cualquier outfit.",
      precio: 450
    },
     {
      id: 5,
      nombre: "gorros 3x1",
      categoria: "Gorras",
      image:"img/gorra5.jpg",
      etiqueta: "Gorras",
      descripcion: "gorros perfectos para el frio y el estilo",
      precio: 550
    },
     {
      id: 6,
      nombre: "gorra muerta",
      categoria: "Gorras",
      image:"img/gorra6.jpg",
      etiqueta: "Gorras",
      descripcion: "gorra que duemestra que hasta en la muerte hay estilo",
      precio: 500
    },
    {
      id: 7,
      nombre: "sudadera agressive",
      categoria: "Playeras",
      image:"img/playera2.jpg",
      etiqueta: "Playeras",
      descripcion: "playera cálida y cómoda, ideal para días fríos.",
      precio: 600
    },
    {
      id: 8,
      nombre: "Playera Manga larga",
      categoria: "Playeras",
      image:"img/playera1.jpg",
      etiqueta: "Playeras",
      descripcion: "Playera cálida y cómoda, ideal para días fríos.",
      precio: 600
    },
    {
      id: 9,
      nombre: "Playera con drift",
      categoria: "Playeras",
      image: "img/playera3.jpg",
      etiqueta: "Playeras",
      descripcion: "Playera perfecta para armarte un outfit con drift",
      precio: 600
    },
    {
      id: 10,
      nombre: "Playera manga larga blanco y negro",
      categoria: "Playeras",
      image: "img/playera4.jpg",
      etiqueta: "Playeras",
      descripcion: "Playera cálida y cómoda, ideal para días fríos.",
      precio: 500
    },

    {
      id: 11,
      nombre: "Playera manga larga cafe",
      categoria: "Playeras",
      image: "img/playera5.jpg",
      etiqueta: "Playeras",
      descripcion: "Playera cálida y cómoda, ideal para días fríos.",
      precio: 600
    },

      {
      id: 12,
      nombre: "Playera manga larga gris",
      categoria: "Playeras",
      image: "img/playera6.jpg",
      etiqueta: "Playeras",
      descripcion: "Playera cálida y cómoda, ideal para días fríos.",
      precio: 600
    },

      {
      id: 13,
      nombre: "Jersey",
      categoria: "Playeras",
      image: "img/playera7.jpg",
      etiqueta: "Playeras",
      descripcion: "Jersey perfecto para ver cualquier ártido mientras das estilo.",
      precio: 500
    },

      {
      id: 14,
      nombre: "Polo Oversize",
      categoria: "Playeras",
      image: "img/playera8.jpg",
      etiqueta: "Playeras",
      descripcion: "Polo oversize perfecto para cualquier outfit.",
      precio: 650
    },

      {
      id: 15,
      nombre: "Playera blanca",
      categoria: "Playeras",
      image: "img/playera9.jpg",
      etiqueta: "Playeras",
      descripcion: "Playera blanca perfecta para cualquier outfit.",
      precio: 450
    },

      {
      id: 16,
      nombre: "Pantalon de mezclilla gris",
      categoria: "Pantalones",
      image: "img/pantalon1.jpg",
      etiqueta: "Pantalones",
      descripcion: "Pantalon de mezclilla gris perfecto para cualquier outfit.",
      precio: 700
    },

      {
      id: 17,
      nombre: "Pantalon de mezclilla baggy",
      categoria: "Pantalones",
      image: "img/pantalon2.jpg",
      etiqueta: "Pantalones",
      descripcion: "Pantalon de mezclilla baggy perfecto para cualquier outfit.",
      precio: 750
    },

      {
      id: 18,
      nombre: "Pantalon (Pants) de mezclilla",
      categoria: "Pantalones",
      image: "img/pantalon3.jpg",
      etiqueta: "Pantalones",
      descripcion: "Pantalon (Pants) de mezclilla perfecto para cualquier outfit.",
      precio: 850
    },

      {
      id: 19,
      nombre: "Pantalon negro con cadena incluida",
      categoria: "Pantalones",
      image: "img/pantalon4.jpg",
      etiqueta: "Pantalones",
      descripcion: "Pantalon negro con cadena incluida perfecto para cualquier outfit.",
      precio: 1000
    },

      {
      id: 20,
      nombre: "Pantalon de mezclilla con fuego gris",
      categoria: "Pantalones",
      image: "img/pantalon5.jpg",
      etiqueta: "Pantalones",
      descripcion: "Pantalon de mezclilla con fuego gris perfecto para cualquier outfit.",
      precio: 850
    },

       {
      id: 21,
      nombre: "Pantalon de mgym",
      categoria: "Pantalones",
      image: "img/pantalon6.jpg",
      etiqueta: "Pantalones",
      descripcion: "el pants perfecto para ir al gym y seguir tirando estilo",
      precio: 850
    },



  ];



//Filtro para seleccionar seleccionar los productos//

const gridProductos = document.getElementById("arteurbano");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-arteurbano");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? catalogoarteurbano
      : catalogoarteurbano.filter((item) => item.categoria === categoria) .slice(0, 12);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/playera1.jpg";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras (compras)//
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = catalogoarteurbano.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/playera1.jpg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }
  

  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => ` 
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }
    alert(`¡Gracias por tu pedido en La Toña! Total a pagar: ${cartTotal.textContent}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual); 