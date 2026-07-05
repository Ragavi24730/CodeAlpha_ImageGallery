// ===========================
// IMAGE GALLERY
// ===========================

const galleryItems = document.querySelectorAll(".gallery-item");
const images = document.querySelectorAll(".gallery-item img");

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const imageTitle = document.querySelector(".image-title");
const counter = document.querySelector(".counter");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

// ===========================
// OPEN LIGHTBOX
// ===========================

images.forEach((image, index) => {

    image.addEventListener("click", () => {

        currentIndex = index;

        showImage();

        lightbox.classList.add("active");

    });

});

// ===========================
// SHOW IMAGE
// ===========================

function showImage() {

    lightboxImage.src = images[currentIndex].src;

    imageTitle.textContent =
        images[currentIndex]
        .parentElement
        .querySelector("h3")
        .textContent;

    counter.textContent =
        `${currentIndex + 1} / ${images.length}`;

}

// ===========================
// NEXT IMAGE
// ===========================

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {

        currentIndex = 0;

    }

    showImage();

});

// ===========================
// PREVIOUS IMAGE
// ===========================

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = images.length - 1;

    }

    showImage();

});

// ===========================
// CLOSE LIGHTBOX
// ===========================

closeBtn.addEventListener("click", () => {

    lightbox.classList.remove("active");

});

// Close when clicking outside image

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.classList.remove("active");

    }

});

// ===========================
// KEYBOARD SUPPORT
// ===========================

document.addEventListener("keydown", (e) => {

    if (!lightbox.classList.contains("active")) return;

    if (e.key === "ArrowRight") {

        nextBtn.click();

    }

    if (e.key === "ArrowLeft") {

        prevBtn.click();

    }

    if (e.key === "Escape") {

        lightbox.classList.remove("active");

    }

});

// ===========================
// FILTER IMAGES
// ===========================

function filterImages(category) {

    galleryItems.forEach(item => {

        if (category === "all") {

            item.classList.remove("hide");

        }

        else if (item.classList.contains(category)) {

            item.classList.remove("hide");

        }

        else {

            item.classList.add("hide");

        }

    });

}

// ===========================
// ACTIVE BUTTON
// ===========================

const buttons = document.querySelectorAll(".filter-buttons button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        buttons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

    });

});

// ===========================
// SCROLL TO TOP
// ===========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});