

// menu bar
const menuBtn = document.querySelector(".menu")
const navList = document.querySelector(".nav-3")
menuBtn.addEventListener("click", () => {
  navList.classList.toggle("add")
})

// swiper carousel
const swiper = new Swiper('.swiper', {

  direction: 'vetical',
  loop: true,

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

});

//  to filter the product categories
const allFilterItem = document.querySelectorAll(".product-item");
const allFilterbtn = document.querySelectorAll(".products-btn");

window.addEventListener("DOMContentLoaded", () => {
  allFilterbtn[0].classList.add('active-btn');
});

allFilterbtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    showFilterContent(btn);
  });
});

function showFilterContent(btn) {
  const filterValue = btn.dataset.filter;
  resetActivebtn();
  btn.classList.add('active-btn');

  allFilterItem.forEach((item) => {
    if (filterValue === "all" || item.classList.contains(filterValue)) {
      item.style.display = "block";
    }else {
      item.style.display = "none";
    }
  });
};

function resetActivebtn() {
  allFilterbtn.forEach((btn) => {
    btn.classList.remove('active-btn');
  });
};

const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const cartIcon = document.getElementById("cartIcon");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function openCart() {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("active");
}

function closeCart() {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("active");
}

cartIcon.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Add to cart buttons
document.querySelectorAll(".add-cart-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const product = {
      name: btn.getAttribute("data-name"),
      price: parseFloat(btn.getAttribute("data-price")),
    };
    addToCart(product);
    openCart();
  });
});

function addToCart(product) {
  const existing = cart.find(item => item.name === product.name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({...product, quantity: 1});
  }
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  cartItemsContainer.innerHTML = "";
  let subtotal = 0;
  let itemCount = 0;

  cart.forEach((item, index) => {
    subtotal += item.price * item.quantity;
    itemCount += item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <p>${item.name}</p>
      <div class="qty-controls">
        <button onclick="changeQty(${index}, -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="changeQty(${index}, 1)">+</button>
      </div>
      <p>₦${(item.price * item.quantity).toFixed(2)}</p>
    `;
    cartItemsContainer.appendChild(div);
  });

  cartSubtotal.innerText = subtotal.toFixed(2);
  cartTotal.innerText = subtotal.toFixed(2);
  cartCount.innerText = itemCount;
  cartCount.classList.add("pop");
  setTimeout(() => cartCount.classList.remove("pop"), 200);
}

function changeQty(index, delta) {
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Initialize cart on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();
});
