const foods = [
  { name: "Veg Fried Rice", price: 80 },
  { name: "Chicken Biryani", price: 150 },
  { name: "Masala Dosa", price: 60 },
  { name: "Sandwich", price: 50 },
  { name: "Fresh Juice", price: 40 }
];
let quantity = [0, 0, 0, 0, 0];

function showMenu() {
  let html = "";
  for (let i = 0; i < foods.length; i++) {
    html += "<div class='card'><h3>" + foods[i].name + "</h3>" +
            "<p>₹" + foods[i].price + "</p>" +
            "<button onclick='addItem(" + i + ")'>Add</button></div>";
  }
  document.getElementById("menu").innerHTML = html;
}

function addItem(i) {
  quantity[i] = quantity[i] + 1;
  document.getElementById("message").textContent = "";
  showCart();
}

function removeItem(i) {
  quantity[i] = quantity[i] - 1;
  showCart();
}

function getTotal() {
  let total = 0;
  for (let i = 0; i < foods.length; i++) {
    total = total + foods[i].price * quantity[i];
  }
  return total;
}

function showCart() {
  let rows = "";
  for (let i = 0; i < foods.length; i++) {
    if (quantity[i] > 0) {
      rows += "<tr><td>" + foods[i].name + "</td>" +
              "<td>" + quantity[i] + "</td>" +
              "<td>₹" + foods[i].price * quantity[i] + "</td>" +
              "<td><button onclick='removeItem(" + i + ")'>Remove one</button></td></tr>";
    }
  }
  if (rows == "") {
    rows = "<tr><td colspan='4'>No items added yet.</td></tr>";
  }
  document.getElementById("cart").innerHTML = rows;
  document.getElementById("total").textContent = "Total: ₹" + getTotal();
}

function placeOrder() {
  let total = getTotal();
  if (total == 0) {
    alert("Please add some food first.");
    return;
  }
  let name = prompt("Enter your name:");
  if (name == null || name.trim() == "") {
    alert("Name is needed to place the order.");
    return;
  }
  if (confirm("Place the order for ₹" + total + "?")) {
    alert("Thank you " + name + "! Your order is placed.");
    quantity = [0, 0, 0, 0, 0];
    showCart();
    document.getElementById("message").textContent =
      "Order placed for " + name + ". Amount to pay: ₹" + total;
  }
}

showMenu();
showCart();

// Library 1: Typewriter.js, started by an IIFE
(function () {
  new Typewriter("#typing", { loop: true, delay: 60 })
    .typeString("Welcome to RGUKT Canteen!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Order Your Favourite Food!")
    .pauseFor(1500)
    .start();
})();

// Library 2: Particles.js
particlesJS("particles", {
  particles: {
    number: { value: 50 },
    color: { value: "#ffd700" },
    line_linked: { color: "#ffffff" },
    move: { speed: 2 }
  },
  interactivity: { events: {
    onhover: { enable: true, mode: "repulse" },
    onclick: { enable: true, mode: "push" }
  } }
});

AOS.init({ duration: 1500 });
// Library 3: Vanilla Tilt.js (after the cards are created)
VanillaTilt.init(document.querySelectorAll(".card"), {
  max: 30, scale: 1.1, speed: 400, glare: true, "max-glare": 0.5
});