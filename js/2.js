// carousel.js

let currentIndex1 = 0;
const slides = document.querySelectorAll('.carousel-item-2');
const totalSlides = (slides.length)/2;

function showSlides(index) {
    const offset = -index * 33.33;
    document.querySelector('.carousel-inner').style.transform = `translateX(${offset}%)`;
}

function nextSlide() {
    currentIndex1 = (currentIndex1 + 1) % totalSlides;
    showSlides(currentIndex1);
}

function prevSlide() {
    currentIndex1 = (currentIndex1 - 1 + totalSlides) % totalSlides;
    showSlides(currentIndex1);
}
setInterval(nextSlide, 3000); 

showSlides(currentIndex1);
