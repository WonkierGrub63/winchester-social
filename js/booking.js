// Winchester Social - Interactive Booking System (Steps 1 to 6)
import { activitiesData } from './data.js';
import { getIcon } from './icons.js';

let bookingState = {
  currentStep: 1,
  selectedActivityId: null,
  spaces: 1,
  attendeeName: '',
  attendeeEmail: '',
  attendeePhone: '',
  attendeePostcode: 'SO23',
  specialRequirements: '',
  bookingRef: ''
};

// Retrieve saved bookings from localStorage
export function getSavedBookings() {
  try {
    const raw = localStorage.getItem('wcc_bookings');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveBooking(booking) {
  const list = getSavedBookings();
  list.unshift(booking);
  try {
    localStorage.setItem('wcc_bookings', JSON.stringify(list));
  } catch (e) {
    console.error('Storage error', e);
  }
}

export function cancelBooking(ref) {
  let list = getSavedBookings();
  list = list.filter(b => b.ref !== ref);
  localStorage.setItem('wcc_bookings', JSON.stringify(list));
  window.dispatchEvent(new CustomEvent('wcc:bookings-updated'));
}

export function openBookingModal(activityId = null) {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;

  // Initialize state
  bookingState = {
    currentStep: activityId ? 2 : 1,
    selectedActivityId: activityId || activitiesData[0].id,
    spaces: 1,
    attendeeName: '',
    attendeeEmail: '',
    attendeePhone: '',
    attendeePostcode: 'SO23 8HN',
    specialRequirements: '',
    bookingRef: 'WS-' + Math.floor(10000 + Math.random() * 90000)
  };

  renderBookingStep();
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

export function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

export function renderBookingStep() {
  const contentEl = document.getElementById('bookingModalContent');
  const indicatorEl = document.getElementById('bookingStepsIndicator');
  if (!contentEl) return;

  const activity = activitiesData.find(a => a.id === bookingState.selectedActivityId) || activitiesData[0];
  const unitPrice = activity.priceType === 'Free' ? 0 : parseFloat(activity.price.replace('£', '')) || 0;
  const totalPrice = (unitPrice * bookingState.spaces).toFixed(2);

  // Render Step Indicator
  if (indicatorEl) {
    const steps = [
      { num: 1, label: "Activity" },
      { num: 2, label: "Details" },
      { num: 3, label: "Spaces" },
      { num: 4, label: "Contact" },
      { num: 5, label: "Review" },
      { num: 6, label: "Confirmed" }
    ];

    indicatorEl.innerHTML = steps.map(s => {
      let statusClass = '';
      if (s.num === bookingState.currentStep) statusClass = 'active';
      else if (s.num < bookingState.currentStep) statusClass = 'completed';
      return `
        <div class="step-node ${statusClass}">
          <div class="step-circle">${s.num < bookingState.currentStep ? '✓' : s.num}</div>
          <span class="step-label">${s.label}</span>
        </div>
      `;
    }).join('');
  }

  // Step 1: Select Activity
  if (bookingState.currentStep === 1) {
    contentEl.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span class="badge badge-forest" style="margin-bottom: 0.5rem;">Step 1 of 6</span>
        <h3 class="serif-heading" style="font-size: 1.6rem; color: var(--color-forest-dark);">Choose Your Activity</h3>
        <p style="font-size: 0.95rem; margin-top: 0.25rem;">Select from our weekly community workshops and wellbeing sessions at the former Old St Clement's Surgery.</p>
      </div>

      <div class="form-group">
        <label class="form-label">Available Activities & Events</label>
        <select id="bookingActivitySelect" class="form-select" style="padding: 0.85rem; font-size: 1rem;">
          ${activitiesData.map(a => `
            <option value="${a.id}" ${a.id === bookingState.selectedActivityId ? 'selected' : ''}>
              ${a.name} (${a.dateFormatted} • ${a.price})
            </option>
          `).join('')}
        </select>
      </div>

      <div style="background-color: var(--color-offwhite); border-radius: var(--radius-sm); padding: 1.25rem; border: 1px solid var(--color-border); margin-top: 1.25rem;">
        <div style="display: flex; gap: 1rem; align-items: center;">
          <img src="${activity.image}" alt="${activity.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: var(--radius-sm);" />
          <div>
            <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--color-forest-dark); margin-bottom: 0.2rem;">${activity.name}</h4>
            <p style="font-size: 0.85rem; margin-bottom: 0.25rem;">${activity.dateFormatted} • ${activity.time}</p>
            <span class="badge ${activity.priceType === 'Free' ? 'badge-forest' : 'badge-terracotta'}">${activity.price}</span>
          </div>
        </div>
      </div>

      <div class="modal-actions-row justify-end" style="margin-top: 1.75rem;">
        <button type="button" class="btn btn-cream" onclick="window.WCC.closeBookingModal()">Cancel</button>
        <button type="button" class="btn btn-forest" id="btnStep1Next">
          Continue to Details ${getIcon('arrowRight', 'w-4 h-4', 16)}
        </button>
      </div>
    `;

    document.getElementById('bookingActivitySelect')?.addEventListener('change', (e) => {
      bookingState.selectedActivityId = e.target.value;
      renderBookingStep();
    });

    document.getElementById('btnStep1Next')?.addEventListener('click', () => {
      bookingState.currentStep = 2;
      renderBookingStep();
    });
  }

  // Step 2: Activity Details
  else if (bookingState.currentStep === 2) {
    contentEl.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span class="badge badge-forest" style="margin-bottom: 0.5rem;">Step 2 of 6</span>
        <h3 class="serif-heading" style="font-size: 1.6rem; color: var(--color-forest-dark);">${activity.name}</h3>
        <p style="font-size: 0.92rem; margin-top: 0.25rem;">Please review the workshop requirements, timing, and venue location.</p>
      </div>

      <div style="display: grid; grid-template-columns: 1fr; gap: 1.25rem; margin-bottom: 1.5rem;">
        <div style="position: relative; height: 180px; border-radius: var(--radius-sm); overflow: hidden;">
          <img src="${activity.image}" alt="${activity.name}" style="width: 100%; height: 100%; object-fit: cover;" />
          <div style="position: absolute; bottom: 10px; left: 10px; background: rgba(30, 35, 32, 0.85); color: #fff; padding: 0.3rem 0.75rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 600;">
            ${activity.spacesAvailable} spaces remaining
          </div>
        </div>

        <div style="background-color: var(--color-cream); padding: 1.25rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border); display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.9rem;">
          <div style="display: flex; align-items: center; gap: 0.6rem; color: var(--color-forest-dark); font-weight: 600;">
            ${getIcon('calendar', 'w-4 h-4', 16)} ${activity.dateFormatted} (${activity.time})
          </div>
          <div style="display: flex; align-items: center; gap: 0.6rem; color: var(--color-charcoal);">
            ${getIcon('mapPin', 'w-4 h-4', 16)} ${activity.location} • Old St Clement's Surgery
          </div>
          <div style="display: flex; align-items: center; gap: 0.6rem; color: var(--color-charcoal);">
            ${getIcon('users', 'w-4 h-4', 16)} Host: ${activity.facilitator}
          </div>
        </div>

        <div style="font-size: 0.92rem; line-height: 1.55; color: var(--color-charcoal);">
          <strong>About this session:</strong> ${activity.fullDescription}
        </div>

        <div style="background-color: var(--color-offwhite); border-left: 3px solid var(--color-sage); padding: 0.85rem 1rem; font-size: 0.85rem;">
          <strong>Accessibility:</strong> ${activity.accessibility}
        </div>
      </div>

      <div class="modal-actions-row" style="margin-top: 1.75rem;">
        <button type="button" class="btn btn-cream" id="btnStep2Back">
          ${getIcon('arrowLeft', 'w-4 h-4', 16)} Back
        </button>
        <button type="button" class="btn btn-forest" id="btnStep2Next">
          Select Spaces ${getIcon('arrowRight', 'w-4 h-4', 16)}
        </button>
      </div>
    `;

    document.getElementById('btnStep2Back')?.addEventListener('click', () => {
      bookingState.currentStep = 1;
      renderBookingStep();
    });

    document.getElementById('btnStep2Next')?.addEventListener('click', () => {
      bookingState.currentStep = 3;
      renderBookingStep();
    });
  }

  // Step 3: Select Available Spaces
  else if (bookingState.currentStep === 3) {
    const maxSpaces = Math.min(4, activity.spacesAvailable);
    contentEl.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span class="badge badge-forest" style="margin-bottom: 0.5rem;">Step 3 of 6</span>
        <h3 class="serif-heading" style="font-size: 1.6rem; color: var(--color-forest-dark);">Select Spaces & Needs</h3>
        <p style="font-size: 0.92rem; margin-top: 0.25rem;">How many spaces would you like to reserve for this session?</p>
      </div>

      <div style="background-color: var(--color-offwhite); padding: 1.25rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border); margin-bottom: 1.25rem;">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.15rem;">
          <div>
            <div style="font-weight: 700; font-size: 1rem; color: var(--color-charcoal);">Number of Attendees</div>
            <div style="font-size: 0.84rem; color: var(--color-charcoal-muted);">Maximum ${maxSpaces} spaces per booking</div>
          </div>
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <button type="button" id="btnDecreaseSpaces" class="btn btn-cream" aria-label="Decrease attendees" style="width: 44px; height: 44px; min-height: 44px; padding: 0; border-radius: 9999px; font-size: 1.25rem;">-</button>
            <span id="spacesDisplay" style="font-size: 1.3rem; font-weight: 700; min-width: 28px; text-align: center;">${bookingState.spaces}</span>
            <button type="button" id="btnIncreaseSpaces" class="btn btn-cream" aria-label="Increase attendees" style="width: 44px; height: 44px; min-height: 44px; padding: 0; border-radius: 9999px; font-size: 1.25rem;">+</button>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; padding-top: 1rem; border-top: 1px solid var(--color-border); font-size: 0.95rem;">
          <span>Rate:</span>
          <span style="font-weight: 600;">${activity.price} per person</span>
        </div>
        <div style="display: flex; justify-content: space-between; padding-top: 0.5rem; font-size: 1.1rem; font-weight: 700; color: var(--color-forest-dark);">
          <span>Total:</span>
          <span>${activity.priceType === 'Free' ? 'Free (No fee)' : '£' + totalPrice}</span>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Accessibility or Dietary Requirements (Optional)</label>
        <textarea id="bookingRequirements" class="form-textarea" placeholder="E.g., wheelchair space, large print notes, hearing loop, dietary allergies for refreshments...">${bookingState.specialRequirements}</textarea>
      </div>

      <div class="modal-actions-row" style="margin-top: 1.75rem;">
        <button type="button" class="btn btn-cream" id="btnStep3Back">
          ${getIcon('arrowLeft', 'w-4 h-4', 16)} Back
        </button>
        <button type="button" class="btn btn-forest" id="btnStep3Next">
          Continue to Contact Info ${getIcon('arrowRight', 'w-4 h-4', 16)}
        </button>
      </div>
    `;

    document.getElementById('btnDecreaseSpaces')?.addEventListener('click', () => {
      if (bookingState.spaces > 1) {
        bookingState.spaces--;
        renderBookingStep();
      }
    });

    document.getElementById('btnIncreaseSpaces')?.addEventListener('click', () => {
      if (bookingState.spaces < maxSpaces) {
        bookingState.spaces++;
        renderBookingStep();
      }
    });

    document.getElementById('bookingRequirements')?.addEventListener('input', (e) => {
      bookingState.specialRequirements = e.target.value;
    });

    document.getElementById('btnStep3Back')?.addEventListener('click', () => {
      bookingState.currentStep = 2;
      renderBookingStep();
    });

    document.getElementById('btnStep3Next')?.addEventListener('click', () => {
      bookingState.currentStep = 4;
      renderBookingStep();
    });
  }

  // Step 4: Contact Details
  else if (bookingState.currentStep === 4) {
    contentEl.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span class="badge badge-forest" style="margin-bottom: 0.5rem;">Step 4 of 6</span>
        <h3 class="serif-heading" style="font-size: 1.6rem; color: var(--color-forest-dark);">Your Contact Details</h3>
        <p style="font-size: 0.92rem; margin-top: 0.25rem;">We will send your booking confirmation and reminders to this address.</p>
      </div>

      <form id="bookingContactForm">
        <div class="form-group">
          <label class="form-label">Full Name *</label>
          <input type="text" id="attendeeName" class="form-input" required value="${bookingState.attendeeName}" placeholder="e.g. Eleanor Vance" />
        </div>

        <div class="form-group">
          <label class="form-label">Email Address *</label>
          <input type="email" id="attendeeEmail" class="form-input" required value="${bookingState.attendeeEmail}" placeholder="e.g. eleanor.vance@example.co.uk" />
        </div>

        <div class="responsive-2col">
          <div class="form-group">
            <label class="form-label">Phone Number *</label>
            <input type="tel" id="attendeePhone" class="form-input" autocomplete="tel" required value="${bookingState.attendeePhone}" placeholder="e.g. 07700 900123" />
          </div>
          <div class="form-group">
            <label class="form-label">Winchester Postcode</label>
            <input type="text" id="attendeePostcode" class="form-input" autocomplete="postal-code" value="${bookingState.attendeePostcode}" placeholder="e.g. SO23 8HN" />
          </div>
        </div>

        <div style="font-size: 0.8rem; color: var(--color-charcoal-muted); margin-top: 0.5rem;">
          * As a community centre, your information is processed strictly for session coordination and never shared.
        </div>

        <div class="modal-actions-row" style="margin-top: 1.75rem;">
          <button type="button" class="btn btn-cream" id="btnStep4Back">
            ${getIcon('arrowLeft', 'w-4 h-4', 16)} Back
          </button>
          <button type="submit" class="btn btn-forest">
            Review Booking ${getIcon('arrowRight', 'w-4 h-4', 16)}
          </button>
        </div>
      </form>
    `;

    document.getElementById('btnStep4Back')?.addEventListener('click', () => {
      bookingState.currentStep = 3;
      renderBookingStep();
    });

    document.getElementById('bookingContactForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      bookingState.attendeeName = document.getElementById('attendeeName').value.trim();
      bookingState.attendeeEmail = document.getElementById('attendeeEmail').value.trim();
      bookingState.attendeePhone = document.getElementById('attendeePhone').value.trim();
      bookingState.attendeePostcode = document.getElementById('attendeePostcode').value.trim();
      bookingState.currentStep = 5;
      renderBookingStep();
    });
  }

  // Step 5: Confirm Booking & Terms
  else if (bookingState.currentStep === 5) {
    contentEl.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span class="badge badge-forest" style="margin-bottom: 0.5rem;">Step 5 of 6</span>
        <h3 class="serif-heading" style="font-size: 1.6rem; color: var(--color-forest-dark);">Review & Confirm</h3>
        <p style="font-size: 0.92rem; margin-top: 0.25rem;">Please check your reservation summary before completing your booking.</p>
      </div>

      <div style="background-color: var(--color-cream); border-radius: var(--radius-sm); padding: 1.5rem; border: 1px solid var(--color-border); margin-bottom: 1.5rem;">
        <div style="border-bottom: 1px solid var(--color-border); padding-bottom: 1rem; margin-bottom: 1rem;">
          <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-terracotta); font-weight: 700;">Activity Summary</div>
          <h4 style="font-family: var(--font-heading); font-size: 1.3rem; color: var(--color-forest-dark); margin: 0.25rem 0;">${activity.name}</h4>
          <div style="font-size: 0.9rem; color: var(--color-charcoal);">${activity.dateFormatted} • ${activity.time}</div>
          <div style="font-size: 0.85rem; color: var(--color-charcoal-muted);">${activity.location} • Winchester Social</div>
        </div>

        <div class="responsive-2col" style="gap: 0.75rem; font-size: 0.9rem; margin-bottom: 1rem;">
          <div><strong>Primary Attendee:</strong> ${bookingState.attendeeName}</div>
          <div><strong>Spaces:</strong> ${bookingState.spaces} ${bookingState.spaces > 1 ? 'people' : 'person'}</div>
          <div class="wrap-anywhere"><strong>Email:</strong> ${bookingState.attendeeEmail}</div>
          <div><strong>Phone:</strong> ${bookingState.attendeePhone}</div>
          ${bookingState.specialRequirements ? `<div style="grid-column: 1 / -1;"><strong>Special Notes:</strong> ${bookingState.specialRequirements}</div>` : ''}
        </div>

        <div style="padding-top: 0.85rem; border-top: 1px solid var(--color-border); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem;">
          <span style="font-weight: 700; font-size: 1rem;">Total To Pay:</span>
          <span style="font-family: var(--font-heading); font-size: 1.25rem; color: var(--color-forest-dark);">
            ${activity.priceType === 'Free' ? 'Free (Funded Session)' : '£' + totalPrice}
          </span>
        </div>
      </div>

      <div style="background-color: var(--color-offwhite); border-radius: var(--radius-sm); padding: 1rem; border: 1px solid var(--color-border); font-size: 0.85rem; margin-bottom: 1.5rem; color: var(--color-charcoal-muted);">
        <strong style="color: var(--color-charcoal);">Cancellation & Attendance Policy:</strong>
        <p style="margin-top: 0.25rem;">Free cancellation up to 24 hours prior to the session. If you cannot attend, please cancel your space so another Winchester resident on the waiting list can participate.</p>
      </div>

      <div class="modal-actions-row">
        <button type="button" class="btn btn-cream" id="btnStep5Back">
          ${getIcon('arrowLeft', 'w-4 h-4', 16)} Edit Details
        </button>
        <button type="button" class="btn btn-terracotta btn-lg" id="btnConfirmBooking">
          ${getIcon('check', 'w-5 h-5', 20)} Complete Booking
        </button>
      </div>
    `;

    document.getElementById('btnStep5Back')?.addEventListener('click', () => {
      bookingState.currentStep = 4;
      renderBookingStep();
    });

    document.getElementById('btnConfirmBooking')?.addEventListener('click', () => {
      // Save booking in store
      const newBooking = {
        ref: bookingState.bookingRef,
        activityId: activity.id,
        activityName: activity.name,
        dateFormatted: activity.dateFormatted,
        time: activity.time,
        location: activity.location,
        spaces: bookingState.spaces,
        attendeeName: bookingState.attendeeName,
        attendeeEmail: bookingState.attendeeEmail,
        total: activity.priceType === 'Free' ? 'Free' : '£' + totalPrice,
        createdAt: new Date().toISOString()
      };
      saveBooking(newBooking);

      // Decrement spaces in mock data
      activity.spacesAvailable = Math.max(0, activity.spacesAvailable - bookingState.spaces);

      bookingState.currentStep = 6;
      renderBookingStep();
      window.WCC.showToast(`Booking confirmed for ${activity.name}! Ref: ${bookingState.bookingRef}`, 'success');
      window.dispatchEvent(new CustomEvent('wcc:bookings-updated'));
    });
  }

  // Step 6: Booking Confirmation
  else if (bookingState.currentStep === 6) {
    contentEl.innerHTML = `
      <div style="text-align: center; padding: 1rem 0 1.5rem;">
        <div style="width: 64px; height: 64px; border-radius: 9999px; background-color: var(--color-sage-light); color: var(--color-forest-dark); display: flex; align-items: center; justify-content: center; margin: 0 auto 1.25rem;">
          ${getIcon('check', 'w-8 h-8', 32)}
        </div>
        <span class="badge badge-forest" style="margin-bottom: 0.5rem;">Reservation Confirmed</span>
        <h3 class="serif-heading" style="font-size: 2rem; color: var(--color-forest-dark); margin-bottom: 0.5rem;">You're Booked!</h3>
        <p style="font-size: 1rem; color: var(--color-charcoal-muted); max-width: 480px; margin: 0 auto;">
          We've reserved <strong>${bookingState.spaces} space(s)</strong> for <strong>${bookingState.attendeeName}</strong>. A confirmation email has been simulated and sent to <strong>${bookingState.attendeeEmail}</strong>.
        </p>
      </div>

      <div style="background-color: var(--color-cream); border: 2px dashed var(--color-forest); border-radius: var(--radius-md); padding: 1.5rem; margin-bottom: 1.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border); padding-bottom: 0.75rem; margin-bottom: 0.75rem;">
          <span style="font-size: 0.85rem; font-weight: 700; color: var(--color-terracotta); text-transform: uppercase;">Booking Reference</span>
          <span style="font-family: monospace; font-size: 1.25rem; font-weight: 700; color: var(--color-forest-dark);">${bookingState.bookingRef}</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.95rem;">
          <div style="font-weight: 700; color: var(--color-charcoal);">${activity.name}</div>
          <div style="color: var(--color-charcoal-muted);">${activity.dateFormatted} • ${activity.time}</div>
          <div style="color: var(--color-charcoal-muted);">${activity.location} • Former St Clement's Surgery</div>
        </div>
      </div>

      <div style="background-color: var(--color-offwhite); border-radius: var(--radius-sm); padding: 1rem; border: 1px solid var(--color-border); font-size: 0.88rem; margin-bottom: 1.75rem; display: flex; align-items: flex-start; gap: 0.75rem;">
        <div style="color: var(--color-forest); flex-shrink: 0; margin-top: 2px;">${getIcon('mapPin', 'w-5 h-5', 20)}</div>
        <div>
          <strong style="color: var(--color-forest-dark);">How to get here:</strong>
          <p style="margin-top: 0.2rem;">We are located at the former Old St Clement's Surgery on Tanner Street / Upper Brook Street, directly across from Winchester Bus Station. Follow the green timber signs at the courtyard gate.</p>
        </div>
      </div>

      <div class="modal-actions-row">
        <button type="button" class="btn btn-outline" id="btnDownloadIcs">
          ${getIcon('calendar', 'w-4 h-4', 16)} Add to Calendar (.ics)
        </button>
        <button type="button" class="btn btn-forest" id="btnViewMyBookings">
          View My Bookings (${getSavedBookings().length})
        </button>
        <button type="button" class="btn btn-cream" onclick="window.WCC.closeBookingModal()">
          Close
        </button>
      </div>
    `;

    document.getElementById('btnDownloadIcs')?.addEventListener('click', () => {
      // Simulate calendar file download
      const icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Winchester Social//EN\nBEGIN:VEVENT\nSUMMARY:${activity.name}\nDESCRIPTION:Winchester Social Workshop. Ref: ${bookingState.bookingRef}\nLOCATION:${activity.location}, Former Old St Clement's Surgery, Winchester\nEND:VEVENT\nEND:VCALENDAR`;
      const blob = new Blob([icsContent], { type: 'text/calendar' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `winchester-event-${bookingState.bookingRef}.ics`;
      a.click();
      window.WCC.showToast('Calendar event downloaded (.ics)', 'success');
    });

    document.getElementById('btnViewMyBookings')?.addEventListener('click', () => {
      closeBookingModal();
      window.WCC.openMyBookingsDrawer();
    });
  }
}
