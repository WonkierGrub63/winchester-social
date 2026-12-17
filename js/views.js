// Winchester Social - Page Views Renderer
import { activitiesData, communityPostsData, lendingItemsData, sustainabilitySDGs, localServicesData } from './data.js';
import { getIcon } from './icons.js';
import { initActivitiesPage, openActivityDetailModal } from './activities.js';
import { initCommunityPage, openCreatePostModal } from './community.js';
import { initLendingPage } from './lending.js';
import { initFindUsMap } from './map.js';
import { openBookingModal } from './booking.js';

export function renderHomePage() {
  const upcomingFour = activitiesData.slice(0, 4);
  const recentPosts = communityPostsData.slice(0, 3);
  const sampleLending = lendingItemsData.slice(0, 3);

  return `
    <!-- HERO SECTION -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-content">
            <div class="location-pill">
              ${getIcon('mapPin', 'w-4 h-4', 16)} Based in the heart of Winchester, near the Bus Station
            </div>
            
            <h1 class="hero-heading">
              Your Community.<br>Your Space.<br>Your Winchester.
            </h1>

            <p class="hero-lead">
              A place to connect, learn, share and grow. Discover everything happening at your local community hub.
            </p>

            <div class="hero-buttons">
              <a href="#activities" class="btn btn-terracotta btn-lg">
                Explore What’s On ${getIcon('arrowRight', 'w-5 h-5', 20)}
              </a>
              <a href="#community" class="btn btn-outline btn-lg">
                Discover Our Community
              </a>
            </div>

            <div class="hero-stats-row">
              <div class="stat-item">
                <span class="stat-num">30+</span>
                <span class="stat-label">Weekly Activities</span>
              </div>
              <div class="stat-item">
                <span class="stat-num">100%</span>
                <span class="stat-label">Community & Inclusive</span>
              </div>
              <div class="stat-item">
                <span class="stat-num">0 min</span>
                <span class="stat-label">From Bus Station</span>
              </div>
            </div>
          </div>

          <div class="hero-image-frame">
            <img 
              src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80" 
              alt="Welcoming contemporary community gathering space" 
              class="hero-main-img" 
            />
            <div class="hero-floating-card">
              <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--color-forest); font-weight: 700; font-size: 0.85rem;">
                ${getIcon('leaf', 'w-4 h-4', 16)} Urban Regeneration Hub
              </div>
              <div style="font-size: 0.82rem; color: var(--color-charcoal-muted);">
                Transforming the former Old St Clement’s Surgery into Winchester’s green living room.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION: SOMETHING FOR EVERYONE -->
    <section class="section-padding" style="background-color: #FFFFFF;">
      <div class="container">
        <div class="section-header section-header-row">
          <div>
            <span class="section-eyebrow">Upcoming Activities</span>
            <h2 class="section-title">Something for Everyone</h2>
            <p class="section-desc">From hands-on gardening to mindful yoga and creative workshops, discover sessions led by passionate local residents and experts.</p>
          </div>
          <a href="#activities" class="btn btn-outline">
            View All Activities ${getIcon('arrowRight', 'w-4 h-4', 16)}
          </a>
        </div>

        <div class="activities-grid">
          ${upcomingFour.map(act => `
            <article class="card activity-card">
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
                <div class="activity-card-footer">
                  <span class="badge ${act.priceType === 'Free' ? 'badge-forest' : 'badge-terracotta'}">${act.price}</span>
                  <button type="button" class="btn btn-forest btn-sm btn-quick-view-activity" data-id="${act.id}">
                    View Details
                  </button>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- SECTION: EDITORIAL STORY (MORE THAN JUST A BUILDING) -->
    <section class="section-padding story-section">
      <div class="container">
        <div class="story-grid">
          <div class="story-visual-wrap">
            <img 
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1000&q=80" 
              alt="Community consultation and collaborative workshop" 
              class="story-img" 
            />
            <div class="story-quote-card">
              <div style="font-family: var(--font-heading); font-size: 1.15rem; line-height: 1.3; margin-bottom: 0.5rem;">
                “Connecting people, sharing resources and creating opportunities through a sustainable community space.”
              </div>
              <div style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-sage-light);">
                Our Founding Concept
              </div>
            </div>
          </div>

          <div>
            <span class="section-eyebrow">Our Story & Ambition</span>
            <h2 class="section-title">More Than Just a Building.</h2>
            <p style="font-size: 1.1rem; line-height: 1.7; color: var(--color-charcoal); margin-bottom: 1.5rem;">
              The former St Clement’s Surgery on Upper Brook Street once cared for the physical health of generations of Winchester families. Through this university urban regeneration proposal, the historic site is being reimagined as a shared social anchor for our city’s collective wellbeing.
            </p>
            <p style="font-size: 1rem; line-height: 1.65; color: var(--color-charcoal-muted); margin-bottom: 2rem;">
              Rather than demolishing an established urban landmark or converting it into exclusive commercial development, our proposal champions adaptive reuse. We are creating an inclusive, multi-generational hub where university students, older residents, young families, and local craftspeople gather under one welcoming roof.
            </p>

            <div class="story-points">
              <div class="point-card">
                <div class="point-title">Community Connection</div>
                <div class="point-desc">Bridging gaps between generations and neighbourhoods in Winchester.</div>
              </div>
              <div class="point-card">
                <div class="point-title">Shared Learning</div>
                <div class="point-desc">Free skills workshops, repair circles, and peer mentoring.</div>
              </div>
              <div class="point-card">
                <div class="point-title">Social Interaction</div>
                <div class="point-desc">Combating loneliness through coffee mornings and active gardening.</div>
              </div>
              <div class="point-card">
                <div class="point-title">Local Regeneration</div>
                <div class="point-desc">Sustainable heritage preservation adjacent to the bus station.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION: COMMUNITY NOTICEBOARD PREVIEW -->
    <section class="section-padding" style="background-color: var(--color-offwhite);">
      <div class="container">
        <div class="section-header section-header-row">
          <div>
            <span class="section-eyebrow">Winchester Noticeboard</span>
            <h2 class="section-title">What’s Happening Around Winchester?</h2>
            <p class="section-desc">A grassroots community noticeboard connecting residents, local groups, and volunteers across Winchester.</p>
          </div>
          <a href="#community" class="btn btn-outline">
            Visit Noticeboard ${getIcon('arrowRight', 'w-4 h-4', 16)}
          </a>
        </div>

        <div class="noticeboard-preview-grid">
          ${recentPosts.map(p => `
            <div class="card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem;">
                  <span class="badge badge-forest">${p.category}</span>
                  <span style="font-size: 0.8rem; color: var(--color-charcoal-muted);">${p.date}</span>
                </div>
                <h4 style="font-family: var(--font-heading); font-size: 1.25rem; line-height: 1.3; color: var(--color-forest-dark); margin-bottom: 0.6rem;">
                  ${p.title}
                </h4>
                <p style="font-size: 0.92rem; color: var(--color-charcoal-muted); line-height: 1.55; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; margin-bottom: 1.25rem;">
                  ${p.description}
                </p>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 0.85rem; border-top: 1px solid var(--color-border); font-size: 0.85rem;">
                <span style="font-weight: 600; color: var(--color-charcoal);">${p.author}</span>
                <span style="color: var(--color-forest);">${p.comments.length} replies</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- SECTION: SUSTAINABILITY FEATURE -->
    <section class="section-padding" style="background-color: var(--color-cream); border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border);">
      <div class="container">
        <div class="section-header text-center">
          <span class="section-eyebrow">Environmental Stewardship</span>
          <h2 class="section-title">Building a Better Future Together</h2>
          <p class="section-desc">Our proposed centre embeds sustainable regeneration principles into every corner of the former surgery, aligned with key United Nations Sustainable Development Goals.</p>
        </div>

        <div class="sdg-grid">
          ${sustainabilitySDGs.map(sdg => `
            <div class="sdg-card">
              <div class="sdg-number-badge" style="color: ${sdg.color};">
                <span>SDG ${sdg.sdgNumber}</span>
              </div>
              <h3 class="sdg-card-title">${sdg.title}</h3>
              <p class="sdg-card-tagline">${sdg.tagline}</p>
              <ul class="sdg-list">
                ${sdg.objectives.map(obj => `<li>${obj}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>

        <div style="text-align: center; margin-top: 3rem;">
          <a href="#sustainability" class="btn btn-forest btn-lg">
            Explore Our Sustainability Strategy ${getIcon('arrowRight', 'w-5 h-5', 20)}
          </a>
        </div>
      </div>
    </section>

    <!-- SECTION: RESOURCE SHARING (BORROW. SHARE. REUSE.) -->
    <section class="section-padding" style="background-color: #FFFFFF;">
      <div class="container">
        <div class="story-grid" style="align-items: center;">
          <div>
            <span class="section-eyebrow">Circular Economy</span>
            <h2 class="section-title">Borrow. Share. Reuse.</h2>
            <p style="font-size: 1.1rem; line-height: 1.7; color: var(--color-charcoal); margin-bottom: 1.25rem;">
              Why buy an electric drill you will only use for 12 minutes, or a garden hedge trimmer you only need once a season? 
            </p>
            <p style="font-size: 0.98rem; line-height: 1.65; color: var(--color-charcoal-muted); margin-bottom: 2rem;">
              Our community lending library provides free 7-day loans of tools, gardening equipment, sewing machines, outdoor games, and specialist books. By sharing what we have, we reduce household expenses, prevent unnecessary consumption, and build a resilient circular neighbourhood in Winchester.
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 2rem;">
              <span class="badge badge-cream">Gardening Equipment</span>
              <span class="badge badge-cream">Tools & DIY</span>
              <span class="badge badge-cream">Arts & Crafts</span>
              <span class="badge badge-cream">Sports & Games</span>
              <span class="badge badge-cream">Ecological Books</span>
            </div>
            <a href="#resources" class="btn btn-terracotta btn-lg">
              Explore The Lending Library ${getIcon('arrowRight', 'w-5 h-5', 20)}
            </a>
          </div>

          <div class="lending-photo-grid">
            <img 
              src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80" 
              alt="Community tool sharing" 
            />
            <img 
              src="https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?auto=format&fit=crop&w=600&q=80" 
              alt="Gardening equipment library" 
            />
            <img 
              src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80" 
              alt="Community books and flora guides" 
            />
            <img 
              src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80" 
              alt="Sewing machine and craft equipment" 
            />
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderActivitiesPageView() {
  return `
    <div class="page-banner">
      <div class="container">
        <span class="section-eyebrow">Programme Directory</span>
        <h1 class="serif-heading page-banner-title">Activities & Events</h1>
        <p class="page-banner-lead">
          Discover workshops, skill-shares, and wellbeing sessions taking place at the former Old St Clement’s Surgery. All sessions are either free or low-cost with all materials provided.
        </p>
      </div>
    </div>

    <section class="section-padding" style="background-color: var(--color-offwhite);">
      <div class="container">
        <!-- Filter Bar -->
        <div id="activitiesFilterBar"></div>

        <!-- Header count -->
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1.5rem;">
          <div id="activitiesResultCount" style="font-size: 0.95rem; color: var(--color-charcoal-muted);"></div>
          <button type="button" class="btn btn-terracotta btn-sm" onclick="window.WCC.openBookingModal()">
            ${getIcon('calendar', 'w-4 h-4', 16)} Book an Activity
          </button>
        </div>

        <!-- Grid Container -->
        <div id="activitiesGridContainer" class="activities-grid"></div>
      </div>
    </section>
  `;
}

export function renderCommunityPageView() {
  return `
    <div class="page-banner">
      <div class="container">
        <div class="section-header-row">
          <div>
            <span class="section-eyebrow">Winchester Digital Noticeboard</span>
            <h1 class="serif-heading page-banner-title">Community Noticeboard</h1>
            <p class="page-banner-lead">
              Share local updates, organise volunteer initiatives, ask for recommendations, and connect with fellow residents across Winchester.
            </p>
          </div>
          <button type="button" class="btn btn-forest btn-lg" id="btnOpenCreatePostModal">
            ${getIcon('plus', 'w-5 h-5', 20)} Create a Post
          </button>
        </div>
      </div>
    </div>

    <section class="section-padding" style="background-color: var(--color-offwhite);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr; gap: 1.5rem;">
          <!-- Search & Category Filters -->
          <div style="background: #FFFFFF; border-radius: var(--radius-md); padding: 1.25rem; border: 1px solid var(--color-border); box-shadow: var(--shadow-subtle);">
            <div style="position: relative; margin-bottom: 1rem;">
              <span style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--color-charcoal-muted);">
                ${getIcon('search', 'w-5 h-5', 20)}
              </span>
              <input 
                type="text" 
                id="communitySearchInput" 
                placeholder="Search discussions, volunteering, seed swaps..." 
                class="form-input" 
                style="padding-left: 2.75rem; background-color: var(--color-offwhite);"
              />
            </div>

            <div>
              <div style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-charcoal-muted); margin-bottom: 0.6rem;">
                Filter Discussions By Category
              </div>
              <div id="communityCategoryPills" class="mobile-scroll-pills"></div>
            </div>
          </div>

          <!-- Discussions List Header -->
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.4rem;">
            <div id="communityPostsCount" style="font-size: 0.95rem; font-weight: 600; color: var(--color-charcoal-muted);"></div>
            <span style="font-size: 0.82rem; color: var(--color-charcoal-muted);">
              Community moderated • Friendly Winchester etiquette
            </span>
          </div>

          <!-- Posts List -->
          <div id="communityPostsList" style="max-width: 880px; width: 100%;"></div>
        </div>
      </div>
    </section>
  `;
}

export function renderResourcesPageView() {
  return `
    <div class="page-banner">
      <div class="container">
        <span class="section-eyebrow">Community Lending Library</span>
        <h1 class="serif-heading page-banner-title">Borrow. Share. Reuse.</h1>
        <p class="page-banner-lead">
          A digital lending library reducing household costs and waste in Winchester. Borrow specialist DIY tools, gardening kit, sewing machines, camping games, and nature books for free with your Winchester card.
        </p>
      </div>
    </div>

    <section class="section-padding" style="background-color: var(--color-offwhite);">
      <div class="container">
        <!-- Search and Filter Bar -->
        <div style="background: #FFFFFF; border-radius: var(--radius-md); padding: 1.25rem; border: 1px solid var(--color-border); box-shadow: var(--shadow-subtle); margin-bottom: 1.75rem;">
          <div style="display: grid; grid-template-columns: 1fr; gap: 1rem; margin-bottom: 1rem;">
            <div style="position: relative;">
              <span style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--color-charcoal-muted);">
                ${getIcon('search', 'w-5 h-5', 20)}
              </span>
              <input 
                type="text" 
                id="lendingSearchInput" 
                placeholder="Search tools, garden kit, sewing machines..." 
                class="form-input" 
                style="padding-left: 2.75rem; background-color: var(--color-offwhite);"
              />
            </div>
          </div>

          <div>
            <div style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-charcoal-muted); margin-bottom: 0.6rem;">
              Filter Resources By Category
            </div>
            <div id="lendingCategoryFilters" class="mobile-scroll-pills" style="margin-bottom: 0.9rem;"></div>
            
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.65rem; padding-top: 0.75rem; border-top: 1px solid var(--color-border);">
              <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; cursor: pointer;">
                <input type="checkbox" id="lendingAvailableOnly" style="accent-color: var(--color-forest); width: 20px; height: 20px; flex-shrink: 0;" />
                <span>Only items available for immediate pickup</span>
              </label>
              <div id="lendingResultsCount" style="font-size: 0.88rem; color: var(--color-charcoal-muted);"></div>
            </div>
          </div>
        </div>

        <!-- Catalog Grid -->
        <div id="lendingCatalogGrid" class="activities-grid"></div>
      </div>
    </section>
  `;
}

export function renderSustainabilityPageView() {
  return `
    <div class="page-banner">
      <div class="container">
        <span class="section-eyebrow">Ecological Vision & Strategy</span>
        <h1 class="serif-heading page-banner-title">Sustainability at Our Heart</h1>
        <p class="page-banner-lead">
          How transforming the former Old St Clement’s Surgery demonstrates the power of circular design, community stewardship, and urban regeneration.
        </p>
      </div>
    </div>

    <!-- SECTIONS 1 TO 7 -->
    <section class="section-padding" style="background-color: #FFFFFF;">
      <div class="container container-narrow">
        
        <!-- 1. Vision -->
        <div style="margin-bottom: 4rem;">
          <span class="badge badge-forest" style="margin-bottom: 0.5rem;">01 • Vision</span>
          <h2 class="serif-heading" style="font-size: 2.2rem; color: var(--color-forest-dark); margin-bottom: 1rem;">
            Our Sustainability Vision
          </h2>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--color-charcoal); margin-bottom: 1rem;">
            Climate action and inclusive growth are not abstract concepts—they begin in our local neighbourhoods. Our proposed Winchester Social hub demonstrates that sustainable urban living can be warm, sociable, and accessible to every citizen.
          </p>
          <p style="font-size: 1rem; line-height: 1.65; color: var(--color-charcoal-muted);">
            By integrating resource sharing, circular repair workshops, clean mobility links, and energy-efficient retrofitting, the centre acts as a real-world living laboratory for university research and civic innovation.
          </p>
        </div>

        <!-- 2. Building Regeneration -->
        <div style="margin-bottom: 4rem;">
          <span class="badge badge-forest" style="margin-bottom: 0.5rem;">02 • Adaptive Reuse</span>
          <h2 class="serif-heading" style="font-size: 2.2rem; color: var(--color-forest-dark); margin-bottom: 1rem;">
            Sustainable Building Regeneration
          </h2>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--color-charcoal); margin-bottom: 1rem;">
            The greenest building is the one that already exists. Demolishing the former Old St Clement’s Surgery would release hundreds of tonnes of embodied carbon and send historic masonry to Hampshire landfill.
          </p>
          <div style="background-color: var(--color-offwhite); border-left: 4px solid var(--color-forest); padding: 1.25rem 1.5rem; border-radius: var(--radius-sm); margin-bottom: 1rem; font-size: 0.95rem;">
            <strong>Proposed Architectural Approach:</strong>
            <ul style="margin-top: 0.5rem; margin-left: 1.25rem; display: flex; flex-direction: column; gap: 0.35rem;">
              <li>Preserving the historic brickwork facade and structural timber frame.</li>
              <li>Installing secondary glazing on draughty sash windows to preserve exterior heritage aesthetics while reducing heat loss.</li>
              <li>Using non-toxic, locally sourced Hampshire sheep’s wool and breathable wood fibre insulation in loft cavities.</li>
            </ul>
          </div>
        </div>

        <!-- 3. Energy Efficiency -->
        <div style="margin-bottom: 4rem;">
          <span class="badge badge-forest" style="margin-bottom: 0.5rem;">03 • Clean Power</span>
          <h2 class="serif-heading" style="font-size: 2.2rem; color: var(--color-forest-dark); margin-bottom: 1rem;">
            Energy Efficiency & Proposed Micro-Generation
          </h2>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--color-charcoal); margin-bottom: 1rem;">
            Our environmental engineering proposals target net-zero operational carbon by implementing a strict "fabric-first" hierarchy:
          </p>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem;">
            <div class="card" style="padding: 1.25rem;">
              <h4 style="font-weight: 700; color: var(--color-forest-dark); margin-bottom: 0.4rem;">Proposed Heat Pumps</h4>
              <p style="font-size: 0.88rem; color: var(--color-charcoal-muted);">Replacing obsolete gas boilers with quiet, low-temperature air-source heat pumps.</p>
            </div>
            <div class="card" style="padding: 1.25rem;">
              <h4 style="font-weight: 700; color: var(--color-forest-dark); margin-bottom: 0.4rem;">Rooftop Solar PV</h4>
              <p style="font-size: 0.88rem; color: var(--color-charcoal-muted);">Evaluating a 15kW rooftop solar array on the unshaded south-facing pitched roof.</p>
            </div>
            <div class="card" style="padding: 1.25rem;">
              <h4 style="font-weight: 700; color: var(--color-forest-dark); margin-bottom: 0.4rem;">Smart LED Automation</h4>
              <p style="font-size: 0.88rem; color: var(--color-charcoal-muted);">Presence-sensing circadian LED fixtures reducing lighting power consumption by 70%.</p>
            </div>
          </div>
        </div>

        <!-- 4. Waste Reduction -->
        <div style="margin-bottom: 4rem;">
          <span class="badge badge-forest" style="margin-bottom: 0.5rem;">04 • Circular Practice</span>
          <h2 class="serif-heading" style="font-size: 2.2rem; color: var(--color-forest-dark); margin-bottom: 1rem;">
            Waste Reduction & Repair Culture
          </h2>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--color-charcoal); margin-bottom: 1rem;">
            Our building operates under a strict Zero Single-Use policy. Through the Winchester Repair Café and community textile workshops, we actively fight planned obsolescence.
          </p>
          <p style="font-size: 1rem; line-height: 1.65; color: var(--color-charcoal-muted);">
            All organic kitchen food scraps from our coffee mornings are composted on-site for the courtyard vegetable planters, closing the organic nutrient loop.
          </p>
        </div>

        <!-- 5. Community Gardening -->
        <div style="margin-bottom: 4rem;">
          <span class="badge badge-forest" style="margin-bottom: 0.5rem;">05 • Biodiversity</span>
          <h2 class="serif-heading" style="font-size: 2.2rem; color: var(--color-forest-dark); margin-bottom: 1rem;">
            Urban Pollinator Courtyard & Rainwater Harvesting
          </h2>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--color-charcoal); margin-bottom: 1rem;">
            The former asphalt parking apron behind the surgery will be de-paved to create a rich micro-climate garden featuring:
          </p>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.95rem; margin-bottom: 1rem;">
            <li style="display: flex; gap: 0.5rem;">🌿 <strong>Native chalk flora:</strong> Campanula, wild thyme, and cowslips supporting Hampshire solitary bees.</li>
            <li style="display: flex; gap: 0.5rem;">🌧️ <strong>Rainwater harvesting:</strong> 2,000-litre rainwater butts collecting roof runoff for garden irrigation.</li>
            <li style="display: flex; gap: 0.5rem;">🪵 <strong>Bug hotels & hedgehog highways:</strong> Safe urban wildlife passages between Upper Brook Street gardens.</li>
          </ul>
        </div>

        <!-- 6. Resource Sharing -->
        <div style="margin-bottom: 4rem;">
          <span class="badge badge-forest" style="margin-bottom: 0.5rem;">06 • Resource Sharing</span>
          <h2 class="serif-heading" style="font-size: 2.2rem; color: var(--color-forest-dark); margin-bottom: 1rem;">
            Democratising Tools & Shared Ownership
          </h2>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--color-charcoal); margin-bottom: 1rem;">
            Resource sharing directly reduces material extraction and emissions. By pooling high-quality tools, appliances, and educational equipment in our lending library, Winchester residents avoid hundreds of redundant consumer purchases every year.
          </p>
        </div>

        <!-- 7. Sustainable Transport -->
        <div style="margin-bottom: 4rem;">
          <span class="badge badge-forest" style="margin-bottom: 0.5rem;">07 • Mobility</span>
          <h2 class="serif-heading" style="font-size: 2.2rem; color: var(--color-forest-dark); margin-bottom: 1rem;">
            Zero-Carbon Travel & Public Transport
          </h2>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--color-charcoal); margin-bottom: 1rem;">
            Positioned directly across from Winchester Bus Station and a 10-minute walk from Winchester Railway Station, our centre has arguably the highest public transport accessibility in Hampshire.
          </p>
          <p style="font-size: 1rem; line-height: 1.65; color: var(--color-charcoal-muted);">
            The site proposal incorporates 24 sheltered bike hoops, an electric cargo-bike loan scheme for transporting heavy library equipment, and step-free pedestrian connections to High Street.
          </p>
        </div>

      </div>
    </section>

    <!-- UN SDGS SECTION -->
    <section class="section-padding" style="background-color: var(--color-cream); border-top: 1px solid var(--color-border);">
      <div class="container">
        <div class="section-header text-center">
          <span class="section-eyebrow">Global Goals • Local Action</span>
          <h2 class="section-title">United Nations Sustainable Development Goals</h2>
          <p class="section-desc">
            Our university regeneration proposal explicitly maps operational targets to three core UN SDGs. All initiatives represent proposed project ambitions.
          </p>
        </div>

        <div class="sdg-grid">
          ${sustainabilitySDGs.map(sdg => `
            <div class="sdg-card" style="border-top: 5px solid ${sdg.color};">
              <div class="sdg-number-badge" style="color: ${sdg.color};">
                <span>SDG ${sdg.sdgNumber}</span>
              </div>
              <h3 class="sdg-card-title">${sdg.title}</h3>
              <p class="sdg-card-tagline">${sdg.tagline}</p>
              <ul class="sdg-list">
                ${sdg.objectives.map(o => `<li>${o}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderLocalInfoPageView() {
  return `
    <div class="page-banner">
      <div class="container">
        <span class="section-eyebrow">Civic & Community Directory</span>
        <h1 class="serif-heading page-banner-title">Winchester Local Information</h1>
        <p class="page-banner-lead">
          A verified reference directory for public services, council contacts, recycling centres, housing support, and volunteer networks across Winchester and Hampshire.
        </p>
      </div>
    </div>

    <section class="section-padding" style="background-color: var(--color-offwhite);">
      <div class="container">
        <div class="local-info-grid">
          ${localServicesData.map(serv => `
            <div class="card" style="padding: 1.35rem; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <span class="badge badge-forest" style="margin-bottom: 0.75rem;">${serv.category}</span>
                <h3 style="font-family: var(--font-heading); font-size: 1.4rem; color: var(--color-forest-dark); margin-bottom: 0.6rem;">
                  ${serv.name}
                </h3>
                <p style="font-size: 0.92rem; line-height: 1.6; color: var(--color-charcoal); margin-bottom: 1.25rem;">
                  ${serv.description}
                </p>

                <div style="background-color: var(--color-offwhite); border-radius: var(--radius-sm); padding: 0.85rem 1rem; border: 1px solid var(--color-border); font-size: 0.85rem; display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1.25rem;">
                  <div style="display: flex; gap: 0.5rem; align-items: flex-start;">
                    <span style="color: var(--color-forest);">${getIcon('mapPin', 'w-4 h-4', 16)}</span>
                    <span style="color: var(--color-charcoal);">${serv.address}</span>
                  </div>
                  <div style="display: flex; gap: 0.5rem; align-items: center;">
                    <span style="color: var(--color-forest);">${getIcon('phone', 'w-4 h-4', 16)}</span>
                    <span style="color: var(--color-charcoal); font-weight: 600;">${serv.phone}</span>
                  </div>
                  <div style="display: flex; gap: 0.5rem; align-items: center;">
                    <span style="color: var(--color-forest);">${getIcon('clock', 'w-4 h-4', 16)}</span>
                    <span style="color: var(--color-charcoal-muted);">${serv.openingHours}</span>
                  </div>
                </div>
              </div>

              <div style="padding-top: 0.85rem; border-top: 1px solid var(--color-border); display: flex; justify-content: flex-end;">
                <a href="${serv.website}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="display: inline-flex; align-items: center; gap: 0.4rem;">
                  Visit Official Website ${getIcon('externalLink', 'w-3.5 h-3.5', 14)}
                </a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderFindUsPageView() {
  return `
    <div class="page-banner">
      <div class="container">
        <span class="section-eyebrow">Location & Accessibility</span>
        <h1 class="serif-heading page-banner-title">Find Us in Winchester</h1>
        <p class="page-banner-lead">
          Situated in the heart of Winchester at the former Old St Clement’s Surgery, directly across from Winchester Bus Station.
        </p>
      </div>
    </div>

    <section class="section-padding" style="background-color: #FFFFFF;">
      <div class="container">
        
        <!-- MAP AND KEY DETAILS -->
        <div class="find-us-grid">
          
          <!-- Map Canvas Container -->
          <div class="find-us-map-wrap" id="winchesterMapContainer">
            <!-- Leaflet / SVG Map injected here -->
          </div>

          <!-- Address & Hours Box -->
          <div class="mobile-card-pad" style="background-color: var(--color-offwhite); border-radius: var(--radius-md); border: 1px solid var(--color-border); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <span class="badge badge-forest" style="margin-bottom: 0.75rem;">Proposed Location</span>
              <h2 style="font-family: var(--font-heading); font-size: 1.65rem; color: var(--color-forest-dark); margin-bottom: 0.5rem;">
                Former Old St Clement’s Surgery
              </h2>
              <p style="font-size: 0.95rem; color: var(--color-charcoal-muted); margin-bottom: 1.5rem;">
                Upper Brook Street / Tanner Street, Winchester, Hampshire, SO23 8HN
              </p>

              <div style="margin-bottom: 1.5rem; font-size: 0.92rem;">
                <div style="font-weight: 700; margin-bottom: 0.5rem; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em; color: var(--color-terracotta-dark);">
                  Proposed Operating Hours
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.4rem;">
                  <div style="display: flex; justify-content: space-between; gap: 0.5rem; padding-bottom: 0.35rem; border-bottom: 1px dashed var(--color-border);">
                    <span>Monday – Friday</span>
                    <strong style="color: var(--color-forest); white-space: nowrap;">08:30 – 20:00</strong>
                  </div>
                  <div style="display: flex; justify-content: space-between; gap: 0.5rem; padding-bottom: 0.35rem; border-bottom: 1px dashed var(--color-border);">
                    <span>Saturday</span>
                    <strong style="color: var(--color-forest); white-space: nowrap;">09:00 – 18:00</strong>
                  </div>
                  <div style="display: flex; justify-content: space-between; gap: 0.5rem; padding-bottom: 0.35rem; border-bottom: 1px dashed var(--color-border);">
                    <span>Sunday & Bank Holidays</span>
                    <strong style="color: var(--color-forest); white-space: nowrap;">10:00 – 16:00</strong>
                  </div>
                </div>
              </div>

              <div style="font-size: 0.9rem; color: var(--color-charcoal);">
                <div style="font-weight: 700; color: var(--color-terracotta-dark); text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 0.4rem;">
                  Direct Enquiries
                </div>
                <div style="display: flex; gap: 0.5rem; align-items: flex-start; margin-bottom: 0.4rem;">
                  <span style="flex-shrink: 0; margin-top: 2px;">${getIcon('mail', 'w-4 h-4', 16)}</span>
                  <span class="wrap-anywhere">hello@winchestersocial.org.uk</span>
                </div>
                <div style="display: flex; gap: 0.5rem; align-items: center;">
                  <span style="flex-shrink: 0;">${getIcon('phone', 'w-4 h-4', 16)}</span>
                  <span>01962 800 240 (Proposal Office)</span>
                </div>
              </div>
            </div>

            <div style="padding-top: 1.5rem; border-top: 1px solid var(--color-border); margin-top: 1.5rem;">
              <a href="#activities" class="btn btn-terracotta" style="width: 100%;">
                ${getIcon('calendar', 'w-4 h-4', 16)} Book an Activity Today
              </a>
            </div>
          </div>

        </div>

        <!-- DIRECTIONS & TRAVEL MODES -->
        <div style="margin-bottom: 4rem;">
          <h2 class="serif-heading" style="font-size: 2.2rem; color: var(--color-forest-dark); margin-bottom: 1.5rem;">
            Getting Here by Sustainable Transport
          </h2>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;">
            <!-- Bus -->
            <div class="card" style="padding: 1.5rem;">
              <div style="color: var(--color-terracotta); margin-bottom: 0.75rem;">
                ${getIcon('bus', 'w-7 h-7', 28)}
              </div>
              <h3 style="font-family: var(--font-heading); font-size: 1.35rem; margin-bottom: 0.5rem; color: var(--color-forest-dark);">
                From Winchester Bus Station (1 Min)
              </h3>
              <p style="font-size: 0.92rem; line-height: 1.6; color: var(--color-charcoal-muted);">
                Exit the bus bays towards Upper Brook Street. Cross the pedestrian pelican crossing directly into our courtyard timber gateway. All regional buses (Stagecoach 1, E1, 64, 69) terminate here.
              </p>
            </div>

            <!-- Train -->
            <div class="card" style="padding: 1.5rem;">
              <div style="color: var(--color-forest); margin-bottom: 0.75rem;">
                ${getIcon('mapPin', 'w-7 h-7', 28)}
              </div>
              <h3 style="font-family: var(--font-heading); font-size: 1.35rem; margin-bottom: 0.5rem; color: var(--color-forest-dark);">
                From Winchester Railway Station (10-12 Mins)
              </h3>
              <p style="font-size: 0.92rem; line-height: 1.6; color: var(--color-charcoal-muted);">
                A gentle downhill walk via City Road, Jewry Street, and St George's Street. Alternatively, hop on any inbound town service from the station forecourt to the Bus Station (4 mins).
              </p>
            </div>

            <!-- Walking & Cycling -->
            <div class="card" style="padding: 1.5rem;">
              <div style="color: var(--color-forest); margin-bottom: 0.75rem;">
                ${getIcon('bike', 'w-7 h-7', 28)}
              </div>
              <h3 style="font-family: var(--font-heading); font-size: 1.35rem; margin-bottom: 0.5rem; color: var(--color-forest-dark);">
                Walking & Cycling (NCN Route 23)
              </h3>
              <p style="font-size: 0.92rem; line-height: 1.6; color: var(--color-charcoal-muted);">
                Just 200m from Winchester High Street via Silver Hill or St Maurice’s Covert. We offer 24 sheltered bike racks, a public tyre pump, and tool repair stand in our front courtyard.
              </p>
            </div>
          </div>
        </div>

        <!-- ACCESSIBILITY SECTION -->
        <div class="mobile-card-pad" style="background-color: var(--color-cream); border-radius: var(--radius-md); border: 1px solid var(--color-border); margin-bottom: 3rem;">
          <div style="display: flex; gap: 0.75rem; align-items: center; margin-bottom: 1rem;">
            <div style="color: var(--color-forest); flex-shrink: 0;">${getIcon('info', 'w-6 h-6', 24)}</div>
            <h2 class="serif-heading" style="font-size: 1.75rem; color: var(--color-forest-dark); margin: 0;">
              Accessibility Commitment
            </h2>
          </div>
          <p style="font-size: 0.98rem; line-height: 1.65; color: var(--color-charcoal); margin-bottom: 1.25rem;">
            In line with university inclusive design standards, the proposed regeneration scheme guarantees universal step-free access throughout the building:
          </p>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 1rem; font-size: 0.92rem;">
            <div style="background: #FFFFFF; padding: 1.15rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
              <strong>Step-Free Level Access:</strong> Automated wide entrance doors from Upper Brook Street with flush threshold paving.
            </div>
            <div style="background: #FFFFFF; padding: 1.15rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
              <strong>Changing Places Toilet:</strong> Dedicated hoist, height-adjustable adult changing bench, and emergency alert pull cord.
            </div>
            <div style="background: #FFFFFF; padding: 1.15rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
              <strong>Hearing Induction Loops:</strong> Installed across the Main Community Hall, Café Counter, and Studio 1.
            </div>
            <div style="background: #FFFFFF; padding: 1.15rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
              <strong>Quiet Sensory Breakout:</strong> Low sensory lighting and noise-reduced reading room for neurodivergent visitors.
            </div>
          </div>
        </div>

        <!-- CONTACT & ENQUIRY FORM -->
        <div class="mobile-card-pad" style="max-width: 700px; margin: 0 auto; background: #FFFFFF; border-radius: var(--radius-md); border: 1px solid var(--color-border); box-shadow: var(--shadow-card);">
          <div style="text-align: center; margin-bottom: 1.75rem;">
            <span class="section-eyebrow">Get In Touch</span>
            <h2 class="serif-heading" style="font-size: 1.75rem; color: var(--color-forest-dark); margin-bottom: 0.5rem;">Send a Message to the Project Team</h2>
            <p style="font-size: 0.95rem; color: var(--color-charcoal-muted);">Have questions about our university regeneration proposal or want to propose a community activity?</p>
          </div>

          <form id="contactEnquiryForm">
            <div class="responsive-2col">
              <div class="form-group">
                <label class="form-label">Your Name *</label>
                <input type="text" id="contactName" class="form-input" required placeholder="e.g. Rachel Adams" />
              </div>
              <div class="form-group">
                <label class="form-label">Email Address *</label>
                <input type="email" id="contactEmail" class="form-input" required placeholder="e.g. rachel@example.com" />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Enquiry Topic</label>
              <select id="contactTopic" class="form-select">
                <option value="General Community Question">General Community Question</option>
                <option value="Proposing a Workshop or Class">Proposing a Workshop or Class</option>
                <option value="Volunteering with the Centre">Volunteering with the Centre</option>
                <option value="Lending Library Donation">Lending Library Tool Donation</option>
                <option value="University Regeneration Proposal Query">University Regeneration Proposal Query</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Message *</label>
              <textarea id="contactMessage" class="form-textarea" required placeholder="Tell us how we can help or how you'd like to get involved..."></textarea>
            </div>

            <button type="submit" class="btn btn-terracotta btn-lg" style="width: 100%;">
              Send Message ${getIcon('arrowRight', 'w-4 h-4', 16)}
            </button>
          </form>
        </div>

      </div>
    </section>
  `;
}
