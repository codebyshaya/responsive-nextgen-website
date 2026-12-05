/* ============================================
   FurEver Care — Pet Owner Portal JS v4
   Redesigned — no emojis, image-rich cards
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const userName = FurEverApp.firstName || 'Friend';
  let petName = sessionStorage.getItem('furever_pet_name') || '';

  document.querySelectorAll('.user-name-display').forEach(el => el.textContent = userName);

  const petForm = document.getElementById('pet-form');
  const petDisplay = document.getElementById('pet-profile-display');
  const petWelcome = document.getElementById('pet-welcome');

  if (petForm) {
    const saved = sessionStorage.getItem('furever_pet_data');
    if (saved) {
      const data = JSON.parse(saved);
      Object.keys(data).forEach(key => {
        if (petForm.elements[key]) petForm.elements[key].value = data[key];
      });
      showPetProfile(data);
    }

    petForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = {
        name: petForm.petName.value.trim(),
        species: petForm.species.value,
        breed: petForm.breed.value.trim(),
        age: petForm.age.value.trim(),
        vaccination: petForm.vaccination.value.trim(),
        otherInfo: petForm.otherInfo.value.trim()
      };
      if (!data.name) return;
      sessionStorage.setItem('furever_pet_data', JSON.stringify(data));
      sessionStorage.setItem('furever_pet_name', data.name);
      petName = data.name;
      showPetProfile(data);
    });
  }

  function showPetProfile(data) {
    if (!petDisplay) return;
    const speciesImages = {
      Dog: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop',
      Cat: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=200&h=200&fit=crop',
      Rabbit: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=200&h=200&fit=crop',
      Bird: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=200&h=200&fit=crop'
    };
    const img = speciesImages[data.species] || speciesImages.Dog;
    petDisplay.innerHTML = `
      <div class="po-welcome-banner">
        <img src="${img}" alt="${data.name}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:3px solid white;box-shadow:var(--shadow-md);margin:0 auto var(--sp-4);display:block;">
        <h2>Welcome, ${userName} & ${data.name}</h2>
        <p>Here's everything you need for ${data.name}'s care</p>
      </div>
      <div class="grid-3" style="margin-top:1.5rem;">
        <div class="po-info-card">
          <h4>Basic Info</h4>
          <p><strong>Species:</strong> ${data.species || '—'}</p>
          <p><strong>Breed:</strong> ${data.breed || '—'}</p>
          <p><strong>Age:</strong> ${data.age || '—'}</p>
        </div>
        <div class="po-info-card">
          <h4>Vaccination</h4>
          <p>${data.vaccination || 'No vaccination info provided yet.'}</p>
        </div>
        <div class="po-info-card">
          <h4>Additional Info</h4>
          <p>${data.otherInfo || 'No additional info provided yet.'}</p>
        </div>
      </div>
    `;
    if (petWelcome) petWelcome.style.display = 'none';
    petDisplay.style.display = 'block';
  }

  loadProducts();
  loadEmergencyContacts();
});

async function loadProducts() {
  const grid = document.getElementById('products-grid');
  const search = document.getElementById('product-search');
  const catFilter = document.getElementById('product-category');
  const sort = document.getElementById('product-sort');
  if (!grid) return;

  try {
    const res = await fetch('../js/data/products.json');
    const products = await res.json();
    let filtered = [...products];

    function render(items) {
      grid.innerHTML = items.map(p => `
        <div class="po-product-card fade-in visible">
          <div class="po-product-img-wrap">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
            <span class="po-product-category">${p.category}</span>
          </div>
          <div class="po-product-body">
            <h4>${p.name}</h4>
            <p>${p.description}</p>
            <div class="po-product-footer">
              <span class="po-product-price">$${p.price.toFixed(2)}</span>
              <button class="btn btn-primary btn-sm" onclick="alert('Buy Now is for display purposes only.')">Buy Now</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    function filterAndSort() {
      const q = search?.value.toLowerCase() || '';
      const cat = catFilter?.value || '';
      const s = sort?.value || '';
      filtered = products.filter(p => {
        const matchQ = p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
        const matchCat = !cat || p.category === cat;
        return matchQ && matchCat;
      });
      if (s === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      else if (s === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      else if (s === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
      render(filtered);
    }

    render(products);
    search?.addEventListener('input', filterAndSort);
    catFilter?.addEventListener('change', filterAndSort);
    sort?.addEventListener('change', filterAndSort);
  } catch {
    grid.innerHTML = '<p style="text-align:center;color:var(--ink-muted);grid-column:1/-1;">Unable to load products.</p>';
  }
}

async function loadEmergencyContacts() {
  const container = document.getElementById('emergency-contacts');
  if (!container) return;
  try {
    const res = await fetch('../js/data/emergency.json');
    const contacts = await res.json();
    container.innerHTML = contacts.map(c => `
      <div class="emg-contact-card">
        <div class="emg-contact-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
        </div>
        <div class="emg-contact-body">
          <h4>${c.name}</h4>
          <p>${c.description}</p>
          <div class="emg-contact-phone">${c.phone}</div>
        </div>
      </div>
    `).join('');
  } catch {
    container.innerHTML = '<p style="color:var(--ink-muted);">Unable to load emergency contacts.</p>';
  }
}