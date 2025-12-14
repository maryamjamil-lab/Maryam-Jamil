// ===== Navbar Scroll Effect =====
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".nav-bar");
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "#f76eae";
    navbar.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
    navbar.style.transition = "0.5s";
  } else {
    navbar.style.backgroundColor = "#f76eae";
    navbar.style.boxShadow = "none";
  }
});

// ===== Floating Hero Image Animation =====
const heroImage = document.querySelector(".image img");
if (heroImage) {
  let direction = 1;
  setInterval(() => {
    heroImage.style.transform = `translateY(${direction * 10}px) rotate(-5deg)`;
    heroImage.style.transition = "transform 1.5s ease";
    direction *= -1;
  }, 1500);
}

// ===== Fade-In on Scroll =====
const fadeElements = document.querySelectorAll(".about-section, .flavor, .order, .contact-us, .footer");
function fadeInOnScroll() {
  fadeElements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;
    if (position < screenPos) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      el.style.transition = "all 1s ease-out";
    }
  });
}
window.addEventListener("scroll", fadeInOnScroll);

// ====== CREATE POPUP MODAL ======
const popup = document.createElement("div");
popup.innerHTML = `
  <div class="popup-box">
    <h2>🍦 Order Confirmed!</h2>
    <p>Thank you for ordering with <strong>ConeZone</strong>!  
    Your delicious ice cream is being prepared with love ❤️</p>
    <button id="close-popup">Close</button>
  </div>
`;
Object.assign(popup.style, {
  position: "fixed",
  top: "0",
  left: "0",
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.6)",
  display: "none",
  justifyContent: "center",
  alignItems: "center",
  zIndex: "1000",
});
document.body.appendChild(popup);

// ===== Style for popup box =====
const style = document.createElement("style");
style.innerHTML = `
.popup-box {
  background: white;
  color: #333;
  padding: 30px;
  border-radius: 20px;
  width: 320px;
  text-align: center;
  animation: popIn 0.5s ease forwards;
  box-shadow: 0 8px 25px rgba(0,0,0,0.3);
  font-family: 'DynaPuff', cursive;
}
.popup-box h2 {
  color: rgb(247, 110, 174);
  margin-bottom: 10px;
}
.popup-box p {
  font-size: 16px;
  margin-bottom: 20px;
}
.popup-box button {
  background: rgb(247, 110, 174);
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: 0.3s;
}
.popup-box button:hover {
  opacity: 0.8;
}
@keyframes popIn {
  from { transform: scale(0.5); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
`;
document.head.appendChild(style);

// ===== Order Form Submit (Show Popup) =====
const orderForm = document.querySelector(".order form");
if (orderForm) {
  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = orderForm.querySelector("input[placeholder='Full Name']").value;
    const flavor = orderForm.querySelector("select").value;

    // Show popup
    popup.style.display = "flex";
    popup.querySelector("h2").textContent = `🍦 Order Confirmed, ${name || "Dear Customer"}!`;
    popup.querySelector("p").innerHTML = `Your <strong>${flavor}</strong> ice cream is being prepared with love ❤️`;

    // Reset form
    orderForm.reset();
  });
}

// ===== Close Popup =====
popup.addEventListener("click", function (e) {
  if (e.target.id === "close-popup" || e.target === popup) {
    popup.style.display = "none";
  }
});

// ===== Contact Form Feedback =====
const contactButton = document.querySelector(".contact-form button");
if (contactButton) {
  contactButton.addEventListener("click", function () {
    const name = document.querySelector(".contact-form input[name='name']").value;
    const email = document.querySelector(".contact-form input[name='email']").value;

    if (name && email) {
      alert(`💌 Thank you ${name}! We’ll reply to ${email} soon.`);
    } else {
      alert("⚠️ Please fill your name and email first!");
    }
  });
}

// ===== Back to Top Button =====
const topButton = document.createElement("button");
topButton.textContent = "↑";
Object.assign(topButton.style, {
  position: "fixed",
  bottom: "25px",
  right: "25px",
  padding: "12px 15px",
  backgroundColor: "#f76eae",
  color: "#fff",
  border: "none",
  borderRadius: "50%",
  fontSize: "18px",
  cursor: "pointer",
  display: "none",
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  transition: "0.3s"
});
document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
  topButton.style.display = window.scrollY > 300 ? "block" : "none";
});

topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
