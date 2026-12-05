/* ============================================
   FurEver Care — Veterinarian Portal JS v4
   Professional, rich UI, no-emoji design
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const userName = FurEverApp.firstName || 'Doctor';
  document.querySelectorAll('.user-name-display').forEach(el => el.textContent = userName);

  const vetForm = document.getElementById('vet-form');
  const vetDisplay = document.getElementById('vet-profile-display');
  const vetWrapper = document.getElementById('vet-form-wrapper');

  if (vetForm) {
    const saved = sessionStorage.getItem('furever_vet_data');
    if (saved) {
      const data = JSON.parse(saved);
      vetForm.elements['vet-name'].value = data.name || '';
      vetForm.elements['specialization'].value = data.specialization || '';
      vetForm.elements['vet-contact'].value = data.contact || '';
      showVetProfile(data);
    }

    vetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = {
        name: vetForm.elements['vet-name'].value.trim(),
        specialization: vetForm.elements['specialization'].value.trim(),
        contact: vetForm.elements['vet-contact'].value.trim()
      };
      if (!data.name) return;
      sessionStorage.setItem('furever_vet_data', JSON.stringify(data));
      showVetProfile(data);
    });
  }

  function showVetProfile(data) {
    if (!vetDisplay) return;
    vetDisplay.innerHTML = `
      <div class="vet-profile-display">
        <div class="vet-display-left">
          <div class="vet-profile-avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div class="vet-profile-name">Dr. ${data.name}</div>
          <div class="vet-profile-spec">${data.specialization || 'General Veterinary Medicine'}</div>
          <div class="vet-profile-stats">
            <div class="vet-stat">
              <div class="vet-stat-num">5</div>
              <div class="vet-stat-label">Cases</div>
            </div>
            <div class="vet-stat">
              <div class="vet-stat-num">12</div>
              <div class="vet-stat-label">Patients</div>
            </div>
          </div>
        </div>
        <div class="vet-display-right">
          <h3>Professional Information</h3>
          <div class="vet-display-info">
            <div class="vet-display-item">
              <label>Full Name</label>
              <span>Dr. ${data.name}</span>
            </div>
            <div class="vet-display-item">
              <label>Specialization</label>
              <span>${data.specialization || 'General Veterinary Medicine'}</span>
            </div>
            <div class="vet-display-item">
              <label>Contact</label>
              <span>${data.contact || 'Not provided'}</span>
            </div>
            <div class="vet-display-item">
              <label>Status</label>
              <span style="color:#2D9B5A;">Active</span>
            </div>
          </div>
          <div class="vet-form-actions" style="margin-top:var(--sp-6);">
            <button type="button" class="btn btn-outline btn-lg" onclick="editVetProfile()">Edit Profile</button>
          </div>
        </div>
      </div>
    `;
    if (vetWrapper) vetWrapper.style.display = 'none';
    vetDisplay.style.display = 'block';
  }

  loadAppointments();
  loadMedicalCases();
});

function editVetProfile() {
  const vetWrapper = document.getElementById('vet-form-wrapper');
  const vetDisplay = document.getElementById('vet-profile-display');
  if (vetWrapper) vetWrapper.style.display = 'block';
  if (vetDisplay) vetDisplay.style.display = 'none';
}

async function loadAppointments() {
  const grid = document.getElementById('slots-grid');
  if (!grid) return;
  try {
    const res = await fetch('../js/data/appointments.json');
    const data = await res.json();
    const slots = data.slots || data;
    grid.innerHTML = slots.map(s => `
      <div class="vet-slot-card ${s.status}">
        <div class="vet-slot-time">${s.time}</div>
        <div class="vet-slot-info">
          <div class="vet-slot-vet">${s.veterinarian}</div>
        </div>
        <span class="vet-slot-status ${s.status}">${s.status === 'available' ? 'Available' : 'Booked'}</span>
      </div>
    `).join('');
  } catch {
    grid.innerHTML = '<p style="color:var(--ink-muted);">Unable to load appointments.</p>';
  }
}

async function loadMedicalCases() {
  const container = document.getElementById('medical-cases');
  if (!container) return;
  try {
    const res = await fetch('../js/data/medical-cases.json');
    const cases = await res.json();

    function getStatusClass(status) {
      const map = { 'Ongoing': 'ongoing', 'Resolved': 'resolved', 'Recovered': 'recovered' };
      return map[status] || 'ongoing';
    }

    function getSpeciesIcon(species) {
      if (species === 'Dog') {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 2.344-2.5M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5M8 14v.5M15.5 14v.5M11.75 16.25c.75.5 2 .5 2.75 0M4.42 11.247c-1.046-.396-1.046-2.186 0-2.583.978-.366 2.266.194 2.662 1.254.396-1.06 1.68-1.62 2.662-1.254 1.046.397 1.046 2.187 0 2.583-.978.366-2.266-.194-2.662-1.254zm15.16 0c1.046-.396 1.046-2.186 0-2.583-.978-.366-2.266.194-2.662 1.254-.396-1.06-1.68-1.62-2.662-1.254-1.046.397-1.046 2.187 0 2.583.978.366 2.266-.194 2.662-1.254z"/></svg>';
      }
      if (species === 'Cat') {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 5c-1.5-3-5.5-3.5-7 0 0 0-2 3-2 7 0 3 2 5 4 6l1 1h6l1-1c2-1 4-3 4-6 0-4-2-7-2-7-1.5-3.5-5.5-3-7 0z"/><path d="M9 14c.5.5 1.5 1 3 1s2.5-.5 3-1"/><circle cx="9" cy="11" r="0.5" fill="currentColor"/><circle cx="15" cy="11" r="0.5" fill="currentColor"/></svg>';
      }
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 9.5m-2.5 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M9 5.5m-2.5 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M15 5.5m-2.5 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M19.5 9.5m-2.5 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M17.34 14.86c-.87-1.02-1.6-1.89-2.48-2.91-.46-.54-1.05-1.08-1.75-1.32-.11-.04-.22-.07-.33-.09-.25-.04-.52-.04-.78-.04s-.53 0-.79.05c-.11.02-.22.05-.33.09-.7.24-1.28.78-1.75 1.32-.87 1.02-1.6 1.89-2.48 2.91-1.31 1.31-2.92 2.76-2.62 4.79.29 1.02 1.02 2.03 2.33 2.32.73.15 3.06-.44 5.54-.44h.18c2.48 0 4.81.58 5.54.44 1.31-.29 2.04-1.31 2.33-2.32.31-2.04-1.3-3.49-2.61-4.8z"/></svg>';
    }

    container.innerHTML = cases.map(c => `
      <div class="vet-case-card">
        <div class="vet-case-header">
          <div class="vet-case-avatar">
            ${c.image ? `<img src="${c.image}" alt="${c.petName}">` : getSpeciesIcon(c.species)}
          </div>
          <div class="vet-case-title">
            <h4>${c.petName}</h4>
            <p>${c.breed} &bull; ${c.age} &bull; ${c.owner}</p>
          </div>
          <span class="vet-case-id">${c.id}</span>
        </div>
        <div class="vet-case-body">
          <div class="vet-case-grid">
            <div class="vet-case-field">
              <label>Diagnosis</label>
              <span>${c.diagnosis}</span>
            </div>
            <div class="vet-case-field">
              <label>Status</label>
              <span><span class="vet-status-badge vet-status-${getStatusClass(c.status)}">${c.status}</span></span>
            </div>
            <div class="vet-case-field">
              <label>Date</label>
              <span>${c.date}</span>
            </div>
            <div class="vet-case-field">
              <label>Veterinarian</label>
              <span>${c.veterinarian}</span>
            </div>
            <div class="vet-case-field full">
              <label>Treatment</label>
              <span>${c.treatment}</span>
            </div>
          </div>
          ${c.notes ? `
          <div class="vet-case-notes">
            <label>Clinical Notes</label>
            <p>${c.notes}</p>
          </div>
          ` : ''}
        </div>
      </div>
    `).join('');
  } catch {
    container.innerHTML = '<p style="color:var(--ink-muted);">Unable to load medical cases.</p>';
  }
}
