let currentLanguage = 'en';

// Create floating hearts on page load
window.addEventListener('load', () => {
    createFloatingHearts();
});

function createFloatingHearts() {
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart-float';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        
        const startX = Math.random() * window.innerWidth;
        const translateX = (Math.random() - 0.5) * 200;
        const duration = Math.random() * 3 + 3;
        
        heart.style.left = startX + 'px';
        heart.style.top = window.innerHeight + 'px';
        heart.style.setProperty('--tx', translateX + 'px');
        heart.style.animation = `floatHeart ${duration}s ease-in forwards`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), duration * 1000);
    }, 800);
}

function handleYes() {
    document.querySelector('.proposal-card').style.display = 'none';
    document.getElementById('confirmationCard').style.display = 'none';
    document.getElementById('celebration').style.display = 'block';
    createDramaticCelebration();
}

function goToConfirmation() {
    document.querySelector('.proposal-card').style.display = 'none';
    document.getElementById('confirmationCard').style.display = 'block';
}

function moveButton() {
    const noBtn = document.getElementById('noBtn');
    
    // Generate random position with larger range for faster movement
    const randomX = Math.random() * 300 - 150; // Random X between -150 and 150
    const randomY = Math.random() * 300 - 150; // Random Y between -150 and 150
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

function checkDistance(event) {
    const noBtn = document.getElementById('noBtn');
    const rect = noBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distance = Math.sqrt(
        Math.pow(event.clientX - centerX, 2) + 
        Math.pow(event.clientY - centerY, 2)
    );
    
    // Move button if cursor gets within 150 pixels
    if (distance < 150) {
        moveButton();
    }
}

function moveButtonJK() {
    const jkBtn = document.getElementById('jkBtn');
    
    // Generate random position with larger range for faster movement
    const randomX = Math.random() * 300 - 150; // Random X between -150 and 150
    const randomY = Math.random() * 300 - 150; // Random Y between -150 and 150
    
    jkBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

function checkDistanceJK(event) {
    const jkBtn = document.getElementById('jkBtn');
    const rect = jkBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distance = Math.sqrt(
        Math.pow(event.clientX - centerX, 2) + 
        Math.pow(event.clientY - centerY, 2)
    );
    
    // Move button if cursor gets within 150 pixels
    if (distance < 150) {
        moveButtonJK();
    }
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'es' : 'en';
    
    // Update all elements with data attributes
    document.querySelectorAll('[data-en][data-es]').forEach(element => {
        const text = currentLanguage === 'en' ? element.dataset.en : element.dataset.es;
        element.textContent = text;
    });
    
    // Update language button text
    const langBtn = document.getElementById('langToggle');
    langBtn.textContent = currentLanguage === 'en' ? '🌐 ES' : '🌐 EN';
}

function createConfetti() {
    const confetti = [];
    const colors = ['#ff4757', '#ffb3ba', '#ffc8d8', '#ff6b7a'];
    
    for (let i = 0; i < 50; i++) {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight - window.innerHeight;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 10 + 5;
        const duration = Math.random() * 3 + 2;
        
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.backgroundColor = color;
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        particle.style.animation = `floatUp ${duration}s ease-in forwards`;
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), duration * 1000);
    }
}

// Add CSS animation for confetti
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(${window.innerHeight}px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

function createDramaticCelebration() {
    // Create massive confetti burst
    const colors = ['#ff4757', '#ffb3ba', '#ffc8d8', '#ff6b7a', '❤️', '💕', '💖'];
    
    // Multiple waves of confetti
    for (let wave = 0; wave < 3; wave++) {
        setTimeout(() => {
            for (let i = 0; i < 80; i++) {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                const element = colors[Math.floor(Math.random() * colors.length)];
                const size = Math.random() * 15 + 8;
                const duration = Math.random() * 4 + 3;
                const angle = Math.random() * Math.PI * 2;
                
                const particle = document.createElement('div');
                particle.style.position = 'fixed';
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.fontSize = size + 'px';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '1000';
                
                if (typeof element === 'string' && element.includes('❤')) {
                    particle.textContent = element;
                    particle.style.animation = `floatUp ${duration}s ease-in forwards`;
                } else {
                    particle.style.width = size + 'px';
                    particle.style.height = size + 'px';
                    particle.style.backgroundColor = element;
                    particle.style.borderRadius = '50%';
                    particle.style.animation = `floatUp ${duration}s ease-in forwards`;
                }
                
                document.body.appendChild(particle);
                setTimeout(() => particle.remove(), duration * 1000);
            }
        }, wave * 300);
    }
}
