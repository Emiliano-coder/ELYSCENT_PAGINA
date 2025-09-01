// === CARRITO ===
const cartIcon = document.getElementById("cart-icon");
const cartModal = document.getElementById("cart-modal");
const backdrop = document.getElementById("cart-backdrop");
const cartClose = document.getElementById("cart-close");
const itemsContainer = document.getElementById("cart-items");
const totalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Abrir y cerrar carrito
function openCart() {
  cartModal.classList.add("open");
  backdrop.classList.add("open");
  renderCart();
}
function closeCart() {
  cartModal.classList.remove("open");
  backdrop.classList.remove("open");
}
cartIcon.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
backdrop.addEventListener("click", closeCart);

// Agregar producto
function addItem(name, basePrice, presentation = "5ml") {
  const priceMultiplier = { "5ml": 0.3, "10ml": 0.6, Completo: 1 };
  const price = basePrice * priceMultiplier[presentation];

  const idx = cart.findIndex(
    (i) => i.name === name && i.presentation === presentation
  );
  if (idx > -1) {
    cart[idx].qty++;
  } else {
    cart.push({ name, presentation, price, qty: 1 });
  }
  saveCart();
  renderCart();
}

// Eliminar producto
function removeItem(idx) {
  cart.splice(idx, 1);
  saveCart();
  renderCart();
}

// Cambiar presentación o cantidad
function updateItem(idx, newPresentation) {
  const item = cart[idx];
  item.presentation = newPresentation;
  const multipliers = { "5ml": 0.3, "10ml": 0.6, Completo: 1 };
  item.price = item.price / item.qty; // base price
  item.price =
    (item.price / (item.price / (item.qty || 1))) *
    multipliers[newPresentation];
  saveCart();
  renderCart();
}

// Guardar carrito en localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Renderizar carrito
function renderCart() {
  itemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, idx) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="producto-info">
        <span>${item.name} (${item.presentation}) x${item.qty} - $${(
      item.price * item.qty
    ).toFixed(2)}</span>
        <button onclick="removeItem(${idx})">Eliminar</button>
      </div>
      <select onchange="changePresentation(${idx}, this.value)">
        <option value="5ml" ${
          item.presentation === "5ml" ? "selected" : ""
        }>5ml</option>
        <option value="10ml" ${
          item.presentation === "10ml" ? "selected" : ""
        }>10ml</option>
        <option value="Completo" ${
          item.presentation === "Completo" ? "selected" : ""
        }>Completo</option>
      </select>
    `;

    itemsContainer.appendChild(li);
    total += item.price * item.qty;
  });

  totalEl.textContent = `$${total.toFixed(2)}`;
}

// Manejar cambio de presentación desde select
function changePresentation(idx, newPresentation) {
  const basePrice = 100; // Puedes tomar precio real del producto
  const multipliers = { "5ml": 0.3, "10ml": 0.6, Completo: 1 };
  const item = cart[idx];
  item.price = basePrice * multipliers[newPresentation];
  item.presentation = newPresentation;
  saveCart();
  renderCart();
}

// Checkout (puedes integrarlo con tu backend o WhatsApp)
/*checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("El carrito está vacío");
    return;
  }
  // Ejemplo: abrir WhatsApp con productos
  let message = "Hola! Quiero comprar:\n";
  cart.forEach((i) => {
    message += `- ${i.name} (${i.presentation}) x${i.qty}: $${(
      i.price * i.qty
    ).toFixed(2)}\n`;
  });
  const url = `https://wa.me/2223979589?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});
*/
// === NAVBAR ===
// Scroll suave
document.documentElement.style.scrollBehavior = "smooth";

// Navbar transparente que se oscurece al hacer scroll
window.addEventListener("scroll", function () {
  const nav = document.querySelector(".navegacion");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

// === CARRUSEL ===
const track = document.querySelector(".carrusel-track");
const izquierda = document.querySelector(".flecha.izquierda");
const derecha = document.querySelector(".flecha.derecha");

let desplazamiento = 0;
const step = 240; // ancho de tarjeta + gap

/*derecha.addEventListener("click", () => {
  const maxScroll = track.scrollWidth - track.clientWidth;
  desplazamiento = Math.min(desplazamiento + step, maxScroll);
  track.style.transform = `translateX(-${desplazamiento}px)`;
});

izquierda.addEventListener("click", () => {
  desplazamiento = Math.max(desplazamiento - step, 0);
  track.style.transform = `translateX(-${desplazamiento}px)`;
});
*/
// Opcional: autoplay
setInterval(() => {
  const maxScroll = track.scrollWidth - track.clientWidth;
  if (desplazamiento >= maxScroll) desplazamiento = 0;
  else desplazamiento += step;
  track.style.transform = `translateX(-${desplazamiento}px)`;
}, 5000);

let carrito = JSON.parse(localStorage.getItem("cart")) || [];

function agregarAlCarrito(presentacion) {
  const nombre = document.getElementById("nombre-producto").textContent;
  let precio;
  if (presentacion === "5ml") precio = 149;
  else if (presentacion === "10ml") precio = 279;
  else precio = 2799;

  const idx = cart.findIndex(
    (item) => item.name === nombre && item.presentacion === presentacion
  );
  if (idx > -1) cart[idx].qty++;
  else
    cart.push({
      name: nombre,
      price: precio,
      qty: 1,
      presentacion: presentacion,
    });

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`Agregado ${presentacion} de ${nombre} al carrito`);
}
