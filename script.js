let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  updateCart();
  showToast(); // ← Notificación
}

function updateCart() {
  const cartList = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("cart-total");

  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      ${item.name} - $${item.price}
      <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">X</button>
    `;
    cartList.appendChild(li);
  });

  totalDisplay.innerText = total;
}

function removeFromCart(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío ");
    return;
  }
  alert("Compra realizada con éxito  ¡Gracias por elegir JC BALL!");
  cart = [];
  total = 0;
  updateCart();
}

function showToast() {
  const toast = new bootstrap.Toast(document.getElementById("toastCarrito"));
  toast.show();
}

