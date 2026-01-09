const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
const galleryImages = document.querySelectorAll(".gallery img");
const closeBtn = document.querySelector(".close-lightbox");

galleryImages.forEach(img => {
    img.addEventListener("click", () => {
        lightbox.classList.add("show");
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

lightbox.addEventListener("click", (e) => {
    if(e.target === lightbox){
        lightbox.classList.remove("show");
    }
});