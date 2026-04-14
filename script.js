const products = [
  { id: 2, name: "Mouse", price: 100000 },
  { id: 3, name: "Keyboard", price: 250000 }
];

let cart = [];

function renderProducts(list) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>Rp ${p.price}</p>
        <button onclick="addToCart(${p.id})">Tambah</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cart-items");
  const total = document.getElementById("total");

  list.innerHTML = "";
  let sum = 0;

  cart.forEach(item => {
    list.innerHTML += `<li>${item.name} - Rp ${item.price}</li>`;
    sum += item.price;
  });

  total.innerText = sum;
}

// Search
const search = document.getElementById("search");
search.addEventListener("input", () => {
  const keyword = search.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
  renderProducts(filtered);
});

renderProducts(products);

