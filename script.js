// ==================== CONFIGURATION ====================
const CONFIG = {
  anniversaryDate: "2024-01-26T14:00:00", // Change this to your date!
  petalCount: 15,
  heartCount: 30,
  cursorTrailLength: 20
};

// ==================== PERSONALIZATION MODAL ====================
const nameModal = document.getElementById('nameModal');
const nameInput = document.getElementById('nameInput');
const submitBtn = document.getElementById('submitName');
const nameTitle = document.getElementById('nameTitle');
const subtitle = document.getElementById('subtitle');

let loverName = '';

function showModal() {
  nameModal.classList.remove('hidden');
  setTimeout(() => nameInput.focus(), 300);
}

function hideModal() {
  nameModal.classList.add('hidden');
}

submitBtn.addEventListener('click', submitName);
nameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') submitName();
});

function submitName() {
  const entered = nameInput.value.trim();
  if (entered.length > 0) {
    loverName = entered;
    hideModal();
    setTimeout(() => {
      revealTitle(loverName);
      revealSubtitle('Happy Birthday, My Love!');
    }, 500);
    localStorage.setItem('loverName', loverName);
  } else {
    nameInput.style.animation = 'shake 0.5s';
    setTimeout(() => nameInput.style.animation = '', 500);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const storedName = localStorage.getItem('loverName');
  if (storedName) {
    loverName = storedName;
    hideModal();
    revealTitle(loverName);
    revealSubtitle('Happy Birthday, My Love!');
  } else {
    setTimeout(showModal, 500);
  }
});

// ==================== TITLE ANIMATION ====================
function revealTitle(text) {
  nameTitle.textContent = '';
  nameTitle.style.opacity = '1';

  const letters = text.split('');
  letters.forEach((letter, i) => {
    setTimeout(() => {
      nameTitle.textContent += letter;
      createSparkle(nameTitle);
    }, i * 150);
  });
}

function revealSubtitle(text) {
  setTimeout(() => {
    subtitle.textContent = text;
    subtitle.style.opacity = '1';
    createSparkle(subtitle);
  }, loverName.length * 150 + 800);
}

function createSparkle(element) {
  const sparkle = document.createElement('span');
  sparkle.textContent = '✨';
  sparkle.style.position = 'absolute';
  sparkle.style.fontSize = '1.5rem';
  sparkle.style.pointerEvents = 'none';

  const rect = element.getBoundingClientRect();
  sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
  sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
  sparkle.style.animation = 'sparkleUp 1s ease-out forwards';

  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1000);
}

const style = document.createElement('style');
style.textContent = `
  @keyframes sparkleUp {
    0% { transform: translateY(0) scale(0.5); opacity: 1; }
    100% { transform: translateY(-50px) scale(1.5); opacity: 0; }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    75% { transform: translateX(10px); }
  }
`;
document.head.appendChild(style);

// ==================== COUNTDOWN TIMER ====================
function updateCountdown() {
  const startDate = new Date(CONFIG.anniversaryDate);
  const now = new Date();

  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();
  let hours = now.getHours() - startDate.getHours();

  if (hours < 0) { hours += 24; days--; }
  if (days < 0) { 
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate(); 
    months--;
  }
  if (months < 0) { months += 12; years--; }
  if (years < 0) years = 0;

  animateValue('.time-value[data-value="years"]', years);
  animateValue('.time-value[data-value="months"]', months);
  animateValue('.time-value[data-value="days"]', days);
  animateValue('.time-value[data-value="hours"]', hours);
}

function animateValue(selector, endValue) {
  const element = document.querySelector(selector);
  if (!element) return;
  const currentValue = parseInt(element.textContent) || 0;

  if (currentValue !== endValue) {
    const duration = 1000;
    const stepTime = 50;
    const steps = duration / stepTime;
    const increment = (endValue - currentValue) / steps;
    let current = currentValue;

    const timer = setInterval(() => {
      current += increment;
      if ((increment > 0 && current >= endValue) || (increment < 0 && current <= endValue)) {
        element.textContent = endValue;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, stepTime);
  }
}

updateCountdown();
setInterval(updateCountdown, 3600000);

// ==================== ROSE PETALS ====================
const petalsContainer = document.getElementById('petalsContainer');

function createPetal() {
  const petal = document.createElement('div');
  petal.className = 'petal';

  const leftPos = Math.random() * 100;
  const size = Math.random() * 10 + 10;
  const duration = Math.random() * 8 + 10;
  const delay = Math.random() * 5;

  petal.style.left = leftPos + '%';
  petal.style.width = size + 'px';
  petal.style.height = size + 'px';
  petal.style.animationDuration = duration + 's';
  petal.style.animationDelay = delay + 's';

  petalsContainer.appendChild(petal);

  setTimeout(() => petal.remove(), (duration + delay) * 1000);
}

for (let i = 0; i < CONFIG.petalCount; i++) {
  setTimeout(() => createPetal(), i * 800);
}

setInterval(() => {
  if (petalsContainer.children.length < CONFIG.petalCount * 2) {
    createPetal();
  }
}, 2000);

// ==================== FLOATING HEARTS ====================
const heartContainer = document.getElementById('heart-container');
let heartCount = 0;

function createHeart() {
  if (heartCount >= CONFIG.heartCount) return;

  const heart = document.createElement('div');
  heart.className = 'heart';

  const size = Math.random() * 40 + 30;
  heart.style.width = size + 'px';
  heart.style.height = (size * 0.9) + 'px';

  const left = Math.random() * (window.innerWidth - size);
  heart.style.left = Math.max(0, left) + 'px';
  heart.style.bottom = '-50px';

  const duration = Math.random() * 5 + 8;
  const delay = Math.random() * 2;
  heart.style.animationDuration = duration + 's';
  heart.style.animationDelay = delay + 's';

  heartContainer.appendChild(heart);
  heartCount++;

  setTimeout(() => {
    heart.remove();
    heartCount--;
  }, (duration + delay) * 1000);
}

function startHeartAnimation() {
  createHeart();
  const next = Math.random() * 500 + 300;
  setTimeout(startHeartAnimation, next);
}

window.addEventListener('load', startHeartAnimation);

// ==================== CURSOR TRAIL ====================
const canvas = document.getElementById('cursorCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 8 + 4;
    this.speedX = Math.random() * 3 - 1.5;
    this.speedY = Math.random() * 3 - 1.5;
    this.life = 1;
    this.decay = Math.random() * 0.02 + 0.01;
    this.color = `hsl(${Math.random() * 60 + 300}, 100%, ${Math.random() * 30 + 60}%)`;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= this.decay;
    this.size *= 0.98;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.life;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 15;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

let particles = [];
let mouseX = 0;
let mouseY = 0;
let lastMouseX = 0;
let lastMouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  const distance = Math.hypot(mouseX - lastMouseX, mouseY - lastMouseY);
  if (distance > 5) {
    for (let i = 0; i < 3; i++) {
      particles.push(new Particle(mouseX, mouseY));
    }
    lastMouseX = mouseX;
    lastMouseY = mouseY;
  }
});

document.addEventListener('click', (e) => {
  for (let i = 0; i < 20; i++) {
    particles.push(new Particle(e.clientX, e.clientY));
  }
});

function animateCursor() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter(particle => {
    particle.update();
    particle.draw();
    return particle.life > 0;
  });

  ctx.save();
  ctx.globalAlpha = 0.8;
  ctx.fillStyle = '#ff5e9c';
  ctx.shadowBlur = 20;
  ctx.shadowColor = '#ff5e9c';
  ctx.beginPath();
  ctx.arc(mouseX, mouseY, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  requestAnimationFrame(animateCursor);
}

animateCursor();

// ==================== SECTION NAVIGATION ====================
const scrollContainer = document.querySelector('.scroll-container');
const navLinks = document.querySelectorAll('.section-nav a');
const sections = document.querySelectorAll('.scroll-section');

// Update active nav on scroll
scrollContainer.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollContainer.scrollTop >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });

  // Trigger fade-in animations for visible sections
  triggerFadeInAnimations();
});

// Smooth scroll to section on nav click
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ==================== FADE-IN ANIMATIONS ====================
function triggerFadeInAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in-element');

  fadeElements.forEach(element => {
    const rect = element.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;

    if (isVisible) {
      element.classList.add('visible');
    }
  });
}

// Initial check for visible elements
window.addEventListener('load', () => {
  setTimeout(triggerFadeInAnimations, 500);
});

// ==================== SCROLL INDICATOR HIDE ====================
const scrollIndicator = document.getElementById('scrollIndicator');
if (scrollIndicator && scrollContainer) {
  scrollContainer.addEventListener('scroll', () => {
    if (scrollContainer.scrollTop > 100) {
      scrollIndicator.style.opacity = '0';
      scrollIndicator.style.pointerEvents = 'none';
    } else {
      scrollIndicator.style.opacity = '1';
      scrollIndicator.style.pointerEvents = 'auto';
    }
  });
}

// ==================== PERFORMANCE ====================
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    heartContainer.style.animationPlayState = 'paused';
    petalsContainer.style.animationPlayState = 'paused';
  } else {
    heartContainer.style.animationPlayState = 'running';
    petalsContainer.style.animationPlayState = 'running';
  }
});

// ==================== CONSOLE EASTER EGG ====================
console.log('%c💖 Made with Love 💖', 'font-size: 24px; color: #ff5e9c; text-shadow: 0 0 10px #ff5e9c;');
console.log('%cHappy Birthday! This website was crafted with care just for you ✨', 'font-size: 14px; color: #ffc2d6;');
// ==================== SECTION 2: MEMORY TIMELINE FUNCTIONALITY ====================

// Photo Modal Management
let currentPhotoIndex = 0;
let allPhotos = [];

function initializePhotoGallery() {
  // Collect all memory photos
  const memoryPhotos = document.querySelectorAll('.memory-photo img');
  allPhotos = Array.from(memoryPhotos).map(img => ({
    src: img.src,
    alt: img.alt,
    caption: img.closest('.memory-item').querySelector('.memory-title')?.textContent || 'Memory'
  }));
}

// Open Photo Modal
function openPhotoModal(button) {
  const modal = document.getElementById('photoModal');
  const modalImage = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');

  // Get photo data
  const photoWrapper = button.closest('.memory-photo');
  const img = photoWrapper.querySelector('img');
  const memoryItem = button.closest('.memory-item');
  const title = memoryItem.querySelector('.memory-title').textContent;

  // Find current photo index
  currentPhotoIndex = allPhotos.findIndex(photo => photo.alt === img.alt);

  // Set modal content
  modalImage.src = img.src;
  modalImage.alt = img.alt;
  modalCaption.textContent = title;

  // Show modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Add keyboard navigation
  document.addEventListener('keydown', handleModalKeyboard);
}

// Close Photo Modal
function closePhotoModal() {
  const modal = document.getElementById('photoModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';

  // Remove keyboard navigation
  document.removeEventListener('keydown', handleModalKeyboard);
}

// Navigate Between Photos
function navigatePhoto(direction) {
  currentPhotoIndex += direction;

  // Loop around
  if (currentPhotoIndex < 0) {
    currentPhotoIndex = allPhotos.length - 1;
  } else if (currentPhotoIndex >= allPhotos.length) {
    currentPhotoIndex = 0;
  }

  // Update modal
  const modalImage = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');

  modalImage.style.opacity = '0';
  setTimeout(() => {
    modalImage.src = allPhotos[currentPhotoIndex].src;
    modalImage.alt = allPhotos[currentPhotoIndex].alt;
    modalCaption.textContent = allPhotos[currentPhotoIndex].caption;
    modalImage.style.opacity = '1';
  }, 200);
}

// Keyboard Navigation for Modal
function handleModalKeyboard(e) {
  if (e.key === 'Escape') {
    closePhotoModal();
  } else if (e.key === 'ArrowLeft') {
    navigatePhoto(-1);
  } else if (e.key === 'ArrowRight') {
    navigatePhoto(1);
  }
}

// Initialize Photo Gallery on Load
window.addEventListener('load', () => {
  initializePhotoGallery();

  // Trigger fade-in for timeline items when they come into view
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all memory items
  document.querySelectorAll('.memory-item, .add-more-memories').forEach(item => {
    observer.observe(item);
  });
});

// Touch/Swipe Support for Mobile
let touchStartX = 0;
let touchEndX = 0;

document.getElementById('photoModal')?.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, false);

document.getElementById('photoModal')?.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
}, false);

function handleSwipe() {
  if (touchEndX < touchStartX - 50) {
    // Swipe left - next photo
    navigatePhoto(1);
  }
  if (touchEndX > touchStartX + 50) {
    // Swipe right - previous photo
    navigatePhoto(-1);
  }
}

// Parallax Effect for Photos (Optional Enhancement)
function addParallaxToPhotos() {
  const scrollContainer = document.querySelector('.scroll-container');
  const memoryPhotos = document.querySelectorAll('.memory-photo-wrapper');

  if (scrollContainer && memoryPhotos.length > 0) {
    scrollContainer.addEventListener('scroll', () => {
      memoryPhotos.forEach((photo, index) => {
        const rect = photo.getBoundingClientRect();
        const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;

        if (scrollPercent > 0 && scrollPercent < 1) {
          const translateY = (scrollPercent - 0.5) * 30; // Subtle parallax
          photo.style.transform = `translateY(${translateY}px)`;
        }
      });
    });
  }
}

// Initialize parallax effect
window.addEventListener('load', addParallaxToPhotos);

// Console Message for Section 2
console.log('%c💝 Section 2: Memory Timeline Loaded', 'font-size: 16px; color: #ff5e9c;');
// ==================== SECTION 3: LOVE LETTER FUNCTIONALITY (UPDATED) ====================

// Configuration
const LETTER_CONFIG = {
  // Customize your love letter here!
  letterContent: {
    paragraph1: "Happy Birthday to my one and only🧿🤍You’re my favorite idiot, my constant sunshine, my best friend, my safe place, my home, and the reason my days feel brightner!!!",

    paragraph2: "Yes, you’re too annoying sometimes —please stop it😭… but koi n I swear I can’t stop loving you😂💕ik I don’t say it enough, but you mean more to me than words can ever explain...I’m endlessly grateful, deeply blessed, and forever thankful for you🎀",

    paragraph3: "May this year give you back all the love, laughter, and happiness you bring into my life every single day.🫶🏻Never forget how important you are to me — today and always 🌟",

    paragraph4: "your presence means alot to meee..once again wishing youuu the day filled with lot's of happiness!\nI miss you more n more n more n more! meet soon ASAP🥺💕stayyy sameeeeee,happy & mineee as always🫶🏻✨"
  },
  typewriterSpeed: 30, // milliseconds per character
  musicFadeInDuration: 2000 // milliseconds
};

// State Management
let envelopeOpened = false;
let isTyping = false;
let musicEnabled = false;

// Initialize Section 3
document.addEventListener('DOMContentLoaded', () => {
  initializeEnvelope();
  initializeMusic();
  initializeLetterNavigation();
  updateLetterName();
  setCurrentDate();
});

// ==================== ENVELOPE INTERACTION ====================

function initializeEnvelope() {
  const envelope = document.getElementById('envelope');
  const closeBtn = document.getElementById('closeLetterBtn');

  if (!envelope) return;

  // Click envelope to open
  envelope.addEventListener('click', openEnvelope);

  // Close letter button
  if (closeBtn) {
    closeBtn.addEventListener('click', closeEnvelope);
  }
}

function openEnvelope() {
  if (envelopeOpened || isTyping) return;

  const envelope = document.getElementById('envelope');
  const heartsBurst = document.getElementById('heartsBurst');

  // Mark as opened
  envelopeOpened = true;
  envelope.classList.add('opening');

  // Trigger hearts burst
  setTimeout(() => {
    if (heartsBurst) {
      heartsBurst.style.display = 'block';
      animateHeartsBurst();
    }
  }, 500);

  // Start typewriter effect after envelope opens and letter slides down
  setTimeout(() => {
    startTypewriterEffect();
  }, 2000); // Increased delay for downward animation

  // Play music if enabled
  if (musicEnabled) {
    playBackgroundMusic();
  }

  // Remove click cursor
  envelope.style.cursor = 'default';
}

function closeEnvelope() {
  const envelope = document.getElementById('envelope');
  const heartsBurst = document.getElementById('heartsBurst');
  const letterPaper = document.getElementById('letterPaper');

  // Reset state
  envelopeOpened = false;
  isTyping = false;

  // Reset classes
  envelope.classList.remove('opening');
  envelope.style.cursor = 'pointer';

  // Hide hearts burst
  if (heartsBurst) {
    heartsBurst.style.display = 'none';
  }

  // Scroll letter back to top
  if (letterPaper) {
    letterPaper.scrollTop = 0;
  }

  // Reset letter paragraphs and navigation
  resetLetterContent();
  resetLetterNavigation();

  // Pause music
  pauseBackgroundMusic();
}

// ==================== HEARTS BURST ANIMATION ====================

function animateHeartsBurst() {
  const hearts = document.querySelectorAll('.burst-heart');

  hearts.forEach((heart, index) => {
    // Random burst directions
    const angle = (index * 45) - 180;
    const distance = 150 + Math.random() * 50;
    const x = Math.cos(angle * Math.PI / 180) * distance;
    const y = Math.sin(angle * Math.PI / 180) * distance;

    heart.style.setProperty('--burst-x', `${x}px`);
    heart.style.setProperty('--burst-y', `${y}px`);
  });
}

// ==================== TYPEWRITER EFFECT ====================

function startTypewriterEffect() {
  isTyping = true;
  const paragraphs = [
    { id: 'paragraph1', text: LETTER_CONFIG.letterContent.paragraph1 },
    { id: 'paragraph2', text: LETTER_CONFIG.letterContent.paragraph2 },
    { id: 'paragraph3', text: LETTER_CONFIG.letterContent.paragraph3 },
    { id: 'paragraph4', text: LETTER_CONFIG.letterContent.paragraph4 }
  ];

  typeParagraphSequence(paragraphs, 0);
}

function typeParagraphSequence(paragraphs, index) {
  if (index >= paragraphs.length) {
    isTyping = false;
    return;
  }

  const paragraph = paragraphs[index];
  const element = document.getElementById(paragraph.id);

  if (!element) {
    typeParagraphSequence(paragraphs, index + 1);
    return;
  }

  // Update navigation dots
  updateActiveNavDot(index);

  // Start typing this paragraph
  element.classList.add('typing');
  typeText(element, paragraph.text, () => {
    element.classList.remove('typing');
    element.classList.add('typed');

    // Wait a bit before next paragraph
    setTimeout(() => {
      typeParagraphSequence(paragraphs, index + 1);
    }, 500);
  });
}

function typeText(element, text, callback) {
  element.textContent = '';
  let charIndex = 0;

  const typeInterval = setInterval(() => {
    if (charIndex < text.length) {
      element.textContent += text[charIndex];
      charIndex++;

      // Auto-scroll to keep paragraph visible
      element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      clearInterval(typeInterval);
      if (callback) callback();
    }
  }, LETTER_CONFIG.typewriterSpeed);
}

function resetLetterContent() {
  const paragraphs = ['paragraph1', 'paragraph2', 'paragraph3', 'paragraph4'];
  paragraphs.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = '';
      element.classList.remove('typing', 'typed');
    }
  });
}

// ==================== LETTER NAVIGATION DOTS ====================

function initializeLetterNavigation() {
  const navDots = document.querySelectorAll('.letter-nav-dot');
  const letterPaper = document.getElementById('letterPaper');

  if (!letterPaper) return;

  // Click navigation dots to scroll to paragraph
  navDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      const targetId = dot.getAttribute('data-target');
      const targetParagraph = document.getElementById(targetId);

      if (targetParagraph) {
        targetParagraph.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start'
        });

        // Update active dot
        updateActiveNavDot(index);
      }
    });
  });

  // Update active dot based on scroll position
  letterPaper.addEventListener('scroll', () => {
    updateActiveNavDotOnScroll();
  });
}

function updateActiveNavDot(index) {
  const navDots = document.querySelectorAll('.letter-nav-dot');
  navDots.forEach((dot, i) => {
    if (i === index) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

function updateActiveNavDotOnScroll() {
  const letterPaper = document.getElementById('letterPaper');
  const paragraphs = document.querySelectorAll('.letter-paragraph');
  const navDots = document.querySelectorAll('.letter-nav-dot');

  if (!letterPaper) return;

  let activeIndex = 0;
  const scrollTop = letterPaper.scrollTop;
  const containerTop = letterPaper.offsetTop;

  paragraphs.forEach((paragraph, index) => {
    const paragraphTop = paragraph.offsetTop - containerTop;
    if (scrollTop >= paragraphTop - 100) {
      activeIndex = index;
    }
  });

  updateActiveNavDot(activeIndex);
}

function resetLetterNavigation() {
  const navDots = document.querySelectorAll('.letter-nav-dot');
  navDots.forEach(dot => dot.classList.remove('active'));
}

// ==================== NAME PERSONALIZATION ====================

function updateLetterName() {
  const storedName = localStorage.getItem('loverName');
  const letterNameElement = document.getElementById('letterName');
  const envelopeNameElement = document.getElementById('envelopeName');

  if (storedName) {
    if (letterNameElement) letterNameElement.textContent = storedName;
    if (envelopeNameElement) envelopeNameElement.textContent = storedName;
  }
}

function setCurrentDate() {
  const dateElement = document.getElementById('currentDate');
  if (dateElement) {
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = today.toLocaleDateString('en-US', options);
  }
}

// ==================== BACKGROUND MUSIC ====================

function initializeMusic() {
  const musicToggle = document.getElementById('musicToggle');
  const musicControl = document.getElementById('musicControl');

  if (!musicToggle) return;

  musicToggle.addEventListener('click', toggleMusic);

  // Show music control after section loads
  setTimeout(() => {
    if (musicControl) {
      musicControl.classList.add('visible');
    }
  }, 1000);
}

function toggleMusic() {
  musicEnabled = !musicEnabled;
  const musicIcon = document.querySelector('.music-icon');
  const audio = document.getElementById('backgroundMusic');

  if (musicEnabled) {
    if (musicIcon) {
      musicIcon.classList.remove('paused');
      musicIcon.classList.add('playing');
    }
    if (envelopeOpened && audio) {
      playBackgroundMusic();
    }
  } else {
    if (musicIcon) {
      musicIcon.classList.remove('playing');
      musicIcon.classList.add('paused');
    }
    pauseBackgroundMusic();
  }
}

function playBackgroundMusic() {
  const audio = document.getElementById('backgroundMusic');
  if (audio && musicEnabled) {
    audio.volume = 0;
    audio.play().then(() => {
      fadeInAudio(audio, LETTER_CONFIG.musicFadeInDuration);
    }).catch(error => {
      console.log('Audio playback failed:', error);
    });
  }
}

function pauseBackgroundMusic() {
  const audio = document.getElementById('backgroundMusic');
  if (audio) {
    fadeOutAudio(audio, 1000, () => {
      audio.pause();
    });
  }
}

function fadeInAudio(audio, duration) {
  const steps = 20;
  const stepDuration = duration / steps;
  const volumeIncrement = 0.3 / steps;

  let currentStep = 0;
  const fadeInterval = setInterval(() => {
    if (currentStep < steps && musicEnabled) {
      audio.volume = Math.min(audio.volume + volumeIncrement, 0.3);
      currentStep++;
    } else {
      clearInterval(fadeInterval);
    }
  }, stepDuration);
}

function fadeOutAudio(audio, duration, callback) {
  const steps = 20;
  const stepDuration = duration / steps;
  const volumeDecrement = audio.volume / steps;

  let currentStep = 0;
  const fadeInterval = setInterval(() => {
    if (currentStep < steps) {
      audio.volume = Math.max(audio.volume - volumeDecrement, 0);
      currentStep++;
    } else {
      clearInterval(fadeInterval);
      if (callback) callback();
    }
  }, stepDuration);
}

// ==================== SCROLL TRIGGER ====================

const section3Observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.3
});

document.addEventListener('DOMContentLoaded', () => {
  const envelopeContainer = document.querySelector('.love-letter .envelope-container');
  const musicControl = document.querySelector('.love-letter .music-control');

  if (envelopeContainer) section3Observer.observe(envelopeContainer);
  if (musicControl) section3Observer.observe(musicControl);
});

// ==================== EASTER EGGS ====================

let clickCount = 0;
let clickTimer = null;

document.getElementById('envelope')?.addEventListener('click', () => {
  clickCount++;

  if (clickCount === 1) {
    clickTimer = setTimeout(() => {
      clickCount = 0;
    }, 300);
  } else if (clickCount === 2) {
    clearTimeout(clickTimer);
    clickCount = 0;

    if (envelopeOpened) {
      createExtraHearts();
    }
  }
});

function createExtraHearts() {
  const container = document.querySelector('.envelope-wrapper');
  const hearts = ['💕', '💖', '💝', '💗', '✨'];

  for (let i = 0; i < 10; i++) {
    const heart = document.createElement('span');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.position = 'absolute';
    heart.style.fontSize = '2rem';
    heart.style.left = '50%';
    heart.style.top = '50%';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1000';
    heart.style.animation = `burstOut 2s ease-out forwards ${i * 0.1}s`;

    const x = (Math.random() - 0.5) * 200;
    const y = -Math.random() * 200;
    heart.style.setProperty('--burst-x', `${x}px`);
    heart.style.setProperty('--burst-y', `${y}px`);

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 2000 + (i * 100));
  }
}

// Console Message
console.log('%c💌 Section 3: Love Letter Loaded (Opens Downward!)', 'font-size: 16px; color: #ff5e9c;');
console.log('%c✨ Click navigation dots on the letter to jump between paragraphs!', 'font-size: 12px; color: #ffc2d6;');
console.log('%c💝 Double-click the opened envelope for a surprise!', 'font-size: 12px; color: #ffc2d6;');
let firstClickDone = false;

function handleFirstClick() {
  if (!firstClickDone) {
    firstClickDone = true;
    
    // Start playing background music
    const audio = document.getElementById('backgroundMusic');
    if (audio) {
      audio.volume = 0.3;
      audio.play().then(() => {
        console.log('🎵 Music started!');
        musicEnabled = true;
        
        // Update music toggle button UI
        const musicIcon = document.querySelector('.music-icon');
        if (musicIcon) {
          musicIcon.classList.add('playing');
          musicIcon.classList.remove('paused');
        }
      }).catch(error => {
        console.log('Music autoplay blocked:', error);
      });
    }
    
    // Remove the event listener after first click
    document.removeEventListener('click', handleFirstClick);
  }
}

// Add click listener to entire document
document.addEventListener('click', handleFirstClick);

console.log('%c🎵 Music will autoplay on first click anywhere!', 'font-size: 14px; color: #ff5e9c;');