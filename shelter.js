/* ============================================
   FurEver Care — Shelter Portal JS v4
   Professional, image-rich, no-emoji design
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const userName = FurEverApp.firstName || 'Shelter';
  document.querySelectorAll('.user-name-display').forEach(el => el.textContent = userName);

  loadPets();
  loadStories();
  loadEvents();
});

async function loadPets() {
  const gallery = document.getElementById('pets-gallery');
  const search = document.getElementById('pet-search');
  const filterType = document.getElementById('filter-type');
  const filterAge = document.getElementById('filter-age');
  const filterBreed = document.getElementById('filter-breed');
  const filterLocation = document.getElementById('filter-location');
  if (!gallery) return;

  try {
    const res = await fetch('../js/data/pets.json');
    const pets = await res.json();
    let filtered = [...pets];

    const types = [...new Set(pets.map(p => p.type))];
    const ages = [...new Set(pets.map(p => p.age))];
    const breeds = [...new Set(pets.map(p => p.breed))];
    const locations = [...new Set(pets.map(p => p.location))];

    types.forEach(t => filterType.innerHTML += `<option value="${t}">${t}</option>`);
    ages.forEach(a => filterAge.innerHTML += `<option value="${a}">${a}</option>`);
    breeds.forEach(b => filterBreed.innerHTML += `<option value="${b}">${b}</option>`);
    locations.forEach(l => filterLocation.innerHTML += `<option value="${l}">${l}</option>`);

    function render(items) {
      if (items.length === 0) {
        gallery.innerHTML = `
          <div class="shelter-empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <p>No pets match your filters.</p>
          </div>`;
        return;
      }
      gallery.innerHTML = items.map(p => `
        <div class="shelter-pet-card">
          <div class="shelter-pet-img-wrap">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
            <span class="shelter-pet-badge">${p.type}</span>
          </div>
          <div class="shelter-pet-body">
            <h4>${p.name}</h4>
            <div class="shelter-pet-breed">${p.breed} &bull; ${p.age}</div>
            <div class="shelter-pet-tags">
              <span class="shelter-pet-tag">${p.gender}</span>
              <span class="shelter-pet-tag">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                ${p.location}
              </span>
            </div>
            <p class="shelter-pet-desc">${p.description}</p>
            <div class="shelter-pet-actions">
              <a href="contact.html" class="btn btn-primary btn-sm">Adopt Me</a>
              <a href="contact.html" class="btn btn-outline btn-sm">Contact</a>
            </div>
          </div>
        </div>
      `).join('');
    }

    function filterAndSort() {
      const q = search?.value.toLowerCase() || '';
      const type = filterType?.value || '';
      const age = filterAge?.value || '';
      const breed = filterBreed?.value || '';
      const loc = filterLocation?.value || '';
      filtered = pets.filter(p => {
        const matchQ = p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
        const matchType = !type || p.type === type;
        const matchAge = !age || p.age === age;
        const matchBreed = !breed || p.breed === breed;
        const matchLoc = !loc || p.location === loc;
        return matchQ && matchType && matchAge && matchBreed && matchLoc;
      });
      render(filtered);
    }

    render(pets);
    search?.addEventListener('input', filterAndSort);
    filterType?.addEventListener('change', filterAndSort);
    filterAge?.addEventListener('change', filterAndSort);
    filterBreed?.addEventListener('change', filterAndSort);
    filterLocation?.addEventListener('change', filterAndSort);
  } catch {
    gallery.innerHTML = '<p style="text-align:center;color:var(--ink-muted);">Unable to load pets.</p>';
  }
}

async function loadStories() {
  const container = document.getElementById('stories-grid');
  if (!container) return;
  try {
    const res = await fetch('../js/data/stories.json');
    const stories = await res.json();
    container.innerHTML = stories.map(s => `
      <div class="shelter-story-card">
        <div class="shelter-story-img-wrap">
          <img src="${s.image}" alt="${s.petName}" loading="lazy">
          <div class="shelter-story-heart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
          </div>
        </div>
        <div class="shelter-story-body">
          <div class="shelter-story-pet">
            <span class="shelter-story-pet-name">${s.petName}</span>
            <span class="shelter-story-pet-type">${s.type}</span>
          </div>
          <p class="shelter-story-quote">${s.story}</p>
          <div class="shelter-story-footer">
            <div class="shelter-story-owner">
              <div class="shelter-story-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <span class="shelter-story-name">${s.adoptedBy}</span>
            </div>
            <span class="shelter-story-date">${s.date}</span>
          </div>
        </div>
      </div>
    `).join('');
  } catch {
    container.innerHTML = '<p style="color:var(--ink-muted);">Unable to load stories.</p>';
  }
}

async function loadEvents() {
  const grid = document.getElementById('events-grid');
  if (!grid) return;
  try {
    const res = await fetch('../js/data/events.json');
    const events = await res.json();

    function getEventTypeId(type) {
      const map = {
        'Adoption Drive': 'adoption',
        'Vaccination': 'vaccination',
        'Workshop': 'workshop',
        'Fair': 'fair',
        'Health': 'health'
      };
      return map[type] || 'adoption';
    }

    function parseDate(dateStr) {
      const months = {
        'January': 'Jan', 'February': 'Feb', 'March': 'Mar', 'April': 'Apr',
        'May': 'May', 'June': 'Jun', 'July': 'Jul', 'August': 'Aug',
        'September': 'Sep', 'October': 'Oct', 'November': 'Nov', 'December': 'Dec'
      };
      const parts = dateStr.split(' ');
      const month = months[parts[0]] || parts[0];
      const day = parts[1]?.replace(/[^0-9]/g, '') || '';
      return { month, day };
    }

    grid.innerHTML = events.map(e => {
      const dateInfo = parseDate(e.date);
      return `
        <div class="shelter-event-card">
          <div class="shelter-event-img-wrap">
            <img src="${e.image}" alt="${e.name}" loading="lazy">
            <div class="shelter-event-date-badge">
              <span class="shelter-event-date-month">${dateInfo.month}</span>
              <span class="shelter-event-date-day">${dateInfo.day}</span>
            </div>
            <span class="shelter-event-type-badge shelter-event-type-${getEventTypeId(e.type)}">${e.type}</span>
          </div>
          <div class="shelter-event-body">
            <h4>${e.name}</h4>
            <p>${e.description}</p>
            <div class="shelter-event-meta">
              <div class="shelter-event-meta-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                ${e.date}
              </div>
              <div class="shelter-event-meta-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                ${e.location}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  } catch {
    grid.innerHTML = '<p style="color:var(--ink-muted);">Unable to load events.</p>';
  }
}
