// ========================================
// DOM Elements
// ========================================
const openingScreen = document.getElementById('openingScreen');
const openHeartBtn = document.getElementById('openHeartBtn');
const mainExperience = document.getElementById('mainExperience');
const flowersContainer = document.getElementById('flowersContainer');
const particlesContainer = document.getElementById('particles');
const slides = document.querySelectorAll('.slide');
const finalScreen = document.getElementById('finalScreen');
const closeBtn = document.getElementById('closeBtn');
const bgMusic = document.getElementById('bgMusic');

let currentSlide = 0;
let slideshowInterval;
let isExperienceStarted = false;

// ========================================
// Opening Screen - Button Click
// ========================================
openHeartBtn.addEventListener('click', () => {
    if (!isExperienceStarted) {
        startExperience();
    }
});

function startExperience() {
    isExperienceStarted = true;

    // Fade out opening screen
    openingScreen.classList.add('hidden');

    // Start background music
    bgMusic.volume = 0.5;
    bgMusic.play().catch(error => {
        console.log('Music playback requires user interaction:', error);
    });

    // Start flowers animation
    startFallingFlowers();

    // Start particles on opening screen
    createParticles();

    // Show main experience after fade
    setTimeout(() => {
        mainExperience.classList.add('active');
        
        // Start slideshow
        startSlideshow();
    }, 1500);
}

// ========================================
// Falling Flowers Animation
// ========================================
function startFallingFlowers() {
    const flowers = ['🌸', '🌸', '🌸', '🌸', '🌺', '🌷', '🌹', '🏵️'];
    
    function createFlower() {
        const flower = document.createElement('div');
        flower.classList.add('flower');
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        
        // Random position and animation
        flower.style.left = Math.random() * 100 + 'vw';
        flower.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
        flower.style.animationDuration = (Math.random() * 5 + 8) + 's';
        flower.style.animationDelay = Math.random() * 2 + 's';
        
        flowersContainer.appendChild(flower);

        // Remove flower after animation
        setTimeout(() => {
            flower.remove();
        }, 15000);
    }

    // Create flowers continuously
    setInterval(createFlower, 800);
    
    // Create initial batch
    for (let i = 0; i < 10; i++) {
        setTimeout(createFlower, i * 300);
    }
}

// ========================================
// Opening Screen Particles
// ========================================
function createParticles() {
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// ========================================
// Slideshow Logic
// ========================================
function startSlideshow() {
    showSlide(0);
    slideshowInterval = setInterval(nextSlide, 5000);
}

function showSlide(index) {
    // Hide all slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    // Show current slide
    slides[index].classList.add('active');
    
    // Reset typewriter animation
    const typewriterText = slides[index].querySelector('.typewriter-text');
    if (typewriterText) {
        typewriterText.style.animation = 'none';
        typewriterText.offsetHeight; // Trigger reflow
        typewriterText.style.animation = 'fadeInText 1s ease 0.5s forwards';
    }
}

function nextSlide() {
    currentSlide++;
    
    if (currentSlide >= slides.length) {
        // Show final screen
        showFinalScreen();
    } else {
        showSlide(currentSlide);
    }
}

function showFinalScreen() {
    // Stop slideshow
    clearInterval(slideshowInterval);
    
    // Hide slideshow
    document.getElementById('slideshow').style.display = 'none';
    
    // Show final screen with animation
    setTimeout(() => {
        finalScreen.classList.add('active');
        
        // Continue flowers
        startFallingFlowers();
    }, 1000);
}

// ========================================
// Close Button
// ========================================
closeBtn.addEventListener('click', () => {
    // Optional: Add a closing message or redirect
    if (confirm('Thank you for reading. Close this window?')) {
        window.close();
        
        // If window.close() doesn't work (most browsers), show a message
        setTimeout(() => {
            alert('Thank you for taking the time to read this. I hope you have a wonderful day. ❤️');
        }, 100);
    }
});

// ========================================
// Initialize
// ========================================
document.querySelectorAll('.opening-screen .fade-in').forEach((element, index) => {
    setTimeout(() => {
        element.classList.add('visible');
    }, 250 * (index + 1));
});

console.log('💕 Apology website ready');
console.log('🌸 Click "Open My Heart" to begin');
