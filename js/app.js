// Winchester Community Centre - Main Application Orchestrator
import { getIcon } from './icons.js';
import { 
  renderHomePage, 
  renderActivitiesPageView, 
  renderCommunityPageView, 
  renderResourcesPageView, 
  renderSustainabilityPageView, 
  renderLocalInfoPageView, 
  renderFindUsPageView 
} from './views.js';
import { 
  initActivitiesPage, 
  openActivityDetailModal, 
  closeActivityDetailModal,
  renderActivitiesGrid
} from './activities.js';
import { 
  initCommunityPage, 
  openCreatePostModal, 
  closeCreatePostModal, 
  handleCreatePostSubmit 
} from './community.js';
import { 
  initLendingPage, 
  closeReserveModal 
} from './lending.js';
import { 
  initFindUsMap 
} from './map.js';
import { 
  openBookingModal, 
  closeBookingModal, 
  getSavedBookings, 
  cancelBooking 
} from './booking.js';

// Global WCC Object for HTML hooks
window.WCC = {
  openBookingModal,
  closeBookingModal,
  openActivityDetailModal,
  closeActivityDetailModal,
  openCreatePostModal,
  closeCreatePostModal,
  closeReserveModal,
  showToast,
  openMyBookingsDrawer,
  closeMyBookingsDrawer,
  openMobileDrawer,
  closeMobileDrawer,
  cancelSavedBooking: (ref) => {
    cancelBooking(ref);
    showToast(`Booking ${ref} cancelled`, 'alert');
    renderMyBookingsContent();
  },
  clearActivitiesFilters: () => {
    const clearBtn = document.getElementById('btnClearFilters');
    if (clearBtn) clearBtn.click();
  },
  resetLendingFilters: () => {
    const input = document.getElementById('lendingSearchInput');
    if (input) input.value = '';
    const catBtn = document.querySelector('.lending-cat-btn[data-cat="All"]');
    if (catBtn) catBtn.click();
  }
};

// Toast Notification Manager
export function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span style="color: ${type === 'success' ? 'var(--color-sage)' : 'var(--color-terracotta)'}; flex-shrink: 0;">
      ${type === 'success' ? getIcon('check', 'w-5 h-5', 20) : getIcon('info', 'w-5 h-5', 20)}
    </span>
    <span style="flex-grow: 1;">${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4200);
}

// Router
function navigate() {
  const hash = window.location.hash.replace('#', '') || 'home';
  const appContainer = document.getElementById('mainContent');
  if (!appContainer) return;

  // Update active state in desktop nav
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href').replace('#', '');
    if (href === hash) link.classList.add('active');
    else link.classList.remove('active');
  });

  // Update active state in mobile drawer
  document.querySelectorAll('.drawer-link').forEach(link => {
    const href = link.getAttribute('href').replace('#', '');
    if (href === hash) link.classList.add('active');
    else link.classList.remove('active');
  });

  // Update active state in mobile bottom nav
  document.querySelectorAll('.bottom-nav-item').forEach(link => {
    const route = link.getAttribute('data-route');
    if (route === hash) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  // Close mobile drawer if open
  closeMobileDrawer();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Render appropriate view
  switch (hash) {
    case 'home':
      appContainer.innerHTML = renderHomePage();
      // Bind quick detail buttons on home page
      document.querySelectorAll('.btn-quick-view-activity').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.currentTarget.getAttribute('data-id');
          openActivityDetailModal(id);
        });
      });
      break;

    case 'activities':
      appContainer.innerHTML = renderActivitiesPageView();
      initActivitiesPage();
      break;

    case 'community':
      appContainer.innerHTML = renderCommunityPageView();
      initCommunityPage();
      break;

    case 'resources':
      appContainer.innerHTML = renderResourcesPageView();
      initLendingPage();
      break;

    case 'sustainability':
      appContainer.innerHTML = renderSustainabilityPageView();
      break;

    case 'local-info':
      appContainer.innerHTML = renderLocalInfoPageView();
      break;

    case 'find-us':
      appContainer.innerHTML = renderFindUsPageView();
      // Wait for DOM paint then initialize map
      setTimeout(() => initFindUsMap(), 50);

      // Bind Contact Form
      document.getElementById('contactEnquiryForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value;
        showToast(`Thank you, ${name}! Your enquiry has been received by our community project team.`, 'success');
        e.target.reset();
      });
      break;

    default:
      appContainer.innerHTML = renderHomePage();
      break;
  }
}

// Mobile Drawer Handlers
function openMobileDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const toggleBtn = document.getElementById('btnMobileMenu');
  if (drawer) drawer.classList.add('open');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const toggleBtn = document.getElementById('btnMobileMenu');
  if (drawer) drawer.classList.remove('open');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

// My Bookings Drawer
function openMyBookingsDrawer() {
  const drawer = document.getElementById('myBookingsDrawer');
  if (!drawer) return;
  renderMyBookingsContent();
  drawer.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMyBookingsDrawer() {
  const drawer = document.getElementById('myBookingsDrawer');
  if (!drawer) return;
  drawer.classList.remove('open');
  document.body.style.overflow = '';
}

function renderMyBookingsContent() {
  const listEl = document.getElementById('myBookingsList');
  if (!listEl) return;

  const bookings = getSavedBookings();

  // Update header count badge if present
  const badgeEl = document.getElementById('headerBookingsCount');
  if (badgeEl) {
    if (bookings.length > 0) {
      badgeEl.textContent = bookings.length;
      badgeEl.style.display = 'inline-flex';
    } else {
      badgeEl.style.display = 'none';
    }
  }

  if (bookings.length === 0) {
    listEl.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem;">
        <div style="color: var(--color-charcoal-muted); margin-bottom: 1rem;">
          ${getIcon('calendar', 'w-10 h-10', 40)}
        </div>
        <h4 style="font-family: var(--font-heading); font-size: 1.25rem; margin-bottom: 0.5rem;">No Current Bookings</h4>
        <p style="font-size: 0.9rem; color: var(--color-charcoal-muted); margin-bottom: 1.5rem;">You haven't reserved any activity sessions yet.</p>
        <button type="button" class="btn btn-terracotta" onclick="window.WCC.closeMyBookingsDrawer(); window.location.hash='#activities';">
          Browse Activities
        </button>
      </div>
    `;
    return;
  }

  listEl.innerHTML = bookings.map(b => `
    <div style="background-color: var(--color-offwhite); border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 1.25rem; margin-bottom: 1rem;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
        <span style="font-size: 0.75rem; font-family: monospace; font-weight: 700; color: var(--color-terracotta);">${b.ref}</span>
        <span class="badge badge-forest" style="font-size: 0.72rem;">Confirmed</span>
      </div>
      <h4 style="font-family: var(--font-heading); font-size: 1.15rem; color: var(--color-forest-dark); margin-bottom: 0.25rem;">${b.activityName}</h4>
      <div style="font-size: 0.85rem; color: var(--color-charcoal-muted); margin-bottom: 0.5rem;">
        ${b.dateFormatted} • ${b.time}
      </div>
      <div style="font-size: 0.82rem; color: var(--color-charcoal); margin-bottom: 0.75rem;">
        <strong>Spaces:</strong> ${b.spaces} | <strong>Total:</strong> ${b.total}
      </div>
      <div style="display: flex; justify-content: flex-end; padding-top: 0.5rem; border-top: 1px dashed var(--color-border);">
        <button type="button" class="btn btn-cream btn-sm" onclick="window.WCC.cancelSavedBooking('${b.ref}')" style="font-size: 0.8rem; color: #a13b28;">
          Cancel Reservation
        </button>
      </div>
    </div>
  `).join('');
}

// Global App Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Hash listener
  window.addEventListener('hashchange', navigate);

  // Initial navigation
  navigate();

  // Mobile menu buttons
  document.getElementById('btnMobileMenu')?.addEventListener('click', openMobileDrawer);
  document.getElementById('btnCloseDrawer')?.addEventListener('click', closeMobileDrawer);
  document.getElementById('drawerBackdrop')?.addEventListener('click', closeMobileDrawer);

  // My bookings drawer trigger
  document.getElementById('btnOpenMyBookings')?.addEventListener('click', openMyBookingsDrawer);
  document.getElementById('btnCloseMyBookings')?.addEventListener('click', closeMyBookingsDrawer);
  document.getElementById('myBookingsBackdrop')?.addEventListener('click', closeMyBookingsDrawer);

  // Modals backdrop close
  document.getElementById('bookingModalClose')?.addEventListener('click', closeBookingModal);
  document.getElementById('activityDetailModalClose')?.addEventListener('click', closeActivityDetailModal);
  document.getElementById('createPostModalClose')?.addEventListener('click', closeCreatePostModal);
  document.getElementById('reserveResourceModalClose')?.addEventListener('click', closeReserveModal);

  // Create post form submit
  document.getElementById('createPostForm')?.addEventListener('submit', handleCreatePostSubmit);

  // Listen for bookings updates
  window.addEventListener('wcc:bookings-updated', () => {
    renderMyBookingsContent();
  });

  // Render my bookings initial count badge
  renderMyBookingsContent();
});
