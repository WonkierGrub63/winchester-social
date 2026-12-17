// Winchester Community Centre - Activities & Events Directory
import { activitiesData } from './data.js';
import { getIcon } from './icons.js';
import { openBookingModal } from './booking.js';

let filters = {
  search: '',
  price: 'All',
  category: 'All',
  ageGroup: 'All',
  onlyAvailable: false
};

export function initActivitiesPage() {
  renderFilterControls();
  renderActivitiesGrid();
}

export function renderFilterControls() {
  const filterContainer = document.getElementById('activitiesFilterBar');
  if (!filterContainer) return;

  filterContainer.innerHTML = `
    <div style="background-color: #FFFFFF; border-radius: var(--radius-md); padding: 1.25rem; border: 1px solid var(--color-border); box-shadow: var(--shadow-subtle); margin-bottom: 1.75rem;">
      <div style="display: grid; grid-template-columns: 1fr; gap: 1rem; margin-bottom: 1rem;">
        <div style="position: relative;">
          <span style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--color-charcoal-muted);">
            ${getIcon('search', 'w-5 h-5', 20)}
          </span>
          <input 
            type="text" 
            id="activitySearchInput" 
            placeholder="Search activities, workshops, yoga, art..." 
            value="${filters.search}"
            class="form-input" 
            style="padding-left: 2.75rem; background-color: var(--color-offwhite);"
          />
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr)); gap: 0.85rem; align-items: end;">
        <div>
          <label class="form-label" style="font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-charcoal-muted);">Price</label>
          <select id="filterPriceSelect" class="form-select">
            <option value="All" ${filters.price === 'All' ? 'selected' : ''}>All Prices</option>
            <option value="Free" ${filters.price === 'Free' ? 'selected' : ''}>Free Activities Only</option>
            <option value="Paid" ${filters.price === 'Paid' ? 'selected' : ''}>Paid Workshops</option>
          </select>
        </div>

        <div>
          <label class="form-label" style="font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-charcoal-muted);">Activity Type</label>
          <select id="filterCategorySelect" class="form-select">
            <option value="All" ${filters.category === 'All' ? 'selected' : ''}>All Categories</option>
            <option value="Environment" ${filters.category === 'Environment' ? 'selected' : ''}>Environment & Nature</option>
            <option value="Social" ${filters.category === 'Social' ? 'selected' : ''}>Social & Community</option>
            <option value="Arts" ${filters.category === 'Arts' ? 'selected' : ''}>Arts & Crafts</option>
            <option value="Exercise" ${filters.category === 'Exercise' ? 'selected' : ''}>Exercise & Wellbeing</option>
            <option value="Education" ${filters.category === 'Education' ? 'selected' : ''}>Education & Skills</option>
          </select>
        </div>

        <div>
          <label class="form-label" style="font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-charcoal-muted);">Age Group</label>
          <select id="filterAgeSelect" class="form-select">
            <option value="All" ${filters.ageGroup === 'All' ? 'selected' : ''}>All Age Groups</option>
            <option value="Children" ${filters.ageGroup === 'Children' ? 'selected' : ''}>Children & Families</option>
            <option value="Teenagers" ${filters.ageGroup === 'Teenagers' ? 'selected' : ''}>Teenagers (12-18)</option>
            <option value="Adults" ${filters.ageGroup === 'Adults' ? 'selected' : ''}>Adults</option>
            <option value="Older Adults" ${filters.ageGroup === 'Older Adults' ? 'selected' : ''}>Older Adults (55+)</option>
            <option value="All Ages" ${filters.ageGroup === 'All Ages' ? 'selected' : ''}>All Ages Welcome</option>
          </select>
        </div>

        <div style="display: flex; gap: 0.5rem; align-items: center; padding-bottom: 2px;">
          <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; font-size: 0.9rem; user-select: none;">
            <input type="checkbox" id="filterAvailableCheckbox" ${filters.onlyAvailable ? 'checked' : ''} style="accent-color: var(--color-forest); width: 18px; height: 18px;" />
            <span>Spaces Available</span>
          </label>
          <button type="button" id="btnClearFilters" class="btn btn-cream btn-sm" style="margin-left: auto;">
            Clear
          </button>
        </div>
      </div>
    </div>
  `;

  // Bind event listeners
  document.getElementById('activitySearchInput')?.addEventListener('input', (e) => {
    filters.search = e.target.value.toLowerCase().trim();
    renderActivitiesGrid();
  });

  document.getElementById('filterPriceSelect')?.addEventListener('change', (e) => {
    filters.price = e.target.value;
    renderActivitiesGrid();
  });

  document.getElementById('filterCategorySelect')?.addEventListener('change', (e) => {
    filters.category = e.target.value;
    renderActivitiesGrid();
  });

  document.getElementById('filterAgeSelect')?.addEventListener('change', (e) => {
    filters.ageGroup = e.target.value;
    renderActivitiesGrid();
  });

  document.getElementById('filterAvailableCheckbox')?.addEventListener('change', (e) => {
    filters.onlyAvailable = e.target.checked;
    renderActivitiesGrid();
  });

  document.getElementById('btnClearFilters')?.addEventListener('click', () => {
    filters = {
      search: '',
      price: 'All',
      category: 'All',
      ageGroup: 'All',
      onlyAvailable: false
    };
    renderFilterControls();
    renderActivitiesGrid();
  });
}

export function filterActivities() {
  return activitiesData.filter(act => {
    // Search filter
    if (filters.search) {
      const matchName = act.name.toLowerCase().includes(filters.search);
      const matchDesc = act.fullDescription.toLowerCase().includes(filters.search);
      const matchCat = act.category.toLowerCase().includes(filters.search);
      if (!matchName && !matchDesc && !matchCat) return false;
    }

    // Price filter
    if (filters.price !== 'All') {
      if (filters.price === 'Free' && act.priceType !== 'Free') return false;
      if (filters.price === 'Paid' && act.priceType !== 'Paid') return false;
    }

    // Category filter
    if (filters.category !== 'All' && act.category !== filters.category) {
      return false;
    }

    // Age Group filter
    if (filters.ageGroup !== 'All') {
      if (filters.ageGroup === 'All Ages') {
        if (act.ageGroup !== 'All Ages') return false;
      } else if (act.ageGroup !== filters.ageGroup && act.ageGroup !== 'All Ages') {
        return false;
      }
    }

    // Availability filter
    if (filters.onlyAvailable && act.spacesAvailable <= 0) {
      return false;
    }

    return true;
  });
}

export function renderActivitiesGrid() {
  const container = document.getElementById('activitiesGridContainer');
  const countEl = document.getElementById('activitiesResultCount');
  if (!container) return;

  const filtered = filterActivities();

  if (countEl) {
    countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${activitiesData.length}</strong> sessions`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1px dashed var(--color-border);">
        <div style="width: 54px; height: 54px; border-radius: 9999px; background-color: var(--color-cream); color: var(--color-charcoal-muted); display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;">
          ${getIcon('search', 'w-6 h-6', 24)}
        </div>
        <h4 style="font-size: 1.3rem; font-family: var(--font-heading); color: var(--color-charcoal); margin-bottom: 0.5rem;">No activities found matching your criteria</h4>
        <p style="font-size: 0.95rem; color: var(--color-charcoal-muted); max-width: 420px; margin: 0 auto 1.5rem;">Try relaxing your search terms or clearing your filters to see our full programme.</p>
        <button type="button" class="btn btn-forest" onclick="window.WCC.clearActivitiesFilters()">Reset All Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(act => {
    const isFree = act.priceType === 'Free';
    const isLow = act.spacesAvailable <= 3 && act.spacesAvailable > 0;
    const isSoldOut = act.spacesAvailable === 0;

    return `
      <article class="card activity-card" data-id="${act.id}">
        <div class="activity-card-img-wrap">
          <img src="${act.image}" alt="${act.name}" class="activity-card-img" loading="lazy" />
          <span class="badge activity-card-tag badge-cream">${act.category}</span>
          <span class="activity-card-price-badge">${act.price}</span>
        </div>
        
        <div class="activity-card-body">
          <div class="activity-card-meta">
            <span>${getIcon('calendar', 'w-3.5 h-3.5', 14)} ${act.dateFormatted.split(',')[0]}</span>
            <span>•</span>
            <span>${getIcon('clock', 'w-3.5 h-3.5', 14)} ${act.time}</span>
          </div>

          <h3 class="activity-card-title">${act.name}</h3>
          
          <p class="activity-card-desc">${act.shortDescription}</p>

          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem;">
            <span class="badge ${isFree ? 'badge-forest' : 'badge-terracotta'}">${act.price}</span>
            <span class="badge badge-cream">${act.ageGroup}</span>
          </div>

          <div class="activity-card-footer">
            <span class="spaces-pill ${isLow ? 'low' : ''}">
              ${isSoldOut ? 'Fully Booked' : `${act.spacesAvailable} spaces left`}
            </span>
            <div style="display: flex; gap: 0.5rem;">
              <button type="button" class="btn btn-cream btn-sm btn-view-activity-details" data-id="${act.id}">
                Details
              </button>
              <button type="button" class="btn ${isSoldOut ? 'btn-cream' : 'btn-forest'} btn-sm btn-book-activity-direct" data-id="${act.id}" ${isSoldOut ? 'disabled' : ''}>
                ${isSoldOut ? 'Waitlist' : 'Book'}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Attach button events
  container.querySelectorAll('.btn-view-activity-details').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      openActivityDetailModal(id);
    });
  });

  container.querySelectorAll('.btn-book-activity-direct').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      openBookingModal(id);
    });
  });
}

export function openActivityDetailModal(activityId) {
  const modal = document.getElementById('activityDetailModal');
  const bodyEl = document.getElementById('activityDetailModalBody');
  if (!modal || !bodyEl) return;

  const act = activitiesData.find(a => a.id === activityId);
  if (!act) return;

  const isSoldOut = act.spacesAvailable === 0;

  bodyEl.innerHTML = `
    <div style="position: relative; height: 210px; border-radius: var(--radius-sm); overflow: hidden; margin-bottom: 1.25rem;">
      <img src="${act.image}" alt="${act.name}" style="width: 100%; height: 100%; object-fit: cover;" />
      <div style="position: absolute; top: 12px; left: 12px; display: flex; flex-wrap: wrap; gap: 0.4rem;">
        <span class="badge badge-cream">${act.category}</span>
        <span class="badge badge-forest">${act.ageGroup}</span>
      </div>
      <div style="position: absolute; bottom: 12px; right: 12px; background: rgba(25, 36, 52, 0.9); color: #fff; padding: 0.3rem 0.8rem; border-radius: 9999px; font-weight: 700; font-size: 0.9rem;">
        ${act.price}
      </div>
    </div>

    <h2 class="serif-heading" style="font-size: 1.65rem; line-height: 1.2; color: var(--color-forest-dark); margin-bottom: 0.5rem;">
      ${act.name}
    </h2>

    <div style="display: flex; flex-wrap: wrap; gap: 0.75rem 1rem; padding: 0.9rem 1rem; background-color: var(--color-cream); border-radius: var(--radius-sm); border: 1px solid var(--color-border); margin-bottom: 1.25rem; font-size: 0.9rem;">
      <div style="display: flex; align-items: center; gap: 0.45rem; color: var(--color-charcoal);">
        ${getIcon('calendar', 'w-4 h-4', 16)} <strong>${act.dateFormatted}</strong>
      </div>
      <div style="display: flex; align-items: center; gap: 0.45rem; color: var(--color-charcoal);">
        ${getIcon('clock', 'w-4 h-4', 16)} <strong>${act.time}</strong>
      </div>
      <div style="display: flex; align-items: center; gap: 0.45rem; color: var(--color-forest);">
        ${getIcon('mapPin', 'w-4 h-4', 16)} <strong>${act.location}</strong>
      </div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 1rem; font-size: 0.95rem; line-height: 1.6; color: var(--color-charcoal); margin-bottom: 1.5rem;">
      <div>
        <h4 style="font-size: 1rem; font-weight: 700; color: var(--color-forest-dark); margin-bottom: 0.35rem;">About the Session</h4>
        <p>${act.fullDescription}</p>
      </div>

      <div style="background-color: var(--color-offwhite); padding: 0.95rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
        <h4 style="font-size: 0.92rem; font-weight: 700; color: var(--color-forest-dark); margin-bottom: 0.25rem;">Facilitator</h4>
        <p style="font-size: 0.88rem;">${act.facilitator}</p>
      </div>

      <div class="responsive-2col">
        <div style="background-color: var(--color-offwhite); padding: 0.95rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
          <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--color-charcoal); margin-bottom: 0.25rem;">Materials Provided</h4>
          <p style="font-size: 0.85rem; color: var(--color-charcoal-muted);">${act.materialsProvided}</p>
        </div>
        <div style="background-color: var(--color-offwhite); padding: 0.95rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
          <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--color-charcoal); margin-bottom: 0.25rem;">Accessibility</h4>
          <p style="font-size: 0.85rem; color: var(--color-charcoal-muted);">${act.accessibility}</p>
        </div>
      </div>
    </div>

    <div class="modal-actions-row" style="padding-top: 1.15rem; border-top: 1px solid var(--color-border);">
      <div>
        <span style="font-size: 0.82rem; color: var(--color-charcoal-muted); display: block;">Capacity & Spaces</span>
        <strong style="color: ${isSoldOut ? 'var(--color-terracotta-dark)' : 'var(--color-forest)'}; font-size: 1rem;">
          ${isSoldOut ? 'Sold out (Join waitlist)' : `${act.spacesAvailable} of ${act.capacity} spots available`}
        </strong>
      </div>
      <button type="button" class="btn btn-terracotta btn-lg" id="btnBookFromModal" ${isSoldOut ? 'disabled' : ''}>
        ${getIcon('calendar', 'w-5 h-5', 20)} Book This Activity
      </button>
    </div>
  `;

  document.getElementById('btnBookFromModal')?.addEventListener('click', () => {
    closeActivityDetailModal();
    openBookingModal(act.id);
  });

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

export function closeActivityDetailModal() {
  const modal = document.getElementById('activityDetailModal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}
