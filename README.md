# ⚡ ElectroStore — Tienda Virtual de Componentes Electrónicos

Aplicación web interactiva desarrollada como **Proyecto Final del Curso de HTML, CSS y JavaScript** en la Institución Universitaria Antonio José Camacho (UNIAJC).

## 📋 Descripción del Proyecto
**ElectroStore** simula una tienda virtual especializada en la venta de componentes electrónicos (resistencias, TRIACs, optoacopladores, microcontroladores y herramientas de prototipado). Permite a los estudiantes y entusiastas de la electrónica buscar componentes rápidamente, filtrar por categorías y armar su lista de compra con cálculo automático de presupuestos en pesos colombianos (\$ COP).

## 🚀 Demo en Vivo
Puedes probar la aplicación funcionando aquí:  
👉 [Ver ElectroStore en GitHub Pages](https://[TU-USUARIO-GITHUB].github.io/electrostore-uniajc/)

## 🛠️ Tecnologías Utilizadas
* **HTML5:** Estructura semántica, barra de búsqueda, navegación por categorías y panel modal del carrito.
* **CSS3:** Diseño responsivo con **CSS Grid** y **Flexbox**, variables CSS (`:root`) y paleta oscura enfocada en tecnología.
* **JavaScript (ES6+):**
  * Manipulación dinámica del DOM para renderizar el catálogo y el carrito sin recargar la página.
  * Métodos funcionales de arreglos (`.filter()`, `.find()`, `.reduce()`, `.forEach()`).
  * Persistencia de datos en el navegador mediante **`localStorage`**.
  * Formateo de moneda local con `Intl.NumberFormat('es-CO')`.

## ✨ Funcionalidades Principales
1. **Catálogo Dinámico:** Renderizado automático de componentes electrónicos desde un arreglo de objetos.
2. **Búsqueda y Filtrado en Tiempo Real:** Búsqueda por nombre o descripción y filtrado por categorías (*Pasivos, Semiconductores, Placas y Sensores, Prototipado*).
3. **Carrito de Compras Interactivo:** Control de cantidades (`+` / `-`), eliminación de productos y vaciado rápido.
4. **Sistema de Cupones:** Aplicación de descuento del 10% utilizando el código promocional `UNIAJC10`.
5. **Persistencia Automática:** El estado del carrito se conserva al recargar o cerrar el navegador.

## 📂 Estructura del Proyecto
```text
electrostore-uniajc/
├── index.html      # Estructura principal de la aplicación
├── styles.css      # Estilos y diseño responsivo
├── app.js          # Lógica de negocio, carrito y eventos del DOM
└── README.md       # Documentación del proyecto
```

## 👨‍💻 Autores
* **[Sharon Bolivar, Alexander Solarte y Karen Muñoz]** — *Desarrollo Frontend* — [@sharoncr7, alexsolarte0928-netizen y KARENMUNOZ995](https://github.com[sharoncr7])
* **Docente:** Gabriel Pérez Moreno (`uniajc-gperezm`)
