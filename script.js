// ===== Product Data =====
// Beginner tip: har product ek object hai, sab objects ek array me hain
const products = [
  {
    id: 1,
    title: "Wireless Bluetooth Headphones",
    price: 1499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
  },
  {
    id: 2,
    title: "Smart Watch - Fitness Tracker",
    price: 2299,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
  },
  {
    id: 3,
    title: "Men's Running Shoes",
    price: 1199,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
  },
  {
    id: 4,
    title: "Laptop Backpack",
    price: 899,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300",
  },
  {
    id: 5,
    title: "Mechanical Gaming Keyboard",
    price: 2599,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300",
  },
  {
    id: 6,
    title: "Coffee Mug - Ceramic",
    price: 299,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=300",
  },
];

// ===== Variables =====
const productContainer = document.getElementById("productContainer");
const cartCount = document.getElementById("cartCount");
let cartItems = 0;

// ===== Function: Products ko HTML me dikhana =====
function displayProducts() {
  products.forEach((product) => {
    // Har product ke liye ek card bana rahe hain
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <p class="product-title">${product.title}</p>
      <p class="product-price">₹${product.price}</p>
      <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
    `;

    productContainer.appendChild(card);
  });
}

// ===== Function: Cart me item add karna =====
function addToCart(event) {
  // Sirf "Add to Cart" button click hone par hi chalega
  if (event.target.classList.contains("add-to-cart")) {
    cartItems++;
    cartCount.textContent = cartItems;

    // Chota sa feedback message
    event.target.textContent = "Added ✓";
    setTimeout(() => {
      event.target.textContent = "Add to Cart";
    }, 800);
  }
}

// ===== Event Listeners =====
productContainer.addEventListener("click", addToCart);

// ===== App Start =====
displayProducts();
