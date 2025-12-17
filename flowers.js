const showNotification = (message) => {
  // Validasi input
  if (!message || typeof message !== "string") return;
  
  const notif = document.createElement("div");
  notif.className = "notification";
  notif.textContent = message; // textContent lebih aman dari innerHTML
  document.body.appendChild(notif);

  setTimeout(() => {
    notif.classList.add("show");
  }, 10);

  setTimeout(() => {
    notif.classList.remove("show");
    setTimeout(() => notif.remove(), 300);
  }, 2500);
};

document.addEventListener("DOMContentLoaded", () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);

  const maafBtn = document.getElementById("maafin-btn");
  const nggkBtn = document.getElementById("nggk-btn");
  const flowersContainer = document.querySelector(".flowers");

  // Validasi elemen ada sebelum menambah event listener
  if (!maafBtn || !nggkBtn || !flowersContainer) {
    console.error("Element tidak ditemukan!");
    return;
  }

  maafBtn.addEventListener("click", () => {
    flowersContainer.classList.remove("wilted");
    showNotification("Makasih yaa honeyy 💕");
  });

  nggkBtn.addEventListener("click", () => {
    flowersContainer.classList.add("wilted");
    showNotification("Bunga layu... 🥀");
  });
});