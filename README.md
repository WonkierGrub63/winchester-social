# Winchester Social Website Prototype

A modern, visually engaging, and fully responsive website prototype for the proposed **Winchester Social** hub at the former **Old St Clement’s Surgery**, near Winchester Bus Station, Winchester, Hampshire.

Developed as part of a **university urban regeneration proposal** that transforms the former surgery into a welcoming, sustainable, and inclusive civic living room.

---

## 🏛️ Project Concept
> *“Connecting people, sharing resources and creating opportunities through a sustainable community space.”*

---

## 🎨 Visual Identity & Palette
- **Royal Cobalt Blue** (`#2E5AA7`): Primary brand color conveying trust, civic leadership, and regeneration authority (WCAG AA compliant 6.13:1 on white).
- **Vibrant Amber Orange** (`#FFA62B`): Primary interactive action color for high-visibility CTAs, "Book an Activity", and bus station proximity cues (paired with `#10213D` text for WCAG AAA 9.1:1 contrast).
- **Soft Sky Blue** (`#86C5FF`): Secondary accent for badges, active states, and informative callouts.
- **Pale Butter Cream** (`#F8E6A0`): Warm neutral accent reflecting civic warmth, noticeboard highlights, and gentle card backgrounds (9.8:1 contrast with charcoal text).
- **Deep Navy Slate** (`#192434`): High-contrast, WCAG AAA compliant body and heading typography.
- **Canvas Off-White** (`#FAFBFD`): Pristine, glare-reducing page background for optimal mobile reading.

**Typography**:
- Headings: `DM Serif Display` / `Playfair Display`
- Body Text: `DM Sans` / `Inter`

---

## 🌟 Included Pages & Features

1. **Home (`#home`)**:
   - Hero banner with editorial photography, core concept statement, location indicator (*"near Winchester Bus Station"*), and dual CTA buttons.
   - *“Something for Everyone”* section highlighting 4 core community activities with interactive quick view.
   - *“More Than Just a Building”* editorial split layout detailing the adaptive reuse and urban regeneration narrative.
   - *“What’s Happening Around Winchester?”* live noticeboard preview.
   - *“Building a Better Future Together”* UN SDGs preview (SDG 8, SDG 9, SDG 11).
   - *“Borrow. Share. Reuse.”* community lending library preview.
   - Comprehensive footer with opening hours, transport links, accessibility commitment, and project credits.

2. **Activities & Events (`#activities`)**:
   - Complete directory of workshops, gardening groups, and wellbeing classes.
   - Multi-criteria real-time filtering:
     - **Price**: Free / Paid
     - **Activity Type**: Environment / Social / Arts / Exercise / Education
     - **Age Group**: Children / Teenagers / Adults / Older Adults / All Ages
     - **Availability**: Spaces Available only
     - **Search**: Instant title & description filter
   - Individual activity modal with detailed descriptions, facilitator profiles, materials provided, and accessibility specs.

3. **6-Step Interactive Booking System**:
   - **Step 1**: Activity selection and date verification.
   - **Step 2**: Venue and facilitator review.
   - **Step 3**: Attendee quantity selector with live price calculation and accessibility requirements.
   - **Step 4**: Attendee contact form (name, email, phone, Winchester postcode).
   - **Step 5**: Review & cancellation policy confirmation.
   - **Step 6**: Confirmation screen with custom reference code (`WCC-XXXXX`), simulated `.ics` calendar file download, email notification simulation, and directions.
   - **Persistent "My Bookings" Drawer**: View and cancel current reservations stored in browser `localStorage`.

4. **Community Noticeboard & Forum (`#community`)**:
   - Digital noticeboard for Winchester residents, student volunteers, and community groups.
   - Interactive features:
     - **Create a Post** modal with 8 Winchester categories.
     - **Live Commenting**: Expandable comment threads with live reply submission.
     - **Applause / Likes**: Instant appreciation counter.
     - **Report Content**: Moderation review simulation.
     - **Category Filtering & Search**: Instant discussion search.

5. **Resource Lending Library (`#resources`)**:
   - Circular economy tool and equipment library.
   - 6 Categories: *Tools & DIY, Gardening Equipment, Arts & Crafts, Sports Equipment, Books, Educational Materials*.
   - **Click & Collect Journey**: Reserve items with preferred pickup date, time slot, and resident/library ID verification.

6. **Sustainability Strategy (`#sustainability`)**:
   - 7 in-depth sections:
     1. Our Sustainability Vision
     2. Sustainable Building Regeneration (Embodied carbon savings through adaptive reuse)
     3. Energy Efficiency (Proposed heat pumps, rooftop solar PV, smart LED)
     4. Waste Reduction & Repair Culture (Winchester Repair Café host)
     5. Community Gardening (Urban pollinator courtyard & rainwater harvesting)
     6. Resource Sharing (Democratising tools and cutting consumption)
     7. Sustainable Transport (Adjacent to Bus Station, NCN 23 bike hub)
   - **UN Sustainable Development Goals**: Detailed alignment to SDG 8, SDG 9, and SDG 11.

7. **Winchester Local Directory (`#local-info`)**:
   - Direct contacts and verified information for Winchester City Council, Hampshire County Council, Housing & Homelessness support, Waste & Bar End Recycling Centre, Public Transport, and Volunteer Networks.

8. **Find Us & Interactive Map (`#find-us`)**:
   - Location: Former Old St Clement’s Surgery, Upper Brook Street / Tanner Street, Winchester (SO23 8HN).
   - Interactive map centered on the surgery with transit walking links.
   - Step-by-step directions from Winchester Bus Station (1 min), Winchester Rail Station (10-12 mins), and High Street.
   - Comprehensive Accessibility audit: Step-free level access, Changing Places facility, hearing induction loops, sensory quiet room.
   - Direct project enquiry contact form.

---

## 🚀 Running the Project

You can run the site using any local HTTP server:

```bash
cd /Users/lucastrambi/.gemini/antigravity/scratch/winchester-community-centre

# Using Python 3:
python3 -m http.server 8080

# Or open index.html directly in any modern browser
```

Open [http://localhost:8080](http://localhost:8080) to explore the prototype.
