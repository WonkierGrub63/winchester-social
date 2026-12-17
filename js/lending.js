// Winchester Community Centre - Digital Lending Library (Borrow. Share. Reuse.)
import { lendingItemsData } from './data.js';
import { getIcon } from './icons.js';

let lendingCategory = 'All';
let lendingSearch = '';
let onlyAvailableLending = false;

const LENDING_CATEGORIES = [
  "All",
  "Tools and DIY",
  "Gardening Equipment",
  "Arts and Crafts",
  "Sports Equipment",
  "Books",
  "Educational Materials"
];

let activeReservationItem = null;

export function initLendingPage() {
  renderLendingCategories();
  renderLendingCatalog();
  setupLendingSearch();
}

export function renderLendingCategories() {
  const container = document.getElementById('lendingCategoryFilters');
  if (!container) return;

  container.innerHTML = LENDING_CATEGORIES.map(cat => {
    const isActive = lendingCategory === cat;
    const count = cat === 'All' 
      ? lendingItemsData.length 
      : lendingItemsData.filter(i => i.category === cat).length;

    return `
      <button 
        type="button" 
        class="badge ${isActive ? 'badge-forest' : 'badge-cream'} lending-cat-btn" 
        data-cat="${cat}"
        style="padding: 0.5rem 1rem; cursor: pointer; border: 1.5px solid ${isActive ? 'var(--color-forest)' : 'var(--color-border)'}; font-size: 0.88rem; transition: var(--transition-smooth);"
      >
        ${cat} (${count})
      </button>
    `;
  }).join('');

  container.querySelectorAll('.lending-cat-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      lendingCategory = e.currentTarget.getAttribute('data-cat');
      renderLendingCategories();
      renderLendingCatalog();
    });
  });
}

export function setupLendingSearch() {
  const searchInput = document.getElementById('lendingSearchInput');
  searchInput?.addEventListener('input', (e) => {
    lendingSearch = e.target.value.toLowerCase().trim();
    renderLendingCatalog();
  });

  const availableCheckbox = document.getElementById('lendingAvailableOnly');
  availableCheckbox?.addEventListener('change', (e) => {
    onlyAvailableLending = e.target.checked;
    renderLendingCatalog();
  });
}

export function renderLendingCatalog() {
  const container = document.getElementById('lendingCatalogGrid');
  const countEl = document.getElementById('lendingResultsCount');
  if (!container) return;

  const filtered = lendingItemsData.filter(item => {
    if (lendingCategory !== 'All' && item.category !== lendingCategory) return false;
    if (onlyAvailableLending && !item.available) return false;
    if (lendingSearch) {
      const matchName = item.name.toLowerCase().includes(lendingSearch);
      const matchDesc = item.description.toLowerCase().includes(lendingSearch);
      const matchCat = item.category.toLowerCase().includes(lendingSearch);
      if (!matchName && !matchDesc && !matchCat) return false;
    }
    return true;
  });

  if (countEl) {
    countEl.innerHTML = `Showing <strong>${filtered.length}</strong> shared resources`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1px dashed var(--color-border);">
        <div style="width: 50px; height: 50px; border-radius: 9999px; background-color: var(--color-cream); display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; color: var(--color-charcoal-muted);">
          ${getIcon('tool', 'w-6 h-6', 24)}
        </div>
        <h4 style="font-family: var(--font-heading); font-size: 1.3rem; margin-bottom: 0.5rem;">No library resources found</h4>
        <p style="color: var(--color-charcoal-muted); font-size: 0.95rem; margin-bottom: 1.5rem;">Try relaxing your search terms or clearing category filters.</p>
        <button type="button" class="btn btn-forest" onclick="window.WCC.resetLendingFilters()">Show All Resources</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const isAvail = item.available;
    return `
      <article class="card" style="display: flex; flex-direction: column; height: 100%;">
        <div style="position: relative; height: 200px; overflow: hidden;">
          <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;" loading="lazy" />
          <span class="badge badge-cream" style="position: absolute; top: 12px; left: 12px;">${item.category}</span>
          <span class="badge ${isAvail ? 'badge-forest' : 'badge-terracotta'}" style="position: absolute; top: 12px; right: 12px;">
            ${item.status}
          </span>
        </div>

        <div style="padding: 1.35rem; display: flex; flex-direction: column; flex-grow: 1;">
          <h3 style="font-family: var(--font-heading); font-size: 1.3rem; line-height: 1.25; margin-bottom: 0.5rem; color: var(--color-forest-dark);">
            ${item.name}
          </h3>

          <p style="font-size: 0.9rem; color: var(--color-charcoal-muted); margin-bottom: 1rem; flex-grow: 1; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
            ${item.description}
          </p>

          <div style="background-color: var(--color-offwhite); border-radius: var(--radius-sm); padding: 0.75rem 0.9rem; margin-bottom: 1.25rem; font-size: 0.82rem; border: 1px solid var(--color-border); display: flex; flex-direction: column; gap: 0.35rem;">
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--color-charcoal-muted);">Loan Duration:</span>
              <strong style="color: var(--color-forest);">${item.loanDuration}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--color-charcoal-muted);">Condition:</span>
              <span style="font-weight: 600;">${item.condition}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--color-charcoal-muted);">Storage:</span>
              <span>${item.location}</span>
            </div>
          </div>

          <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.65rem; padding-top: 0.85rem; border-top: 1px solid var(--color-border);">
            <span style="font-size: 0.84rem; font-weight: 600; color: var(--color-forest);">
              Free with Resident ID
            </span>
            <button 
              type="button" 
              class="btn ${isAvail ? 'btn-terracotta' : 'btn-cream'} btn-sm btn-reserve-resource" 
              data-item-id="${item.id}"
              ${isAvail ? '' : 'disabled'}
            >
              ${isAvail ? 'Reserve Item' : 'Join Waitlist'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  container.querySelectorAll('.btn-reserve-resource').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-item-id');
      const item = lendingItemsData.find(i => i.id === id);
      if (item && item.available) {
        openReserveModal(item);
      }
    });
  });
}

export function openReserveModal(item) {
  activeReservationItem = item;
  const modal = document.getElementById('reserveResourceModal');
  const bodyEl = document.getElementById('reserveResourceModalBody');
  if (!modal || !bodyEl) return;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  bodyEl.innerHTML = `
    <div style="display: flex; gap: 1rem; align-items: center; padding-bottom: 1.25rem; border-bottom: 1px solid var(--color-border); margin-bottom: 1.25rem;">
      <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: var(--radius-sm);" />
      <div>
        <span class="badge badge-forest" style="margin-bottom: 0.35rem;">Click & Collect</span>
        <h3 style="font-family: var(--font-heading); font-size: 1.25rem; color: var(--color-forest-dark); margin: 0 0 0.2rem 0;">${item.name}</h3>
        <p style="font-size: 0.85rem; margin: 0;">${item.loanDuration} • Pick up from ${item.location}</p>
      </div>
    </div>

    <form id="reserveItemForm">
      <div class="form-group">
        <label class="form-label">Preferred Collection Date</label>
        <input type="date" id="pickupDate" class="form-input" required min="${tomorrowStr}" value="${tomorrowStr}" />
      </div>

      <div class="form-group">
        <label class="form-label">Pickup Time Slot at St Clement's Front Desk</label>
        <select id="pickupTimeSlot" class="form-select" required>
          <option value="Morning (09:00 - 12:00)">Morning (09:00 - 12:00)</option>
          <option value="Afternoon (13:00 - 16:00)" selected>Afternoon (13:00 - 16:00)</option>
          <option value="Evening (17:00 - 19:30)">Evening (17:00 - 19:30)</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label">Borrower Name *</label>
        <input type="text" id="borrowerName" class="form-input" required placeholder="e.g. Thomas Wright" />
      </div>

      <div class="form-group">
        <label class="form-label">Email Address *</label>
        <input type="email" id="borrowerEmail" class="form-input" required placeholder="e.g. t.wright@hants.co.uk" />
      </div>

      <div class="form-group">
        <label class="form-label">Winchester Library Card, Student No., or Resident Postcode</label>
        <input type="text" id="borrowerIdCard" class="form-input" required placeholder="e.g. WIN-88412 or SO23 8HN" />
      </div>

      <div style="background-color: var(--color-cream); border-radius: var(--radius-sm); padding: 0.85rem 1rem; font-size: 0.85rem; border: 1px solid var(--color-border); margin-bottom: 1.5rem;">
        <strong>Borrowing Policy:</strong>
        <p style="margin-top: 0.2rem;">All items are loaned free of charge for community use. Please return clean and intact on or before your due date. First time borrowers simply show one form of photo ID or local address upon collection.</p>
      </div>

      <div class="modal-actions-row justify-end">
        <button type="button" class="btn btn-cream" onclick="window.WCC.closeReserveModal()">Cancel</button>
        <button type="submit" class="btn btn-terracotta">
          ${getIcon('check', 'w-4 h-4', 16)} Confirm Reservation
        </button>
      </div>
    </form>
  `;

  document.getElementById('reserveItemForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const borrowerName = document.getElementById('borrowerName').value.trim();
    const pickupDate = document.getElementById('pickupDate').value;
    const timeSlot = document.getElementById('pickupTimeSlot').value;
    const refCode = 'LEND-' + Math.floor(1000 + Math.random() * 9000);

    // Update item status in mock data
    item.available = false;
    item.status = `Reserved for ${borrowerName.split(' ')[0]}`;

    closeReserveModal();
    renderLendingCatalog();
    renderLendingCategories();

    window.WCC.showToast(`Item reserved! Ref: ${refCode}. Ready for pickup on ${pickupDate} (${timeSlot})`, 'success');
  });

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

export function closeReserveModal() {
  const modal = document.getElementById('reserveResourceModal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}
