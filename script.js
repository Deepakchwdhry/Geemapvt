/* ==========================================================================
   GEMMA Student Portfolio — Dynamic Renderer
   Loads all content from data.json and renders each section dynamically.
   ========================================================================== */

let portfolioData = null;
let activeStudentIndex = 0;
let testimonialIndex = 0;

// ─── Bootstrap ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initParticles();
    fetch('data.json')
        .then(r => r.json())
        .then(data => {
            portfolioData = data;
            buildProfileSwitcher(data.students);
            loadStudent(0);
            initNavbar();
            initHamburger();
            initScrollReveal();
        })
        .catch(err => console.error('Failed to load data.json:', err));
});

// ─── Theme ───────────────────────────────────────────────────────────────────
function initTheme() {
    const btn = document.getElementById('theme-toggle');
    const icon = btn.querySelector('i');
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (saved === 'dark' || (!saved && prefersDark)) {
        document.body.classList.replace('light-mode', 'dark-mode');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    btn.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark-mode');
        document.body.classList.replace(isDark ? 'dark-mode' : 'light-mode', isDark ? 'light-mode' : 'dark-mode');
        icon.classList.replace(isDark ? 'fa-sun' : 'fa-moon', isDark ? 'fa-moon' : 'fa-sun');
        localStorage.setItem('theme', isDark ? 'light' : 'dark');
    });
}

// ─── Profile Switcher ────────────────────────────────────────────────────────
function buildProfileSwitcher(students) {
    const dropdown = document.getElementById('profile-dropdown');
    const btn = document.getElementById('profile-switcher-btn');

    dropdown.innerHTML = students.map((s, i) => `
        <button class="profile-option ${i === 0 ? 'active' : ''}" data-index="${i}">
            <img src="${s.photo}" alt="${s.student_name}" loading="lazy">
            <div>
                <strong>${s.student_name}</strong>
                <span>${s.grade_class}</span>
            </div>
        </button>
    `).join('');

    btn.addEventListener('click', e => {
        e.stopPropagation();
        dropdown.classList.toggle('open');
    });

    document.addEventListener('click', () => dropdown.classList.remove('open'));

    dropdown.querySelectorAll('.profile-option').forEach(opt => {
        opt.addEventListener('click', e => {
            e.stopPropagation();
            const idx = parseInt(opt.dataset.index);
            dropdown.querySelectorAll('.profile-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            dropdown.classList.remove('open');
            loadStudent(idx);
        });
    });
}

// ─── Load Student ────────────────────────────────────────────────────────────
function loadStudent(index) {
    activeStudentIndex = index;
    const s = portfolioData.students[index];

    // Fade transition
    document.querySelector('main').classList.add('fade-out');
    setTimeout(() => {
        applyTheme(s.theme_colors);
        updateNavLogo(s);
        updateSwitcherLabel(s);
        renderHero(s);
        renderAbout(s);
        renderAcademics(s);
        renderClubs(s);
        renderAchievements(s);
        renderProjects(s);
        renderCertificates(s);
        renderSkills(s);
        renderBlog(s);
        renderTestimonials(s);
        renderContact(s);
        renderFooter(s);
        document.querySelector('main').classList.remove('fade-out');
        // Re-trigger scroll reveal and skill bars
        setTimeout(() => {
            triggerReveal();
            testimonialIndex = 0;
        }, 100);
    }, 300);
}

function applyTheme(colors) {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', colors.primary);
    root.style.setProperty('--secondary-color', colors.secondary);
    root.style.setProperty('--accent-color', colors.accent);
}

function updateNavLogo(s) {
    const initials = s.student_name.split(' ').map(n => n[0]).join('');
    document.getElementById('nav-logo').innerHTML = `${initials}<span>.</span>`;
    document.getElementById('footer-logo').innerHTML = `${initials}<span>.</span>`;
    document.title = `${s.student_name} | GEMMA Portfolio`;
}

function updateSwitcherLabel(s) {
    document.getElementById('switcher-label').textContent = s.student_name;
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function renderHero(s) {
    const el = document.getElementById('hero-content');
    el.innerHTML = `
        <div class="hero-text reveal-hero">
            <span class="badge"><i class="fa-solid fa-school"></i> ${s.grade_class} | ${s.school_name}</span>
            <h1>Hi, I'm <span class="highlight">${s.student_name}</span></h1>
            <h2><i class="fa-solid ${s.career_icon}"></i> ${s.career_goal}</h2>
            <p class="intro">"${s.intro}"</p>

            <div class="stats-row">
                <div class="stat-pill">
                    <span class="stat-num" data-target="${s.statistics.overall_percentage}">0</span>
                    <span class="stat-pct">%</span>
                    <small>Overall</small>
                </div>
                <div class="stat-pill">
                    <span class="stat-num" data-target="${s.statistics.awards_count}">0</span>
                    <span class="stat-pct">+</span>
                    <small>Awards</small>
                </div>
                <div class="stat-pill">
                    <span class="stat-num" data-target="${s.statistics.clubs_count}">0</span>
                    <span class="stat-pct"></span>
                    <small>Clubs</small>
                </div>
                <div class="stat-pill">
                    <span class="stat-num" data-target="${s.statistics.projects_count}">0</span>
                    <span class="stat-pct">+</span>
                    <small>Projects</small>
                </div>
            </div>

            <div class="hero-buttons">
                <a href="#projects" class="btn btn-primary smooth-scroll">
                    <i class="fa-solid fa-eye"></i> View Projects
                </a>
                <button class="btn btn-outline" id="video-intro-btn">
                    <i class="fa-solid fa-play"></i> Watch Intro
                </button>
                <a href="${s.contact.resume_url}" class="btn btn-secondary smooth-scroll" download>
                    <i class="fa-solid fa-download"></i> Resume
                </a>
            </div>
        </div>

        <div class="hero-image reveal-hero-img">
            <div class="hero-img-wrapper">
                <img src="${s.photo}" alt="${s.student_name}" loading="lazy">
                <div class="hero-img-ring"></div>
                <div class="hero-img-ring ring-2"></div>
            </div>
            <div class="floating-stat stat-1">
                <i class="fa-solid fa-star"></i>
                <span>${s.statistics.overall_percentage}% Overall</span>
            </div>
            <div class="floating-stat stat-2">
                <i class="fa-solid fa-trophy"></i>
                <span>${s.statistics.awards_count}+ Awards</span>
            </div>
            <div class="floating-stat stat-3">
                <i class="fa-solid fa-users"></i>
                <span>${s.statistics.clubs_count} Clubs</span>
            </div>
        </div>
    `;

    // Video modal
    document.getElementById('video-intro-btn').addEventListener('click', () => {
        document.getElementById('video-modal').classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    // Smooth scroll for hero links
    el.querySelectorAll('.smooth-scroll').forEach(a => {
        a.addEventListener('click', e => {
            const href = a.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                smoothScrollTo(href);
            }
        });
    });

    // Animate counters
    setTimeout(() => animateCounters(), 400);
}

function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        let current = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = current;
        }, 30);
    });
}

// ─── About ────────────────────────────────────────────────────────────────────
function renderAbout(s) {
    const a = s.about;
    document.getElementById('about-content').innerHTML = `
        <div class="about-card glass-card">
            <div class="card-icon-header"><i class="fa-solid fa-id-card"></i></div>
            <h3>Personal Details</h3>
            <ul class="detail-list">
                <li><i class="fa-solid fa-user"></i><strong>Full Name:</strong> ${a.full_name}</li>
                <li><i class="fa-solid fa-cake-candles"></i><strong>Date of Birth:</strong> ${a.dob}</li>
                <li><i class="fa-solid fa-graduation-cap"></i><strong>Grade & Section:</strong> ${a.grade} — ${a.section}</li>
                <li><i class="fa-solid fa-school"></i><strong>School:</strong> ${a.school}</li>
                <li><i class="fa-solid fa-location-dot"></i><strong>Location:</strong> ${a.city_country}</li>
            </ul>
        </div>

        <div class="about-card glass-card">
            <div class="card-icon-header"><i class="fa-solid fa-bullseye"></i></div>
            <h3>Career Aspiration</h3>
            <div class="career-goal-display">
                <i class="fa-solid ${s.career_icon}"></i>
                <span>${s.career_goal}</span>
            </div>
            <p class="career-desc">${s.career_description}</p>
        </div>

        <div class="about-card glass-card">
            <div class="card-icon-header"><i class="fa-solid fa-heart"></i></div>
            <h3>Hobbies &amp; Interests</h3>
            <div class="tags">
                ${a.hobbies.map(h => `
                    <span class="tag"><i class="fa-solid ${h.icon}"></i> ${h.label}</span>
                `).join('')}
            </div>
        </div>
    `;
}

// ─── Academics ───────────────────────────────────────────────────────────────
function renderAcademics(s) {
    const ac = s.academics;
    const pct = ac.overall_percentage;
    const circumference = 2 * Math.PI * 54;
    const dashOffset = circumference - (pct / 100) * circumference;

    document.getElementById('academics-content').innerHTML = `
        <div class="grades-card glass-card">
            <h3><i class="fa-solid fa-book"></i> Report Card</h3>
            <div class="table-responsive">
                <table class="grades-table">
                    <thead>
                        <tr><th>Subject</th><th>Grade</th></tr>
                    </thead>
                    <tbody>
                        ${ac.subjects.map(sub => `
                            <tr>
                                <td>${sub.name}</td>
                                <td><span class="grade-badge ${sub.badge_class}">${sub.grade}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <div class="score-card glass-card">
            <h3><i class="fa-solid fa-chart-pie"></i> Overall Performance</h3>
            <div class="circular-progress">
                <svg class="progress-ring" viewBox="0 0 120 120">
                    <circle class="progress-ring-bg" cx="60" cy="60" r="54"/>
                    <circle class="progress-ring-fill" cx="60" cy="60" r="54"
                        stroke-dasharray="${circumference}"
                        stroke-dashoffset="${dashOffset}"
                        data-offset="${dashOffset}"
                        data-full="${circumference}"/>
                    <text x="60" y="56" class="progress-text">${pct}%</text>
                    <text x="60" y="72" class="progress-label">Overall</text>
                </svg>
            </div>
            <div class="grade-legend">
                <div class="legend-item"><span class="grade-badge grade-a-plus">A+</span> Outstanding</div>
                <div class="legend-item"><span class="grade-badge grade-a">A</span> Excellent</div>
                <div class="legend-item"><span class="grade-badge grade-b-plus">B+</span> Very Good</div>
            </div>
        </div>
    `;
}

// ─── Clubs ────────────────────────────────────────────────────────────────────
function renderClubs(s) {
    document.getElementById('clubs-content').innerHTML = s.clubs.map((c, i) => `
        <div class="club-card glass-card" style="animation-delay: ${i * 0.1}s">
            <div class="club-icon"><i class="fa-solid ${c.icon}"></i></div>
            <div class="club-info">
                <h3>${c.name}</h3>
                <span class="club-duration"><i class="fa-regular fa-clock"></i> ${c.duration}</span>
                <ul class="club-points">
                    ${c.points.map(p => `<li><i class="fa-solid fa-check-circle"></i> ${p}</li>`).join('')}
                </ul>
            </div>
        </div>
    `).join('');
}

// ─── Achievements ─────────────────────────────────────────────────────────────
function renderAchievements(s) {
    document.getElementById('achievements-content').innerHTML = `
        <div class="timeline">
            ${s.achievements.map((a, i) => `
                <div class="timeline-item reveal-item" style="animation-delay:${i*0.12}s">
                    <div class="timeline-dot medal-${a.medal}">
                        <i class="fa-solid ${a.icon}"></i>
                    </div>
                    <div class="timeline-card glass-card">
                        <div class="timeline-year">${a.year}</div>
                        <h4>${a.competition}</h4>
                        <span class="award-badge badge-${a.medal}">
                            <i class="fa-solid ${a.icon}"></i> ${a.result}
                        </span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function renderProjects(s) {
    document.getElementById('projects-content').innerHTML = s.projects.map((p, i) => `
        <div class="project-card glass-card" style="animation-delay:${i*0.1}s">
            <div class="project-img">
                <img src="${p.image}" alt="${p.title}" loading="lazy">
                <div class="project-overlay">
                    <span class="project-category"><i class="fa-solid fa-tag"></i> ${p.category}</span>
                </div>
            </div>
            <div class="project-body">
                <h3>${p.title}</h3>
                <p class="project-desc">${p.description}</p>
                <ul class="project-features">
                    ${p.features.map(f => `<li><i class="fa-solid fa-circle-check"></i> ${f}</li>`).join('')}
                </ul>
            </div>
        </div>
    `).join('');
}

// ─── Certificates Gallery ────────────────────────────────────────────────────
function renderCertificates(s) {
    document.getElementById('gallery-content').innerHTML = s.certificates.map((c, i) => `
        <div class="gallery-item" data-img="${c.image}" data-caption="${c.title} — ${c.desc}" style="animation-delay:${i*0.08}s">
            <img src="${c.image}" alt="${c.title}" loading="lazy">
            <div class="gallery-overlay">
                <i class="fa-solid fa-magnifying-glass-plus"></i>
                <span>${c.title}</span>
                <small>${c.desc}</small>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => openLightbox(item.dataset.img, item.dataset.caption));
    });
}

// ─── Skills ───────────────────────────────────────────────────────────────────
function renderSkills(s) {
    const sk = s.skills;
    document.getElementById('skills-content').innerHTML = `
        <div class="skill-block glass-card">
            <h3><i class="fa-solid fa-brain"></i> Academic Skills</h3>
            ${sk.academic.map(skill => skillBar(skill)).join('')}
        </div>
        <div class="skill-block glass-card">
            <h3><i class="fa-solid fa-laptop-code"></i> Technical Skills</h3>
            ${sk.technical.map(skill => skillBar(skill)).join('')}
        </div>
        <div class="skill-block glass-card">
            <h3><i class="fa-solid fa-people-group"></i> Soft Skills</h3>
            <div class="tags soft-tags">
                ${sk.soft.map(tag => `<span class="tag"><i class="fa-solid fa-star"></i> ${tag}</span>`).join('')}
            </div>
        </div>
    `;
}

function skillBar(skill) {
    return `
        <div class="skill-bar">
            <div class="skill-label">
                <span>${skill.name}</span>
                <span class="skill-pct">${skill.level}%</span>
            </div>
            <div class="bar-bg">
                <div class="bar-fill" data-width="${skill.level}" style="width:0%"></div>
            </div>
        </div>
    `;
}

// ─── Blog ─────────────────────────────────────────────────────────────────────
function renderBlog(s) {
    document.getElementById('blog-content').innerHTML = s.blog.map((post, i) => `
        <article class="blog-card glass-card" style="animation-delay:${i*0.1}s">
            <div class="blog-num">0${i + 1}</div>
            <div class="blog-date"><i class="fa-regular fa-calendar"></i> ${post.date}</div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
            <a href="#" class="read-more">Read More <i class="fa-solid fa-arrow-right"></i></a>
        </article>
    `).join('');
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function renderTestimonials(s) {
    testimonialIndex = 0;
    const wrapper = document.getElementById('testimonials-content');
    wrapper.innerHTML = `
        <div class="testimonials-slider-inner" id="testimonials-track">
            ${s.testimonials.map((t, i) => `
                <div class="testimonial-card glass-card ${i === 0 ? 'active' : ''}">
                    <div class="quote-icon"><i class="fa-solid fa-quote-left"></i></div>
                    <p class="quote-text">"${t.text}"</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">${t.name.split(' ').map(n => n[0]).join('')}</div>
                        <div>
                            <strong>${t.name}</strong>
                            <span>${t.role}</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="testimonial-controls">
            <button id="prev-testimonial" class="t-btn"><i class="fa-solid fa-chevron-left"></i></button>
            <div class="t-dots" id="t-dots">
                ${s.testimonials.map((_, i) => `<span class="t-dot ${i === 0 ? 'active' : ''}" data-i="${i}"></span>`).join('')}
            </div>
            <button id="next-testimonial" class="t-btn"><i class="fa-solid fa-chevron-right"></i></button>
        </div>
    `;

    const cards = wrapper.querySelectorAll('.testimonial-card');
    const dots = wrapper.querySelectorAll('.t-dot');
    let total = s.testimonials.length;

    function goTo(idx) {
        cards.forEach(c => c.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        testimonialIndex = (idx + total) % total;
        cards[testimonialIndex].classList.add('active');
        dots[testimonialIndex].classList.add('active');
    }

    wrapper.querySelector('#prev-testimonial').addEventListener('click', () => goTo(testimonialIndex - 1));
    wrapper.querySelector('#next-testimonial').addEventListener('click', () => goTo(testimonialIndex + 1));
    dots.forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.i))));

    // Auto-rotate
    if (window._testimonialInterval) clearInterval(window._testimonialInterval);
    window._testimonialInterval = setInterval(() => goTo(testimonialIndex + 1), 5000);
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function renderContact(s) {
    const c = s.contact;
    const pd = s.parent_details;
    const pr = s.principal_contact;
    const vd = s.verification_docs;

    document.getElementById('contact-content').innerHTML = `
        <div class="contact-left">
            <!-- Contact Info -->
            <div class="contact-info-card glass-card">
                <h3><i class="fa-solid fa-address-card"></i> Contact Information</h3>
                <ul class="info-list">
                    <li><i class="fa-solid fa-envelope"></i> <a href="mailto:${c.email}">${c.email}</a></li>
                    <li><i class="fa-solid fa-location-dot"></i> ${c.address}</li>
                </ul>
                <div class="social-links">
                    <a href="${c.linkedin}" class="social-icon" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
                    <a href="${c.github}" class="social-icon" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
                    <a href="${c.twitter}" class="social-icon" aria-label="Twitter"><i class="fa-brands fa-twitter"></i></a>
                </div>
                <a href="${c.resume_url}" class="btn btn-primary download-btn" download>
                    <i class="fa-solid fa-download"></i> Download Resume
                </a>
            </div>

            <!-- Parent Details -->
            <div class="admin-card glass-card">
                <h3><i class="fa-solid fa-user-group"></i> Parent Details</h3>
                <ul class="info-list">
                    <li><i class="fa-solid fa-user"></i> <strong>${pd.relation}:</strong> ${pd.name}</li>
                    <li><i class="fa-solid fa-phone"></i> ${pd.phone}</li>
                    <li><i class="fa-solid fa-envelope"></i> ${pd.email}</li>
                </ul>
            </div>

            <!-- Principal Contact -->
            <div class="admin-card glass-card">
                <h3><i class="fa-solid fa-building-columns"></i> School Administration</h3>
                <ul class="info-list">
                    <li><i class="fa-solid fa-user-tie"></i> <strong>${pr.designation}:</strong> ${pr.name}</li>
                    <li><i class="fa-solid fa-school"></i> ${pr.school}</li>
                    <li><i class="fa-solid fa-phone"></i> ${pr.phone}</li>
                    <li><i class="fa-solid fa-envelope"></i> ${pr.email}</li>
                </ul>
            </div>

            <!-- Verification Docs -->
            <div class="admin-card glass-card">
                <h3><i class="fa-solid fa-shield-check"></i> Verification Documents</h3>
                <ul class="verify-list">
                    <li>
                        <i class="fa-solid fa-file-alt"></i> Recommendation Letter
                        <span class="verify-badge ${vd.letter}">${vd.letter === 'submitted' ? '<i class="fa-solid fa-check"></i> Submitted' : '<i class="fa-solid fa-clock"></i> Pending'}</span>
                    </li>
                    <li>
                        <i class="fa-solid fa-receipt"></i> Payment Receipt
                        <span class="verify-badge ${vd.pay_receipt}">${vd.pay_receipt === 'submitted' ? '<i class="fa-solid fa-check"></i> Submitted' : '<i class="fa-solid fa-clock"></i> Pending'}</span>
                    </li>
                    <li>
                        <i class="fa-solid fa-id-card"></i> School ID
                        <span class="verify-badge ${vd.school_id}">${vd.school_id === 'submitted' ? '<i class="fa-solid fa-check"></i> Submitted' : '<i class="fa-solid fa-clock"></i> Pending'}</span>
                    </li>
                </ul>
            </div>
        </div>

        <!-- Contact Form -->
        <form class="contact-form glass-card" id="contactForm" novalidate>
            <h3><i class="fa-solid fa-paper-plane"></i> Send a Message</h3>
            <div class="form-group">
                <label for="form-name">Your Name</label>
                <input type="text" id="form-name" placeholder="e.g. Ravi Kumar" required>
            </div>
            <div class="form-group">
                <label for="form-email">Email Address</label>
                <input type="email" id="form-email" placeholder="your@email.com" required>
            </div>
            <div class="form-group">
                <label for="form-subject">Subject</label>
                <input type="text" id="form-subject" placeholder="Collaboration / Club Inquiry" required>
            </div>
            <div class="form-group">
                <label for="form-msg">Message</label>
                <textarea id="form-msg" rows="5" placeholder="Your message here..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary submit-btn" id="submit-btn">
                Send Message <i class="fa-solid fa-paper-plane"></i>
            </button>
        </form>
    `;

    document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);
}

function handleFormSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
    btn.disabled = true;
    setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
        btn.style.background = '#10B981';
        e.target.reset();
        setTimeout(() => {
            btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
            btn.style.background = '';
            btn.disabled = false;
        }, 3000);
    }, 1500);
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function renderFooter(s) {
    const initials = s.student_name.split(' ').map(n => n[0]).join('');
    document.getElementById('footer-logo').innerHTML = `${initials}<span>.</span>`;
    document.getElementById('footer-text').innerHTML = `&copy; 2026 <strong>${s.student_name}</strong> — GEMMA Club Portfolio. All rights reserved.`;
    document.getElementById('footer-socials').innerHTML = `
        <a href="${s.contact.linkedin}" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
        <a href="${s.contact.github}" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
        <a href="${s.contact.twitter}" aria-label="Twitter"><i class="fa-brands fa-twitter"></i></a>
    `;
}

// ─── Lightbox ─────────────────────────────────────────────────────────────────
function openLightbox(src, caption) {
    const lb = document.getElementById('lightbox');
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox-caption').textContent = caption;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === document.getElementById('lightbox')) closeLightbox();
});

document.getElementById('video-modal-close').addEventListener('click', () => {
    document.getElementById('video-modal').classList.remove('open');
    document.body.style.overflow = '';
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeLightbox();
        document.getElementById('video-modal').classList.remove('open');
        document.body.style.overflow = '';
    }
});

// ─── Navbar ───────────────────────────────────────────────────────────────────
function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // Smooth scroll for nav links
    document.getElementById('nav-links').querySelectorAll('a').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            smoothScrollTo(a.getAttribute('href'));
            document.getElementById('nav-links').classList.remove('open');
        });
    });
}

function smoothScrollTo(href) {
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
}

function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        hamburger.querySelector('i').classList.toggle('fa-bars');
        hamburger.querySelector('i').classList.toggle('fa-xmark');
    });
}

// ─── Scroll Reveal & Skill Bars ───────────────────────────────────────────────
function initScrollReveal() {
    window.addEventListener('scroll', triggerReveal, { passive: true });
}

function triggerReveal() {
    const vh = window.innerHeight;

    document.querySelectorAll('.reveal, .reveal-hero, .reveal-hero-img, .reveal-item').forEach(el => {
        if (el.getBoundingClientRect().top < vh - 80) el.classList.add('active');
    });

    document.querySelectorAll('.bar-fill').forEach(bar => {
        if (bar.getBoundingClientRect().top < vh - 60) {
            bar.style.width = bar.dataset.width + '%';
        }
    });

    document.querySelectorAll('.progress-ring-fill').forEach(ring => {
        if (ring.getBoundingClientRect().top < vh - 60) {
            ring.style.strokeDashoffset = ring.dataset.offset;
        }
    });
}

// ─── Particle Canvas ──────────────────────────────────────────────────────────
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function makeParticle() {
        return {
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 2 + 0.5,
            dx: (Math.random() - 0.5) * 0.4,
            dy: (Math.random() - 0.5) * 0.4,
            alpha: Math.random() * 0.5 + 0.1
        };
    }

    for (let i = 0; i < 80; i++) particles.push(makeParticle());

    function draw() {
        ctx.clearRect(0, 0, W, H);
        const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#4F46E5';
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = primary + Math.floor(p.alpha * 255).toString(16).padStart(2, '0');
            ctx.fill();
            p.x += p.dx; p.y += p.dy;
            if (p.x < 0 || p.x > W) p.dx *= -1;
            if (p.y < 0 || p.y > H) p.dy *= -1;
        });
        requestAnimationFrame(draw);
    }
    draw();
}
