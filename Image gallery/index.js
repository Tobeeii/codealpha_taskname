let lightbox = document.querySelector(".lightbox");
let lightboxImg = document.querySelector(".lightbox-img");
const images = document.querySelectorAll(".gallery-item");
let currentIndex = 0
const span = document.querySelector(".close")
let prevImg = document.querySelector(".prev-img")
let nextImg = document.querySelector(".next-img")


function showImage(index) {
  lightbox.style.display = "flex";
  lightboxImg.src = images[index].src;
}

images.forEach((img, index) => {
img.addEventListener("click", () => {
    currentIndex = index;
    showImage(currentIndex);
    
  });
})



function closeLightbox() {
  lightbox.style.display = "none";
}

span.addEventListener("click", closeLightbox)

document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") {
      nextImage(); // Move to next image
    } else if (e.key === "ArrowLeft") {
      prevImage(); // Move to previous image
    } else if (e.key === "Escape") {
      closeLightbox(); // Optional: close on Esc
    }
  }
});


function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

nextImg.addEventListener("click", nextImage)

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

prevImg.addEventListener("click", prevImage)