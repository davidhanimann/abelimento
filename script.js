// ===== Past Concerts Toggle =====
function togglePastConcerts() {
    const content = document.getElementById('pastConcertsContent');
    const button = document.querySelector('.past-concerts-toggle');

    if (content.style.display === 'none') {
        content.style.display = 'block';
        button.classList.add('open');
    } else {
        content.style.display = 'none';
        button.classList.remove('open');
    }
}

// ===== Musical Jingle (Choir Warm-up Sound) =====
function playJingle() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioContext.currentTime;

        // Warm-up sequence: ascending scale (like do-re-mi)
        const notes = [
            { freq: 261.63, duration: 0.15 },  // C4
            { freq: 293.66, duration: 0.15 },  // D4
            { freq: 329.63, duration: 0.15 },  // E4
            { freq: 349.23, duration: 0.15 },  // F4
            { freq: 392.00, duration: 0.15 },  // G4
            { freq: 440.00, duration: 0.3 }    // A4
        ];

        // Define choir voices (Soprano, Alto, Tenor, Bass)
        const choirVoices = [
            { multiplier: 2.0, volume: 0.15, waveform: 'sine' },      // Soprano (high)
            { multiplier: 1.5, volume: 0.15, waveform: 'sine' },      // Alto
            { multiplier: 1.0, volume: 0.15, waveform: 'triangle' },  // Tenor
            { multiplier: 0.5, volume: 0.15, waveform: 'sine' }       // Bass (low)
        ];

        // Play each note
        notes.forEach((note, noteIndex) => {
            const startTime = now + (noteIndex * 0.18);
            const endTime = startTime + note.duration;

            // Each voice sings the note
            choirVoices.forEach((voice, voiceIndex) => {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();

                osc.connect(gain);
                gain.connect(audioContext.destination);

                // Frequency with slight detune for richness
                osc.frequency.value = note.freq * voice.multiplier * (1 + (voiceIndex * 0.008));
                osc.type = voice.waveform;

                // Natural attack and release
                gain.gain.setValueAtTime(0, startTime);
                gain.gain.linearRampToValueAtTime(voice.volume, startTime + 0.04);
                gain.gain.exponentialRampToValueAtTime(0.02, endTime);

                osc.start(startTime);
                osc.stop(endTime);
            });
        });
    } catch (e) {
        console.log('Audio not available:', e);
    }
}

// Setup play button
document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById('playJingleBtn');
    if (playBtn) {
        playBtn.addEventListener('click', playJingle);
    }
});

// ===== Video Player =====
const videos = [
    'videos/5b947081-1d64-4dd3-8403-ba5b66e10010.mp4',
    'videos/88a5a2e0-3863-4332-9ef1-9e3df4c219d9.mp4',
    'videos/VIDEO-2025-06-29-23-27-12 2.mp4',
    'videos/VIDEO-2025-06-29-23-27-12 3.mp4',
    'videos/VIDEO-2025-06-29-23-27-12 4.mp4',
    'videos/VIDEO-2025-06-29-23-27-12 5.mp4',
    'videos/VIDEO-2025-06-29-23-27-12.mp4',
    'videos/f3f18176-3c3b-4adc-836e-fa03cf87171f.mp4'
];

function switchVideo(index) {
    const videoPlayer = document.getElementById('videoPlayer');
    const videoTitle = document.getElementById('videoTitle');
    const tabs = document.querySelectorAll('.video-tab');

    if (videoPlayer && index >= 0 && index < videos.length) {
        videoPlayer.src = videos[index];
        videoTitle.textContent = `Hörprobe ${index + 1} of ${videos.length}`;

        // Update active tab
        tabs.forEach((tab, i) => {
            tab.classList.toggle('active', i === index);
        });
    }
}

// Load first video on page load
window.addEventListener('load', () => {
    switchVideo(0);
});

// ===== Navigation Active State =====
function scrollToSection(event) {
    event.preventDefault();
    const href = event.target.getAttribute('href');
    const target = document.querySelector(href);

    // Update active link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
    });
    event.target.classList.add('active');

    // Smooth scroll
    target.scrollIntoView({ behavior: 'smooth' });
}

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop - 200) {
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

// ===== Form Handling =====
function handleFormSubmit(event) {
    event.preventDefault();

    // Get form data
    const form = event.target;
    const formData = new FormData(form);

    // Show success message
    const inputs = form.querySelectorAll('input, textarea');
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = '✓ Nachricht versendet!';
    submitBtn.style.background = '#10b981';

    // Reset form
    setTimeout(() => {
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
    }, 2000);

    // In a real application, you would send this data to a server
    console.log('Nachricht:', {
        name: inputs[0].value,
        email: inputs[1].value,
        message: inputs[2].value
    });
}

// ===== Smooth Scrolling Support =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== Animation on Scroll =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all elements for animation
document.querySelectorAll('.about-content').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease';
    observer.observe(element);
});
