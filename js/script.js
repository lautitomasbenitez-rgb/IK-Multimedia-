document.addEventListener("DOMContentLoaded", () => {
  const cartButton = document.getElementById("cart-btn");
  const cartPanel = document.getElementById("cart-panel");
  const cartItems = document.getElementById("cart-items");
  const emptyCart = document.getElementById("empty-cart");
  const closeCart = document.getElementById("close-cart");
  const alertBox = document.getElementById("cart-alert");

  if (cartButton && cartPanel) {
    cartButton.addEventListener("click", () => {
      cartPanel.classList.toggle("open");
    });
  }

  if (closeCart && cartPanel) {
    closeCart.addEventListener("click", () => {
      cartPanel.classList.remove("open");
    });
  }

  function randomPrice() {
    return (Math.random() * (7000 - 1000) + 1000).toFixed(2);
  }

  function showAlert(text) {
    if (!alertBox) return;
    alertBox.textContent = text;
    alertBox.classList.add("show");
    setTimeout(() => {
      alertBox.classList.remove("show");
    }, 1800);
  }

  function updateEmptyMessage() {
    if (!cartItems || !emptyCart) return;
    const items = cartItems.querySelectorAll("li").length;
    emptyCart.style.display = items === 0 ? "block" : "none";
  }

  function attachRemoveHandlers() {
    if (!cartItems) return;
    cartItems.querySelectorAll(".remove-item").forEach(btn => {
      btn.onclick = e => {
        const li = e.target.closest("li");
        if (li) li.remove();
        updateEmptyMessage();
      };
    });
  }

  const buyButtons = document.querySelectorAll(".comprar");
  buyButtons.forEach(button => {
    button.addEventListener("click", () => {
      const name = button.dataset.name || "Producto";
      const img = button.dataset.img || "img/img1.jpg";
      const price = randomPrice();

      if (cartItems) {
        const li = document.createElement("li");
        li.innerHTML = `
          <img src="${img}" alt="${name}">
          <div class="item-info">
            <strong>${name}</strong><br>
            $${price}
          </div>
          <button class="remove-item">Eliminar</button>
        `;

        cartItems.appendChild(li);
        attachRemoveHandlers();
        updateEmptyMessage();
        showAlert("Producto añadido al carrito");
      }
    });
  });

  updateEmptyMessage();

  const registroForm = document.getElementById("registroForm");
  if (registroForm) {
    registroForm.addEventListener("submit", e => {
      e.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const password = document.getElementById("password").value.trim();
      const regError = document.getElementById("regError");

      if (!nombre || !correo || !password) {
        regError.textContent = "Todos los campos son obligatorios.";
        return;
      }

      const usuario = { nombre, correo, password };
      localStorage.setItem("usuarioRegistrado", JSON.stringify(usuario));

      showAlert("Registro exitoso");

      setTimeout(() => {
        window.location.href = "login.html";
      }, 800);
    });
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", e => {
      e.preventDefault();

      const correo = document.getElementById("correoLogin").value.trim();
      const pass = document.getElementById("passLogin").value.trim();
      const loginError = document.getElementById("loginError");

      const usuarioGuardado = JSON.parse(localStorage.getItem("usuarioRegistrado"));

      if (!usuarioGuardado) {
        loginError.textContent = "No hay usuarios registrados.";
        return;
      }

      if (correo === usuarioGuardado.correo && pass === usuarioGuardado.password) {
        localStorage.setItem("usuarioLogueado", JSON.stringify({
          nombre: usuarioGuardado.nombre,
          correo: usuarioGuardado.correo
        }));

        showAlert("Inicio de sesión correcto");

        setTimeout(() => {
          window.location.href = "index.html";
        }, 600);
      } else {
        loginError.textContent = "Usuario o contraseña incorrectos.";
      }
    });
  }

  function loadUser() {
    const user = JSON.parse(localStorage.getItem("usuarioLogueado"));
    const headerName = document.getElementById("userNameHeader");
    const loginBtn = document.getElementById("loginHeaderBtn");

    if (user && headerName) {
      headerName.textContent = "Hola, " + user.nombre;
      if (loginBtn) loginBtn.style.display = "none";
    }
  }

  loadUser();
});
