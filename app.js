/* ============================================
   FurEver Care — Global App JS v3 Premium
   ============================================ */

const FurEverApp = {
  firstName: sessionStorage.getItem('furever_first_name') || '',
  role: sessionStorage.getItem('furever_role') || '',
};

document.addEventListener('DOMContentLoaded', () => {
  initClock();
  initLocation();
  initTicker();
  initVisitorCounter();
  initNavbar();
  initScrollAnimations();
  restoreUser();
  initBodyFade();
});

function initBodyFade() {
  document.body.style.opacity = '1';
  document.body.style.transition = 'opacity 0.3s ease';
}

function initClock() {
  const update = () => {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    document.querySelectorAll('#live-clock').forEach(el => el.textContent = time);
  };
  update();
  setInterval(update, 1000);
}

function initLocation() {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`);
        const data = await res.json();
        const city = data.address.city || data.address.town || data.address.village || '';
        const country = data.address.country || '';
        const text = city ? `${city}, ${country}` : country;
        document.querySelectorAll('#ticker-location').forEach(el => el.textContent = text);
      } catch {
        document.querySelectorAll('#ticker-location').forEach(el => el.textContent = 'Location unavailable');
      }
    },
    () => {
      document.querySelectorAll('#ticker-location').forEach(el => el.textContent = 'Location access denied');
    },
    { timeout: 5000 }
  );
}

function initTicker() {
  const el = document.querySelector('.ticker-content');
  if (!el) return;
  el.innerHTML += el.innerHTML;
}

function initVisitorCounter() {
  const key = 'furever_visitors';
  let count = parseInt(localStorage.getItem(key) || '0', 10);
  if (!sessionStorage.getItem('furever_visited')) {
    count++;
    localStorage.setItem(key, count);
    sessionStorage.setItem('furever_visited', '1');
  }
  document.querySelectorAll('#visitor-count').forEach(el => el.textContent = count.toLocaleString());
}

function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.navbar-nav');
  const overlay = document.querySelector('.nav-overlay');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      nav.classList.toggle('active');
      overlay.classList.toggle('active');
      document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  document.querySelectorAll('.navbar-nav a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

function restoreUser() {
  if (FurEverApp.firstName) {
    document.querySelectorAll('.user-name-display, .user-name').forEach(el => {
      el.textContent = FurEverApp.firstName;
    });
  }
}
