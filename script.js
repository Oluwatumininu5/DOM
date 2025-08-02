const products = [
  { id: 1, name: "Smart Watch", price: 80, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Bluetooth Speaker", price: 50, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Wireless Earbuds", price: 60, image: "https://via.placeholder.com/150" },
  { id: 4, name: "Phone Stand", price: 20, image: "https://via.placeholder.com/150" },
];

const cart = [];
const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");

function renderProducts() {
  if (!productList) return;
  productList.innerHTML = "";
  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

renderProducts();
