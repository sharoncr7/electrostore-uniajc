// 1. Base de datos de componentes electrónicos (Arreglo de objetos)
const productos = [
  {
    id: 1,
    nombre: "Pack Resistencias 220Ω (x20)",
    categoria: "pasivos",
    precio: 2500,
    icono: "〰️",
    descripcion: "Resistencias de carbón 1/4W tolerancia 5%, ideales para proteger LEDs."
  },
  {
    id: 2,
    nombre: "TRIAC BT136-600E",
    categoria: "semiconductores",
    precio: 3800,
    icono: "🔌",
    descripcion: "Tiristor bidireccional 600V 4A encapsulado TO-220 para control de potencia AC."
  },
  {
    id: 3,
    nombre: "Arduino UNO R3 + Cable USB",
    categoria: "placas",
    precio: 42000,
    icono: "🎛️",
    descripcion: "Placa microcontroladora ATmega328P compatible para proyectos de automatización."
  },
  {
    id: 4,
    nombre: "Protoboard 830 Puntos",
    categoria: "herramientas",
    precio: 14500,
    icono: "📏",
    descripcion: "Tabla de pruebas sin soldadura con buses de alimentación desmontables."
  },
  {
    id: 5,
    nombre: "Condensador Electrolítico 1000µF 25V",
    categoria: "pasivos",
    precio: 1800,
    icono: "🔋",
    descripcion: "Capacitor radial de filtrado para fuentes de alimentación DC."
  },
  {
    id: 6,
    nombre: "Optoacoplador MOC3021",
    categoria: "semiconductores",
    precio: 3200,
    icono: "💡",
    descripcion: "Driver aislado ópticamente para disparo de TRIACs en cargas de 110V/220V."
  },
  {
    id: 7,
    nombre: "Sensor Ultrasónico HC-SR04",
    categoria: "placas",
    precio: 8500,
    icono: "📡",
    descripcion: "Módulo medidor de distancia de 2cm a 400cm con precisión de 3mm."
  },
  {
    id: 8,
    nombre: "Kit Cables Jumper Macho-Macho (x40)",
    categoria: "herramientas",
    precio: 9000,
    icono: "🧶",
    descripcion: "Cables Dupont de 20cm para conexiones rápidas en protoboard."
  }
];

// 2. Estado de la aplicación (recuperando carrito de localStorage si existe)
let carrito = JSON.parse(localStorage.getItem("carritoElectroStore")) || [];
let descuentoPorcentaje = 0;

// 3. Referencias al DOM
const contenedorProductos = document.getElementById("catalogo-productos");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll(".btn-filtro");
const panelCarrito = document.getElementById("panel-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const contadorCarrito = document.getElementById("contador-carrito");

// Formateador de moneda colombiana ($ COP)
const formatearPesos = (valor) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0
  }).format(valor);
};

// 4. Renderizar catálogo en pantalla
function renderizarProductos(lista) {
  contenedorProductos.innerHTML = "";

  if (lista.length === 0) {
    contenedorProductos.innerHTML = `<p>No se encontraron componentes con ese criterio.</p>`;
    return;
  }

  lista.forEach((prod) => {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta-producto");
    tarjeta.innerHTML = `
      <div>
        <div class="producto-icono">${prod.icono}</div>
        <span class="producto-categoria">${prod.categoria}</span>
        <h3>${prod.nombre}</h3>
        <p class="producto-desc">${prod.descripcion}</p>
      </div>
      <div class="producto-footer">
        <span class="precio">${formatearPesos(prod.precio)}</span>
        <button class="btn-agregar" onclick="agregarAlCarrito(${prod.id})">+ Agregar</button>
      </div>
    `;
    contenedorProductos.appendChild(tarjeta);
  });
}

// 5. Lógica del Carrito
function agregarAlCarrito(idProducto) {
  const itemExistente = carrito.find((item) => item.id === idProducto);

  if (itemExistente) {
    itemExistente.cantidad++;
  } else {
    const producto = productos.find((p) => p.id === idProducto);
    carrito.push({ ...producto, cantidad: 1 });
  }

  actualizarCarrito();
}

function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((p) => p.id === idProducto);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter((p) => p.id !== idProducto);
  }
  actualizarCarrito();
}

function actualizarCarrito() {
  // Guardar en localStorage
  localStorage.setItem("carritoElectroStore", JSON.stringify(carrito));

  // Actualizar contador superior
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  contadorCarrito.textContent = totalItems;

  // Renderizar items dentro del panel
  listaCarrito.innerHTML = "";
  if (carrito.length === 0) {
    listaCarrito.innerHTML = `<p style="color: var(--text-muted)">Tu carrito está vacío.</p>`;
  } else {
    carrito.forEach((item) => {
      const div = document.createElement("div");
      div.classList.add("item-carrito");
      div.innerHTML = `
        <div>
          <strong>${item.nombre}</strong>
          <p style="font-size:0.85rem; color: var(--primary)">${formatearPesos(item.precio * item.cantidad)}</p>
        </div>
        <div class="item-controles">
          <button onclick="cambiarCantidad(${item.id}, -1)">-</button>
          <span>${item.cantidad}</span>
          <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
        </div>
      `;
      listaCarrito.appendChild(div);
    });
  }

  // Calcular totales
  const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const descuento = subtotal * descuentoPorcentaje;
  const total = subtotal - descuento;

  document.getElementById("subtotal-precio").textContent = formatearPesos(subtotal);
  document.getElementById("descuento-precio").textContent = `-${formatearPesos(descuento)}`;
  document.getElementById("total-precio").textContent = formatearPesos(total);
}

// 6. Eventos de Búsqueda y Filtros
buscador.addEventListener("input", (e) => {
  const texto = e.target.value.toLowerCase();
  const filtrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(texto) ||
      p.descripcion.toLowerCase().includes(texto)
  );
  renderizarProductos(filtrados);
});

botonesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("activo"));
    btn.classList.add("activo");

    const cat = btn.dataset.categoria;
    if (cat === "todos") {
      renderizarProductos(productos);
    } else {
      renderizarProductos(productos.filter((p) => p.categoria === cat));
    }
  });
});

// 7. Eventos del Panel del Carrito y Cupón
document.getElementById("btn-abrir-carrito").addEventListener("click", () => {
  panelCarrito.classList.remove("oculto");
});

document.getElementById("btn-cerrar-carrito").addEventListener("click", () => {
  panelCarrito.classList.add("oculto");
});

document.getElementById("btn-aplicar-cupon").addEventListener("click", () => {
  const codigo = document.getElementById("input-cupon").value.trim().toUpperCase();
  const msg = document.getElementById("mensaje-cupon");

  if (codigo === "UNIAJC10") {
    descuentoPorcentaje = 0.1;
    msg.textContent = "✅ Cupón UNIAJC10 aplicado (10% de descuento)";
    msg.style.color = "var(--primary)";
  } else {
    descuentoPorcentaje = 0;
    msg.textContent = "❌ Cupón inválido. Prueba con UNIAJC10";
    msg.style.color = "var(--danger)";
  }
  actualizarCarrito();
});

document.getElementById("btn-vaciar").addEventListener("click", () => {
  carrito = [];
  actualizarCarrito();
});

document.getElementById("btn-comprar").addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("Agrega al menos un componente electrónico antes de finalizar.");
    return;
  }
  alert("¡Pedido confirmado! Gracias por comprar en ElectroStore ⚡");
  carrito = [];
  descuentoPorcentaje = 0;
  actualizarCarrito();
  panelCarrito.classList.add("oculto");
});

// Inicialización
renderizarProductos(productos);
actualizarCarrito();
