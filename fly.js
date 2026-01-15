// Toggle Menu for Hamburger Navigation
function toggleMenu() {
    const navLinks = document.getElementById("nav-links");
    const hamburger = document.querySelector(".hamburger-menu");
    const closeMenu = document.querySelector(".close-menu");

    navLinks.classList.toggle("active");
    hamburger.classList.toggle("hide");
    closeMenu.classList.toggle("show");
}

// Close Menu for Hamburger Navigation
function closeNavMenu() {
    const navLinks = document.getElementById("nav-links");
    const hamburger = document.querySelector(".hamburger-menu");
    const closeMenu = document.querySelector(".close-menu");

    navLinks.classList.remove("active");
    hamburger.classList.remove("hide");
    closeMenu.classList.remove("show");
}

// Video Slideshow - Auto play
let slideIndex = 0;

function showSlides() {
    let slides = document.querySelectorAll(".video-slide");

    // Hide all slides
    slides.forEach(slide => slide.style.display = "none");

    // Show the current slide
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    
    slides[slideIndex - 1].style.display = "block";

    // Change slide every 5 seconds
    setTimeout(showSlides, 5000);
}

// Initialize the slideshow
showSlides();

// Ticker Image Hover Pause
const tickerImages = document.querySelector('.ticker-images');

// Check if tickerImages exists before adding event listeners
if (tickerImages) {
    tickerImages.addEventListener('mouseover', () => {
        tickerImages.style.animationPlayState = 'paused';
    });

    tickerImages.addEventListener('mouseout', () => {
        tickerImages.style.animationPlayState = 'running';
    });
}
