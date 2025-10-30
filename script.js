// ========================================
// HACKER PORTFOLIO - INTERACTIVE FEATURES
// ========================================

// ===== MATRIX BACKGROUND EFFECT =====
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
const matrixChars = matrix.split("");

const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = [];

for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

function drawMatrix() {
    ctx.fillStyle = "rgba(10, 14, 23, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff41";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ===== NAVIGATION & SMOOTH SCROLLING =====
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        
        // Remove active class from all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Add active class to target section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
            
            // Smooth scroll to top of content
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
});

// ===== TYPING EFFECT FOR HOME PAGE =====
const typedTextElement = document.querySelector('.typed-text');
const texts = [
    'whoami',
    'cat /etc/passwd | grep user',
    'ls -la ~/projects',
    'sudo make me a sandwich',
    './deploy_awesome.sh'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeText() {
    const currentText = texts[textIndex];
    
    if (!isDeleting) {
        typedTextElement.textContent = currentText.substring(0, charIndex);
        charIndex++;
        
        if (charIndex > currentText.length) {
            isDeleting = true;
            typingSpeed = 50;
            setTimeout(typeText, 2000); // Pause before deleting
            return;
        }
    } else {
        typedTextElement.textContent = currentText.substring(0, charIndex);
        charIndex--;
        
        if (charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 100;
            setTimeout(typeText, 500); // Pause before typing next
            return;
        }
    }
    
    setTimeout(typeText, typingSpeed);
}

// Start typing effect when home section is visible
setTimeout(typeText, 1000);

// ===== SKILL BAR ANIMATION =====
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.getAttribute('data-progress');
                progressBar.style.width = progress + '%';
                observer.unobserve(progressBar);
            }
        });
    }, observerOptions);
    
    skillBars.forEach(bar => {
        bar.style.width = '0%';
        observer.observe(bar);
    });
}

// Initialize skill bar animation
animateSkillBars();

// ===== INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeInObserver.observe(card);
});

// Observe timeline items
document.querySelectorAll('.timeline-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeInObserver.observe(item);
});

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contact-form');
const formResponse = document.getElementById('form-response');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        
        // Simulate form submission
        formResponse.textContent = '> Sending message...';
        formResponse.className = 'form-response';
        formResponse.style.display = 'block';
        formResponse.style.color = '#ffcc00';
        
        // Simulate API call delay
        setTimeout(() => {
            // Success message
            formResponse.className = 'form-response success';
            formResponse.innerHTML = `
                <p><span style="color: #00ff41;">></span> Message sent successfully!</p>
                <p><span style="color: #00ff41;">></span> Connection established. Will respond soon.</p>
            `;
            
            // Reset form
            contactForm.reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formResponse.style.display = 'none';
            }, 5000);
        }, 1500);
        
        // Note: In a real application, you would send this data to a backend service
        // Example with fetch:
        /*
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                formResponse.className = 'form-response success';
                formResponse.textContent = '> Message sent successfully!';
                contactForm.reset();
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            formResponse.className = 'form-response error';
            formResponse.textContent = '> Error: Failed to send message. Please try again.';
        }
        */
    });
}

// ===== EASTER EGG: KONAMI CODE =====
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    // Create a hacker alert
    const alert = document.createElement('div');
    alert.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.95);
        border: 2px solid #00ff41;
        padding: 40px;
        border-radius: 10px;
        z-index: 10000;
        text-align: center;
        box-shadow: 0 0 50px rgba(0, 255, 65, 0.5);
        animation: fadeInScale 0.5s ease-out;
    `;
    
    alert.innerHTML = `
        <pre style="color: #00ff41; font-family: monospace; font-size: 14px;">
 _____ _____ _____ _____ _____ _____ 
|  |  |  _  |     |  |  |   __| __  |
|     |     |   --|    -|   __|    -|
|__|__|__|__|_____|__|__|_____|__|__|
                                      
        ACCESS GRANTED!
        </pre>
        <p style="color: #00ffff; margin-top: 20px; font-family: monospace;">
            You've discovered the secret code!<br>
            <span style="color: #7a8c9e;">Achievement unlocked: Elite Hacker 🎮</span>
        </p>
        <button id="close-easter-egg" style="
            margin-top: 20px;
            padding: 10px 20px;
            background: transparent;
            border: 1px solid #00ff41;
            color: #00ff41;
            font-family: monospace;
            cursor: pointer;
            border-radius: 4px;
            transition: all 0.3s ease;
        ">[ CLOSE ]</button>
    `;
    
    document.body.appendChild(alert);
    
    const closeBtn = document.getElementById('close-easter-egg');
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.background = '#00ff41';
        closeBtn.style.color = '#0a0e17';
        closeBtn.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.5)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.background = 'transparent';
        closeBtn.style.color = '#00ff41';
        closeBtn.style.boxShadow = 'none';
    });
    
    closeBtn.addEventListener('click', () => {
        alert.remove();
    });
    
    // Reset konami code
    konamiCode = [];
}

// ===== CURSOR TRAIL EFFECT (OPTIONAL) =====
let cursorTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.9) { // Only create trail occasionally for performance
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: #00ff41;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            opacity: 0.6;
            box-shadow: 0 0 5px #00ff41;
        `;
        
        document.body.appendChild(trail);
        cursorTrail.push(trail);
        
        // Fade out and remove
        setTimeout(() => {
            trail.style.transition = 'opacity 0.5s ease';
            trail.style.opacity = '0';
            setTimeout(() => {
                trail.remove();
                cursorTrail.shift();
            }, 500);
        }, 100);
        
        // Keep trail length limited
        if (cursorTrail.length > maxTrailLength) {
            const oldTrail = cursorTrail.shift();
            if (oldTrail) oldTrail.remove();
        }
    }
});

// ===== TERMINAL COMMAND PROMPT ANIMATION =====
document.querySelectorAll('.command-line').forEach(cmdLine => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'none';
                setTimeout(() => {
                    entry.target.style.animation = 'blink 1s infinite';
                }, 10);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(cmdLine);
});

// ===== RANDOM GLITCH EFFECT ON TITLE =====
function randomGlitch() {
    const glitchElement = document.querySelector('.glitch');
    if (!glitchElement) return;
    
    glitchElement.style.animation = 'none';
    setTimeout(() => {
        glitchElement.style.animation = 'glitch 3s infinite';
    }, 10);
}

// Trigger random glitch every 5-10 seconds
setInterval(randomGlitch, Math.random() * 5000 + 5000);

// ===== PERFORMANCE: PAUSE ANIMATIONS WHEN TAB IS INACTIVE =====
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause heavy animations when tab is not visible
        canvas.style.opacity = '0';
    } else {
        canvas.style.opacity = '0.15';
    }
});

// ===== LOG INITIAL MESSAGE TO CONSOLE =====
console.log('%c' +
    '██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗ \n' +
    '██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗\n' +
    '███████║███████║██║     █████╔╝ █████╗  ██████╔╝\n' +
    '██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗\n' +
    '██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║\n' +
    '╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝\n',
    'color: #00ff41; font-family: monospace; font-size: 12px;'
);

console.log('%cWelcome to the Matrix 🕶️', 'color: #00ffff; font-size: 16px; font-weight: bold;');
console.log('%cLooking for secrets? Try the Konami Code...', 'color: #7a8c9e; font-size: 12px;');
console.log('%c↑ ↑ ↓ ↓ ← → ← → B A', 'color: #ffcc00; font-size: 14px; font-family: monospace;');

// ===== INITIALIZE =====
console.log('%c[SYSTEM] Portfolio initialized successfully', 'color: #00ff41; font-family: monospace;');
console.log('%c[STATUS] All systems operational', 'color: #00ff41; font-family: monospace;');

