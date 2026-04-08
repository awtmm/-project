// scripts.js

let currentIndex = 0;
const items = document.querySelectorAll('.carousel-item');
const indicators = document.querySelectorAll('.indicator');
const totalItems = items.length;

function showImage(index) {
    items.forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });
    indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });
}

function nextImage() {
    currentIndex = (currentIndex + 1) % totalItems;
    showImage(currentIndex);
}

function prevImage() {
    currentIndex = (currentIndex - 1 + totalItems) % totalItems;
    showImage(currentIndex);
}

function setImage(index) {
    currentIndex = index;
    showImage(currentIndex);
}

setInterval(nextImage, 3000);
showImage(currentIndex);
