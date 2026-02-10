document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');
    const luxParticles = document.getElementById('luxury-particles');

    const introOverlay = document.getElementById('intro-overlay');
    const introText = document.getElementById('intro-text');
    const mainContainer = document.getElementById('main-container');
    const persistentHeader = document.getElementById('persistent-header');

    const screenQuestion = document.getElementById('screen-question');
    const screenSuccess = document.getElementById('screen-success');
    const interactiveArea = document.getElementById('interactive-area');
    const questionText = document.getElementById('main-question');
    const buttonWrapper = document.querySelector('.button-wrapper');

    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const restartBtn = document.getElementById('restart-btn');

    // --- Configuration ---
    const messages = [
        { id: 'msg-1', text: "made this for you..." },
        { id: 'msg-2', text: "i was a little nervous to ask 👉👈" },
        { id: 'msg-3', text: "i hope you smile reading this 😊" }
    ];

    const finalQuestion = "Will you be my Valentine? 🌹";

    const noTexts = [
        "No", "Are you sure?", "Still no?", "Not yet?", "Think again!",
        "Pretty please? 🥺", "I'll be sad...", "Just say Yes! ❤️", "Why not? 💔"
    ];

    let noClickCount = 0;
    let musicStarted = false;

    // --- Premium Particle System ---
    function createLuxParticle() {
        const particle = document.createElement('div');
        particle.classList.add('lux-particle');
        particle.innerHTML = Math.random() > 0.6 ? '✨' : (Math.random() > 0.5 ? '❤️' : '💖');
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.fontSize = (Math.random() * 0.5 + 0.2) + 'rem';
        particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        luxParticles.appendChild(particle);
        setTimeout(() => particle.remove(), 5000);
    }

    // Create initial batch
    for (let i = 0; i < 15; i++) setTimeout(createLuxParticle, Math.random() * 2000);
    setInterval(createLuxParticle, 800);

    // --- Cinematic Orchestration ---
    async function startCinematicExperience() {
        // Step 1: Intro Text Entrance
        await wait(800);
        introText.classList.add('appear');

        // Step 2: Hold & Ambient Build
        await wait(3000);
        introText.classList.add('shrink');

        // Step 3: Main Stage Reveal
        await wait(800); // Wait for shrink
        introOverlay.style.display = 'none'; // Completely remove
        mainContainer.classList.remove('hidden');

        // Card Entrance
        screenQuestion.classList.add('reveal-card');

        // Header Fade In
        setTimeout(() => persistentHeader.classList.add('show'), 600);

        // Step 4: Text Sequence
        await wait(1000); // Let card settle
        for (const msg of messages) {
            await typeWriterSmart(msg.id, msg.text);
            await wait(400); // Breathe between lines
        }

        // Step 5: Question Reveal (Typing Effect)
        await wait(600);
        interactiveArea.classList.add('visible'); // Prepare container
        await typeWriterSmart('main-question', finalQuestion, 50); // Slower for emphasis

        // Step 6: Buttons Reveal
        await wait(400);
        buttonWrapper.classList.add('visible');
    }

    async function typeWriterSmart(elementId, text, speed = 40) {
        const element = document.getElementById(elementId);
        element.innerHTML = "";
        element.classList.add('reveal');

        // Dynamic speed for natural feel
        for (let i = 0; i < text.length; i++) {
            const char = text.charAt(i);
            element.innerHTML += char;

            let currentSpeed = speed;
            if (char === ' ') currentSpeed += 30; // Pause at words
            if (char === '.') currentSpeed += 150; // Pause at sentences
            if (char === '?') currentSpeed += 200; // Pause at questions

            await wait(currentSpeed);
        }
        await wait(200); // Linger after finishing line
    }

    // --- Music System ---
    function tryStartMusic() {
        if (!musicStarted) {
            bgMusic.volume = 0.4; // Start softer
            const playPromise = bgMusic.play();

            if (playPromise !== undefined) {
                playPromise.then(() => {
                    musicStarted = true;
                    fadeInMusic();
                    updateMusicIcon();
                }).catch(error => {
                    console.log("Auto-play prevented");
                });
            }
        }
    }

    function fadeInMusic() {
        let vol = 0.4;
        const fade = setInterval(() => {
            if (vol < 0.8) {
                vol += 0.05;
                bgMusic.volume = vol;
            } else {
                clearInterval(fade);
            }
        }, 500);
    }

    function updateMusicIcon() {
        musicBtn.innerHTML = musicStarted && !bgMusic.paused ? '🔊' : '🎵';
    }

    // Listen for any interaction to start music
    ['click', 'touchstart', 'scroll'].forEach(evt =>
        document.addEventListener(evt, tryStartMusic, { once: true })
    );

    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (bgMusic.paused) {
            bgMusic.play();
            updateMusicIcon();
        } else {
            bgMusic.pause();
            updateMusicIcon();
        }
    });

    // --- Interaction Logic ---
    function moveNoButton() {
        tryStartMusic();

        noClickCount++;
        btnNo.textContent = noTexts[noClickCount % noTexts.length];

        // Smarter movement logic to keep on screen
        const padding = 20;
        const btnRect = btnNo.getBoundingClientRect();
        const maxX = window.innerWidth - btnRect.width - padding;
        const maxY = window.innerHeight - btnRect.height - padding;

        let newX = Math.random() * maxX;
        let newY = Math.random() * maxY;

        // Ensure it moves far enough away
        const currentX = btnRect.left;
        const currentY = btnRect.top;
        if (Math.abs(newX - currentX) < 100) newX = maxX - newX;
        if (Math.abs(newY - currentY) < 100) newY = maxY - newY;

        btnNo.style.position = 'fixed';
        btnNo.style.left = `${Math.max(padding, newX)}px`;
        btnNo.style.top = `${Math.max(padding, newY)}px`;
        btnNo.style.zIndex = '3000'; // Above everything

        // Scale YES button reaction
        const scaleFactor = 1 + (noClickCount * 0.06);
        btnYes.style.transform = `scale(${Math.min(scaleFactor, 1.5)})`;
    }

    btnNo.addEventListener('mouseover', moveNoButton);
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveNoButton();
    });

    btnYes.addEventListener('click', () => {
        // Smooth transition out
        screenQuestion.style.opacity = '0';
        screenQuestion.style.transform = 'scale(0.95)';
        persistentHeader.classList.remove('show');

        setTimeout(() => {
            screenQuestion.classList.add('hidden');
            screenSuccess.classList.remove('hidden');
            // Animate Success in
            setTimeout(() => {
                screenSuccess.classList.add('reveal-card');
                triggerLuxuryConfetti();
            }, 50);
        }, 800);
    });

    restartBtn.addEventListener('click', () => location.reload());

    // --- Luxury Confetti ---
    function triggerLuxuryConfetti() {
        const duration = 8 * 1000;
        const end = Date.now() + duration;
        const colors = ['#d4af37', '#ffffff', '#5a0022', '#ffb7c5'];

        (function frame() {
            confetti({
                particleCount: 4,
                angle: 60, spread: 55,
                origin: { x: 0 },
                colors: colors,
                shapes: ['circle', 'square'], // Mix shapes
                scalar: 1.2
            });
            confetti({
                particleCount: 4,
                angle: 120, spread: 55,
                origin: { x: 1 },
                colors: colors,
                shapes: ['circle', 'square'],
                scalar: 1.2
            });

            if (Date.now() < end) requestAnimationFrame(frame);
        }());
    }

    // Helper
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    // Ignite
    startCinematicExperience();
});
