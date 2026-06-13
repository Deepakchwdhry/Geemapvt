# GEMMA Student Portfolio — Project Report

## 1. Theme & Architecture
For this assignment, I designed a **Custom Single-Page Application (SPA)** theme from scratch rather than relying on a pre-built template. 

**Key Architectural Decision (Dynamic Rendering):**
To fulfill the requirement of scalability and batch processing for multiple students, I restructured the entire architecture to be **100% data-driven**. 
- All hardcoded HTML content was removed.
- A centralized `data.json` file now acts as the single source of truth, containing all student data (Student Info, Verification Docs, Contact Info, Portfolio Sections).
- Vanilla JavaScript dynamically fetches this JSON payload and renders the entire UI instantly.

## 2. Plugins & Libraries Used
To maintain high performance and demonstrate core frontend skills, the project relies heavily on custom Vanilla CSS and JS. However, the following external assets were utilized:
- **Google Fonts (Outfit):** Chosen for its modern, clean, and highly readable geometric sans-serif aesthetic.
- **FontAwesome (v6.5.0):** Used for scalable vector icons across the clubs, achievements, and contact sections.
- **Unsplash API (Images):** Used for high-quality, professional placeholder images for student avatars, projects, and certificates.

## 3. Design Decisions & UI/UX Features
The portfolio was built with a focus on a "WOW" factor, utilizing premium modern web design trends:
- **Profile Switcher:** Added a dynamic student profile switcher in the navigation bar to demonstrate how seamlessly the application parses batch JSON data. Switching profiles instantly updates all text, images, and custom theme colors.
- **Glassmorphism:** Implemented translucent panels with background blurs (`backdrop-filter: blur`) to create a deep, layered, and premium aesthetic.
- **Dynamic Theme Colors:** Each student in the JSON can define their own primary, secondary, and accent colors. The CSS variables update dynamically via JavaScript to brand the page to the specific student.
- **Interactive Elements:** 
  - An animated particle canvas background.
  - Floating 3D statistics cards on the hero image.
  - SVG Circular progress charts for academic performance.
  - Scroll-reveal animations for all sections.
  - A custom Lightbox gallery for certificates.
- **Admin/Verification Integration:** Added a dedicated "Verification Documents" and "School Administration" section to explicitly map the requested fields (Letter of Recommendation, Pay Receipt, School ID, Principal Contact, Parent Contact).

## 4. Challenges Faced & Solutions
1. **Challenge:** Ensuring smooth transitions when swapping entirely new student datasets dynamically without page reloads.
   **Solution:** Implemented a brief CSS fade-out animation on the `<main>` container, updated the DOM elements during the hidden state, updated the CSS custom properties for the theme colors, and then faded the content back in while re-triggering the scroll animations.
   
2. **Challenge:** Handling broken image links from legacy placeholder URLs.
   **Solution:** Updated the JSON payload to use the latest Unsplash image query parameters (`?w=800&q=80&fit=crop&auto=format`), ensuring all images load reliably and are optimized for performance.

3. **Challenge:** Making complex layouts (like the achievements timeline and verification panels) fully mobile responsive.
   **Solution:** Extensively used CSS Grid and Flexbox with fluid typography and media queries to ensure the layout gracefully degrades on smaller screens, converting horizontal timelines into vertical stacks and stacking grid columns.
