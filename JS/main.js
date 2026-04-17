// ===============================
// 3.4 MANIPULACIÓN DE OBJETOS
// ===============================
const productos = [
  { id: 1, nombre: "Laptop", precio: 12000, imagen: "assets/katana.jpg" },
  { id: 2, nombre: "Mouse inalámbrico", precio: 350, imagen: "assets/mouse.jpg" },
  { id: 3, nombre: "Teclado mecánico", precio: 850, imagen: "assets/teclado.jpg" },
  { id: 4, nombre: "Audífonos", precio: 550, imagen: "assets/audifonos.jpg" },
  { id: 5, nombre: "Monitor 24''", precio: 3200, imagen: "assets/monitor.jpg" }
];

let carrito = [];

// ===============================
// 3.1 INTRODUCCIÓN AL LENGUAJE
// ===============================
// Mostrar productos dinámicamente
const contenedor = document.getElementById("productos");

productos.forEach(p => {
  contenedor.innerHTML += `
<div class="col-md-4 mb-4">
  <div class="card shadow-sm">
    <img src="${p.imagen}" class="card-img-top img-producto">
    <div class="card-body text-center">
      <h5>${p.nombre}</h5>
      <p>$${p.precio}</p>
      <button class="btn btn-primary" onclick="agregarAlCarrito(${p.id})">
        Agregar al carrito
      </button>
    </div>
  </div>
</div>
`;
});

// ===============================
// 3.3 ESTRUCTURAS DE CONTROL
// ===============================
function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);

  if (producto) {
    carrito.push(producto);
    actualizarCarrito();
  } else {
    alert("Producto no encontrado");
  }
}

function eliminarDelCarrito(index) {
  if (index >= 0 && index < carrito.length) {
    carrito.splice(index, 1);
    actualizarCarrito();
  }
}

function actualizarCarrito() {
  const lista = document.getElementById("carrito");
  lista.innerHTML = "";

  let total = 0;

  carrito.forEach((item, i) => {
    total += item.precio;

    lista.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        ${item.nombre} - $${item.precio}
        <button class="btn btn-danger btn-sm" onclick="eliminarDelCarrito(${i})">
          X
        </button>
      </li>
    `;
  });

  document.getElementById("total").innerText = total;
}

// ===============================
// 3.2 MANEJO DE FRAMEWORKS
// ===============================
function finalizarCompra() {
  if (carrito.length === 0) {
    alert("El carrito está vacío");
  } else {
    alert("¡Gracias por tu compra! Total: $" + document.getElementById("total").innerText);
    carrito = [];
    actualizarCarrito();
  }
}