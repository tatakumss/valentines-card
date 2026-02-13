// Global Variables
let isPlaying = false;
let typewriterInterval;
let currentCharIndex = 0;
let mouseX = 0;
let mouseY = 0;
let userInteracted = false;

// Valentine's Message
const valentineMessage = `Love, Baby,

You know how much I love you, and I hope you always feel it even when we're far from each other. I'm always here for you no matter what, through the good days and the hard ones. Thank you for everything for your patience, your understanding, and for always caring about me in ways no one else ever has.

I know LDR isn't easy. There are days when I just want to hold you, talk to you in person, and spend time with you without a screen between us. I miss you more than words can explain, but even with the distance, my heart stays right there with you.

Remember that you're never alone, because you have me, always. I'm proud of you, I appreciate you, and I'm so lucky to love you.

See you soon, my love.
I love you moreeeee 💕

Forever yours.
kiko`;

// DOM Elements
const textPreloader = document.getElementById('textPreloader');
const envelope = document.getElementById('envelope');
const letterSection = document.getElementById('letterSection');
const typewriterText = document.getElementById('typewriterText');
const backgroundMusic = document.getElementById('backgroundMusic');
const interactiveElements = document.getElementById('interactiveElements');
const cursorTrail = document.getElementById('cursorTrail');
const backgroundGradient = document.querySelector('.background-gradient');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

function initializeApp() {
  // Try to start music immediately
  attemptMusicPlay();
  
  // Start text preloader
  setTimeout(() => {
    hideTextPreloader();
  }, 4500);

  // Event Listeners
  envelope.addEventListener('click', openEnvelope);
  document.addEventListener('click', createFloatingHeart);
  document.addEventListener('mousemove', updateCursorTrail);
  document.addEventListener('mousemove', updateParallax);
  
  // Add user interaction listeners for music
  document.addEventListener('click', handleUserInteraction, { once: true });
  document.addEventListener('keydown', handleUserInteraction, { once: true });
  document.addEventListener('touchstart', handleUserInteraction, { once: true });
}

function attemptMusicPlay() {
  backgroundMusic.play().then(() => {
    console.log('Music started successfully');
    isPlaying = true;
  }).catch(e => {
    console.log('Auto-play blocked, waiting for user interaction:', e);
    isPlaying = false;
  });
}

function handleUserInteraction() {
  if (!isPlaying) {
    userInteracted = true;
    attemptMusicPlay();
  }
}

// Text Preloader Functions
function hideTextPreloader() {
  textPreloader.classList.add('fade-out');
  setTimeout(() => {
    textPreloader.style.display = 'none';
  }, 800);
}

// Envelope Functions
function openEnvelope() {
  envelope.classList.add('open');
  
  setTimeout(() => {
    showLetter();
    createConfetti();
  }, 800);
}

function showLetter() {
  letterSection.classList.remove('hidden');
  setTimeout(() => {
    letterSection.classList.add('visible');
    startTypewriter();
    // Music already playing from preloader start
  }, 100);
}

// Typewriter Effect
function startTypewriter() {
  currentCharIndex = 0;
  typewriterText.textContent = '';
  
  typewriterInterval = setInterval(() => {
    if (currentCharIndex < valentineMessage.length) {
      typewriterText.textContent += valentineMessage[currentCharIndex];
      currentCharIndex++;
    } else {
      clearInterval(typewriterInterval);
      setTimeout(() => {
        showControls();
      }, 1000);
    }
  }, 50);
}

// Music Functions - Auto-play only
// Music plays automatically when letter appears

// Theme Functions (removed)
// Dark mode functionality has been removed

// Interactive Features
function createFloatingHeart(e) {
  // Don't create hearts when clicking on buttons
  if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
    return;
  }

  const hearts = ['❤️', '💕', '💖', '💗', '💝'];
  const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];
  
  const heart = document.createElement('div');
  heart.className = 'floating-heart-click';
  heart.textContent = randomHeart;
  heart.style.left = e.clientX + 'px';
  heart.style.top = e.clientY + 'px';
  
  interactiveElements.appendChild(heart);
  
  setTimeout(() => {
    heart.remove();
  }, 2000);
}

function updateCursorTrail(e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
  
  cursorTrail.style.left = mouseX - 5 + 'px';
  cursorTrail.style.top = mouseY - 5 + 'px';
  
  // Create trail effect
  setTimeout(() => {
    cursorTrail.style.transform = 'scale(0.5)';
    setTimeout(() => {
      cursorTrail.style.transform = 'scale(1)';
    }, 100);
  }, 50);
}

function updateParallax(e) {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  
  backgroundGradient.style.transform = `translate(${x}px, ${y}px)`;
}

// Control Functions
function showControls() {
  // Controls removed - no functionality needed
}

function replayAnimation() {
  // Reset everything
  envelope.classList.remove('open');
  letterSection.classList.remove('visible');
  typewriterText.textContent = '';
  
  // Show text preloader again
  textPreloader.style.display = 'flex';
  textPreloader.classList.remove('fade-out');
  
  // Clear interactive elements
  interactiveElements.innerHTML = '';
  
  // Restart preloader after a delay
  setTimeout(() => {
    hideTextPreloader();
  }, 4500);
  
  // Hide letter section
  setTimeout(() => {
    letterSection.classList.remove('visible');
    setTimeout(() => {
      letterSection.classList.add('hidden');
    }, 500);
  }, 500);
}

// Download function removed - no button available

// Confetti Effect
function createConfetti() {
  const colors = ['#ff6b9d', '#feca57', '#c9a8ff', '#ff8fab', '#ff9ff3'];
  const confettiCount = 50;
  
  for (let i = 0; i < confettiCount; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * window.innerWidth + 'px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 0.5 + 's';
      confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
      
      document.body.appendChild(confetti);
      
      setTimeout(() => {
        confetti.remove();
      }, 4000);
    }, i * 30);
  }
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  switch(e.key) {
    case ' ':
      e.preventDefault();
      if (!envelope.classList.contains('open')) {
        openEnvelope();
      }
      break;
    case 'm':
    case 'M':
      toggleMusic();
      break;
  }
});

// Music Toggle Function
function toggleMusic() {
  if (isPlaying) {
    backgroundMusic.pause();
    isPlaying = false;
    console.log('Music paused');
  } else {
    backgroundMusic.play().then(() => {
      isPlaying = true;
      console.log('Music resumed');
    }).catch(e => {
      console.log('Music play failed:', e);
    });
  }
}

// Touch support for mobile
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
  const touchEndX = e.changedTouches[0].clientX;
  const touchEndY = e.changedTouches[0].clientY;
  
  const deltaX = touchEndX - touchStartX;
  const deltaY = touchEndY - touchStartY;
  
  // Detect swipe up to open envelope
  if (Math.abs(deltaY) > Math.abs(deltaX) && deltaY < -50) {
    if (!envelope.classList.contains('open')) {
      openEnvelope();
    }
  }
});

// Performance optimization
let ticking = false;
function requestTick(callback) {
  if (!ticking) {
    requestAnimationFrame(callback);
    ticking = true;
    setTimeout(() => {
      ticking = false;
    }, 100);
  }
}

// Optimized parallax
function optimizedParallax(e) {
  requestTick(() => {
    updateParallax(e);
  });
}

// Update the mouse move listener to use optimized version
document.removeEventListener('mousemove', updateParallax);
document.addEventListener('mousemove', optimizedParallax);

// Add loading complete indicator
window.addEventListener('load', () => {
  console.log('Valentine\'s Website loaded successfully! 💕');
});
