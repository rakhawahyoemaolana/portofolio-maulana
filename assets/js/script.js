const photo = document.getElementById("profilePhoto");
const modal = document.getElementById("photoModal");
const modalImage = document.getElementById("modalImage");

// buka modal
photo.addEventListener("click", () => {
    modal.style.display = "flex";
    setTimeout(() => modal.classList.add("show"), 10);
});

// tutup modal
modal.addEventListener("click", () => {
    modal.classList.remove("show");
    setTimeout(() => modal.style.display = "none", 200);
});
