/* ============================================
   FurEver Care — Landing Page JS v3 Premium
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const nameInput = document.getElementById('name-input');
  const cards = document.querySelectorAll('.role-card');
  const continueBtn = document.getElementById('continue-btn');
  const errorMsg = document.getElementById('error-msg');

  let selectedRole = '';

  // Restore saved name
  if (FurEverApp.firstName && nameInput) {
    nameInput.value = FurEverApp.firstName;
  }

  // Role card selection
  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => {
        c.classList.remove('selected');
        c.setAttribute('aria-checked', 'false');
      });
      card.classList.add('selected');
      card.setAttribute('aria-checked', 'true');
      selectedRole = card.dataset.role;
      hideError();
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  // Continue button
  continueBtn.addEventListener('click', () => {
    const name = nameInput ? nameInput.value.trim() : '';

    if (!name) {
      showError('Please enter your name to continue');
      nameInput.focus();
      nameInput.style.borderColor = 'var(--danger)';
      setTimeout(() => { nameInput.style.borderColor = ''; }, 2000);
      return;
    }

    if (!selectedRole) {
      showError('Please select who you are to continue');
      return;
    }

    sessionStorage.setItem('furever_first_name', name);
    sessionStorage.setItem('furever_role', selectedRole);

    // Smooth transition
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';

    setTimeout(() => {
      const pages = {
        'pet-owner': 'pages/pet-owner.html',
        'veterinarian': 'pages/veterinarian.html',
        'animal-shelter': 'pages/shelter.html'
      };
      window.location.href = pages[selectedRole];
    }, 300);
  });

  // Enter key on name input
  if (nameInput) {
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        continueBtn.click();
      }
    });
  }

  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.remove('hidden');
    // Auto-hide after 4s
    setTimeout(() => { errorMsg.classList.add('hidden'); }, 4000);
  }

  function hideError() {
    errorMsg.classList.add('hidden');
  }

  // Features Carousel
  const fcTrack = document.querySelector('.fc-track');
  const fcPrev = document.querySelector('.fc-prev');
  const fcNext = document.querySelector('.fc-next');
  const fcDotsContainer = document.querySelector('.fc-dots');
  const fcSlides = document.querySelectorAll('.fc-slide');

  if (fcTrack && fcSlides.length) {
    let currentIndex = 0;
    const totalSlides = fcSlides.length;

    // Create dots
    fcSlides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('fc-dot');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      fcDotsContainer.appendChild(dot);
    });

    function getSlidesPerView() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function goToSlide(index) {
      const slidesPerView = getSlidesPerView();
      const maxIndex = Math.max(0, totalSlides - slidesPerView);
      currentIndex = Math.min(index, maxIndex);
      const slideWidth = fcSlides[0].getBoundingClientRect().width;
      const gap = parseInt(getComputedStyle(fcTrack).gap) || 20;
      fcTrack.scrollTo({ left: currentIndex * (slideWidth + gap), behavior: 'smooth' });
      updateDots();
    }

    function updateDots() {
      const dots = fcDotsContainer.querySelectorAll('.fc-dot');
      dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    }

    fcPrev.addEventListener('click', () => goToSlide(Math.max(0, currentIndex - 1)));
    fcNext.addEventListener('click', () => goToSlide(currentIndex + 1));

    // Update dots on scroll
    fcTrack.addEventListener('scroll', () => {
      const slideWidth = fcSlides[0].getBoundingClientRect().width;
      const gap = parseInt(getComputedStyle(fcTrack).gap) || 20;
      currentIndex = Math.round(fcTrack.scrollLeft / (slideWidth + gap));
      updateDots();
    });

    // Recalculate on resize
    window.addEventListener('resize', () => goToSlide(currentIndex));
  }
});
