// Emoji Rain Effect
const emojiRain = document.getElementById('emojiRain');
const emojis = ['🌈', '✨', '📘', '🎵', '🔒', '🛡️', '💻', '🌟', '💚', '🔵', '⚡', '🎯', '🌊', '🎮', '🕹️'];

function createEmojiDrop() {
    const emoji = document.createElement('div');
    emoji.className = 'emoji-drop';
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    
    // Random horizontal position
    emoji.style.left = Math.random() * 100 + '%';
    
    // Random animation duration (3-8 seconds)
    const duration = Math.random() * 5 + 3;
    emoji.style.animationDuration = duration + 's';
    
    // Random animation delay
    emoji.style.animationDelay = Math.random() * 2 + 's';
    
    // Random size variation
    const size = Math.random() * 10 + 15;
    emoji.style.fontSize = size + 'px';
    
    emojiRain.appendChild(emoji);
    
    // Remove emoji after animation completes (longer delay for full fall)
    setTimeout(() => {
        emoji.remove();
    }, (duration + 3) * 1000);
}

// Create new emoji drops periodically
function startEmojiRain() {
    createEmojiDrop();
    setTimeout(startEmojiRain, Math.random() * 800 + 200);
}

// Start the rain effect
startEmojiRain();
const cursor = document.createElement('div');
cursor.className = 'sway-cursor';
document.body.appendChild(cursor);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let prevX = 0;
let prevY = 0;
let currentTilt = 0;

// Track mouse movement
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Animation loop for cursor tilt based on velocity
function animateCursor() {
    // Calculate velocity
    const velocityX = mouseX - prevX;
    const velocityY = mouseY - prevY;
    const velocity = Math.sqrt(velocityX * velocityX + velocityY * velocityY);
    
    // Calculate tilt angle based on velocity
    const maxTilt = 30;
    const tiltAmount = Math.min(velocity * 2, maxTilt);
    
    let tiltAngle = 0;
    if (Math.abs(velocityX) > 0.5 || Math.abs(velocityY) > 0.5) {
        tiltAngle = Math.atan2(-velocityX, velocityY) * (180 / Math.PI);
        tiltAngle *= (tiltAmount / maxTilt);
    }
    
    // Smooth tilt
    currentTilt += (tiltAngle - currentTilt) * 0.3;
    
    // Scale based on velocity
    const scale = 1 + Math.min(velocity * 0.02, 0.2);
    
    // Update position (always follow mouse exactly)
    cursorX = mouseX;
    cursorY = mouseY;
    
    // Apply transformations
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    cursor.style.transform = `rotate(${currentTilt}deg) scale(${scale})`;
    
    // Store previous position
    prevX = mouseX;
    prevY = mouseY;
    
    requestAnimationFrame(animateCursor);
}

// Start animation
animateCursor();

// Hide default cursor everywhere
document.body.style.cursor = 'none';

// Ensure custom cursor is always visible
cursor.style.display = 'flex';

// Remove all interactive element cursor overrides
const allElements = document.querySelectorAll('*');
allElements.forEach(element => {
        element.style.cursor = 'none';
});
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let isMusicPlaying = true;

// Set initial volume
bgMusic.volume = 1.0;

// Try to autoplay music (modern browsers may block autoplay)
function attemptAutoplay() {
    bgMusic.play().catch(error => {
        console.log('Autoplay blocked - user interaction required');
        isMusicPlaying = false;
        updateMusicButton();
    });
}

// Start music on page load
window.addEventListener('load', () => {
    setTimeout(attemptAutoplay, 1000);
});

// Music toggle functionality
musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
        bgMusic.pause();
        isMusicPlaying = false;
    } else {
        bgMusic.play().catch(error => {
            console.log('Play failed - user interaction may be required');
        });
        isMusicPlaying = true;
    }
    updateMusicButton();
});

// Update music button appearance
function updateMusicButton() {
    if (isMusicPlaying) {
        musicToggle.textContent = '🎵 Music: ON';
        musicToggle.classList.remove('off');
    } else {
        musicToggle.textContent = '🎵 Music: OFF';
        musicToggle.classList.add('off');
    }
}

// Handle music ending (though it should loop)
bgMusic.addEventListener('ended', () => {
    bgMusic.currentTime = 0;
    bgMusic.play().catch(error => {
        console.log('Loop failed');
    });
});

// Add visual feedback when music plays/pauses
bgMusic.addEventListener('play', () => {
    musicToggle.style.animation = 'facebookPulse 1s infinite';
});

bgMusic.addEventListener('pause', () => {
    musicToggle.style.animation = 'none';
});
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.about-content, .what-we-do-item, .issue-card, .cta-content, .contact-content');
    
    elementsToAnimate.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect to hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Donate button interaction
const donateBtn = document.querySelector('.cta-btn');
if (donateBtn) {
    donateBtn.addEventListener('click', () => {
        // Create a simple modal or alert for donation
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
            padding: 2rem;
            border-radius: 20px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
            z-index: 10000;
            text-align: center;
            max-width: 400px;
        `;
        
        modal.innerHTML = `
            <h3 style="color: white; margin-bottom: 1rem;">Thank you for your support!</h3>
            <p style="color: #b8c6db; margin-bottom: 1.5rem;">Your donation helps us continue our mission to promote digital safety among students.</p>
            <p style="color: #667eea; margin-bottom: 1.5rem;">Please contact us at protect@prTECT.org to make a donation.</p>
            <button id="closeModal" style="
                padding: 10px 25px;
                background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                border-radius: 20px;
                cursor: pointer;
                font-weight: 600;
            ">Close</button>
        `;
        
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 9999;
        `;
        
        document.body.appendChild(overlay);
        document.body.appendChild(modal);
        
        document.getElementById('closeModal').addEventListener('click', () => {
            document.body.removeChild(modal);
            document.body.removeChild(overlay);
        });
        
        overlay.addEventListener('click', () => {
            document.body.removeChild(modal);
            document.body.removeChild(overlay);
        });
    });
}

// Add hover effect to cards
const cards = document.querySelectorAll('.issue-card, .what-we-do-item');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Sponsors Slideshow
let currentSlideIndex = 1;
const slides = document.getElementsByClassName('slide');
const indicators = document.getElementsByClassName('indicator');

// Show first slide initially
showSlide(currentSlideIndex);

// Manual slide change
function changeSlide(direction) {
    currentSlideIndex += direction;
    if (currentSlideIndex > slides.length) {
        currentSlideIndex = 1;
    }
    if (currentSlideIndex < 1) {
        currentSlideIndex = slides.length;
    }
    showSlide(currentSlideIndex);
}

// Go to specific slide
function currentSlide(n) {
    currentSlideIndex = n;
    showSlide(currentSlideIndex);
}

// Show slide function
function showSlide(n) {
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    
    // Remove active from all indicators
    for (let i = 0; i < indicators.length; i++) {
        indicators[i].classList.remove('active');
    }
    
    // Show current slide and indicator
    if (slides[n - 1]) {
        slides[n - 1].classList.add('active');
    }
    if (indicators[n - 1]) {
        indicators[n - 1].classList.add('active');
    }
}

// Typing effect for hero title (optional enhancement)
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;
    
    function typeWriter() {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 50);
        }
    }
    
    // Start typing effect after page loads
    setTimeout(typeWriter, 500);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Form validation (if contact form is added later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add active state to navigation based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add CSS for active navigation link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #667eea !important;
    }
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);
