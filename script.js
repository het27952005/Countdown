function getNextMidnight() {
    const now = new Date();
    const midnight = new Date(now);
    
    // Set to midnight of tomorrow
    midnight.setHours(24, 0, 0, 0); 
    
    return midnight.getTime();
}

let targetTime = getNextMidnight();

// To test the wish animation immediately without waiting for midnight, uncomment this line:
// targetTime = new Date().getTime() + 5000;

const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownCard = document.getElementById('countdown-card');
const wishCard = document.getElementById('wish-card');

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetTime - now;

    if (distance <= 0) {
        clearInterval(timerInterval);
        
        // Ensure values display 00
        hoursEl.innerText = '00';
        minutesEl.innerText = '00';
        secondsEl.innerText = '00';
        
        showWish();
        return;
    }

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Format with leading zeros
    hoursEl.innerText = hours.toString().padStart(2, '0');
    minutesEl.innerText = minutes.toString().padStart(2, '0');
    secondsEl.innerText = seconds.toString().padStart(2, '0');
}

function showWish() {
    countdownCard.classList.remove('active');
    setTimeout(() => {
        wishCard.classList.add('active');
        startConfetti();
    }, 600); // Wait for countdown to fade out
}

function makeWish() {
    const btn = document.querySelector('.wish-btn');
    if (btn.innerText.includes('Granted')) return;
    
    btn.innerHTML = 'Wish Granted! ✨';
    btn.style.background = 'linear-gradient(90deg, #fceabb 0%, #f8b500 100%)';
    btn.style.color = '#333';
    btn.style.boxShadow = '0 0 20px rgba(248, 181, 0, 0.6)';
    
    // Add extra burst of confetti
    createConfettiBurst();
}

// Confetti Implementation using HTML5 Canvas
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let confettiActive = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const colors = ['#00f2fe', '#4facfe', '#ffffff', '#f8b500', '#ff007f', '#00ffcc'];

function createConfettiBurst() {
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle(canvas.width / 2, canvas.height / 2, true));
    }
}

class Particle {
    constructor(x, y, burst = false) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 8 + 4;
        this.speedX = Math.random() * 6 - 3;
        this.speedY = Math.random() * 4 + 2;
        if (burst) {
            this.speedX = Math.random() * 20 - 10;
            this.speedY = Math.random() * -20 - 5;
        }
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.gravity = 0.1;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }
    update() {
        this.x += this.speedX;
        this.speedY += this.gravity;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height) {
            if (confettiActive) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
                this.speedY = Math.random() * 4 + 2;
            }
        }
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function startConfetti() {
    if(!confettiActive) {
        confettiActive = true;
        for (let i = 0; i < 150; i++) {
            particles.push(new Particle());
        }
        animateConfetti();
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
    }
    requestAnimationFrame(animateConfetti);
}

// Party balloons logic
function createBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    balloon.style.left = (Math.random() * 90) + 'vw';
    balloon.style.animationDuration = (Math.random() * 10 + 15) + 's';

    const colors = ['#ff4fac', '#00f2fe', '#f8b500', '#fceabb', '#ff007f', '#a18cd1', '#fbc2eb', '#00ffcc'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.background = color;

    const knot = document.createElement('div');
    knot.className = 'balloon-knot';
    knot.style.borderBottomColor = color;
    balloon.appendChild(knot);

    balloon.style.setProperty('--rot-start', (Math.random() * 20 - 10) + 'deg');
    balloon.style.setProperty('--rot-mid', (Math.random() * 20 - 10) + 'deg');
    balloon.style.animationDelay = (Math.random() * 5) + 's';

    document.getElementById('party-background').appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    }, 25000);
}

// Generate balloons constantly
setInterval(createBalloon, 800);
for (let i=0; i<8; i++) { setTimeout(createBalloon, i*400); }

// Initial setup
updateCountdown();
const timerInterval = setInterval(updateCountdown, 1000);
