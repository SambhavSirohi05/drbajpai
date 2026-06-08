/**
 * global scripts for Paediatric Urology Online.
 * Handles dynamic navigation and footer injection, mobile responsiveness,
 * countdown timers, active routing styling, and shared modal interactions.
 */

import { PROGRESS_MEDALS, EVENTS, JOURNALS, NEWS } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  initLayout();
  setupMobileMenu();
  highlightActiveLink();
  
  // Page-specific initializations
  const path = window.location.pathname;
  const page = path.split("/").pop();

  if (page === 'index.html' || page === '') {
    initHomePage();
  } else if (page === 'about.html') {
    initAboutPage();
  } else if (page === 'journals.html') {
    initJournalsPage();
  } else if (page === 'events.html') {
    initEventsPage();
  } else if (page === 'progress-medals.html') {
    initMedalsPage();
  } else if (page === 'news.html') {
    initNewsPage();
  } else if (page === 'products.html') {
    initProductsPage();
  } else if (page === 'contact.html') {
    initContactPage();
  }
});

/**
 * Injects navigation bar and footer dynamically to all pages.
 */
function initLayout() {
  const headerPlaceholder = document.getElementById('header-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');

  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = `
      <nav class="navbar-fixed">
        <div class="navbar-container">
          <a href="index.html" class="navbar-brand">
            <img src="images/logo.png" alt="WOFSPU / ASPU Paediatric Urology Online Logo" class="logo-img" />
          </a>
          
          <ul class="nav-links" id="nav-links">
            <li class="nav-item"><a href="index.html">Home</a></li>
            <li class="nav-item"><a href="about.html">About Us</a></li>
            <li class="nav-item"><a href="journals.html">Journals</a></li>
            <li class="nav-item"><a href="events.html">Events</a></li>
            <li class="nav-item"><a href="progress-medals.html">Progress Medals</a></li>
            <li class="nav-item mobile-only-link"><a href="contact.html">Contact Us</a></li>
          </ul>

          <div style="display: flex; gap: 16px; align-items: center;">
            <a href="contact.html" class="btn nav-cta">Contact Us</a>
            <button class="hamburger-menu" id="hamburger-btn" aria-label="Toggle Menu">
              <span class="hamburger-line"></span>
              <span class="hamburger-line"></span>
              <span class="hamburger-line"></span>
            </button>
          </div>
        </div>
      </nav>
    `;
    // Create standard SVG logo if not exists
    createLogoSVG();
  }

  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = `
      <footer class="footer-navy">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="navbar-brand" style="margin-bottom: 20px;">
                <img src="images/logo-placeholder.svg" alt="WOFSPU Logo" class="logo-icon" style="filter: brightness(0) invert(1);" />
                <div class="logo-text-group">
                  <span class="logo-text-title" style="color: var(--surface-white);">WOFSPU</span>
                  <span class="logo-text-subtitle">Global Paediatric Urology</span>
                </div>
              </div>
              <p class="footer-mission-text">
                Developing the sub-speciality of Paediatric Urology through optimal utilization of individual & collective efforts worldwide since 1998.
              </p>
            </div>
            
            <div>
              <h4 class="footer-col-title">Quick Links</h4>
              <ul class="footer-col-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us & Governing Councils</a></li>
                <li><a href="journals.html">Academic Journals</a></li>
                <li><a href="events.html">Workshops & Events</a></li>
                <li><a href="progress-medals.html">Progress Medal Tributes</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-col-title">Affiliated Societies</h4>
              <ul class="footer-col-links">
                <li><a href="about.html#wofspu">WOFSPU (World Federation)</a></li>
                <li><a href="about.html#aspu">ASPU (Asian Society)</a></li>
                <li><a href="about.html#ispu">ISPU (Indian Society)</a></li>
                <li><a href="products.html">AIIMS Muscle Stimulator</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-col-title">Contact Office</h4>
              <ul class="footer-col-links" style="color: rgba(255,255,255,0.6); font-size: 13.5px;">
                <li style="display:flex; align-items:center; gap:8px;">
                  <span>📍</span> <span>Dept of Paediatric Surgery, AIIMS, Ansari Nagar, New Delhi 110029, India</span>
                </li>
                <li style="display:flex; align-items:center; gap:8px;">
                  <span>📞</span> <span>+91-11-26593555</span>
                </li>
                <li style="display:flex; align-items:center; gap:8px;">
                  <span>✉️</span> <a href="mailto:bajpai2@hotmail.com">bajpai2@hotmail.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; 2026 WOFSPU. All Rights Reserved. Professor M. Bajpai, AIIMS New Delhi.</p>
            <div class="footer-bottom-links">
              <a href="contact.html">Membership Enquiry</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
}

/**
 * Creates a beautiful inline SVG logo if logo-placeholder.svg is needed.
 */
function createLogoSVG() {
  const svgContent = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
      <!-- Shield / Crest Background -->
      <path d="M50,15 L80,25 L80,55 C80,72 67,83 50,88 C33,83 20,72 20,55 L20,25 Z" fill="#0C1B33" stroke="#B8934A" stroke-width="3"/>
      <!-- Caduceus / Medical Symbol in Gold -->
      <line x1="50" y1="28" x2="50" y2="76" stroke="#B8934A" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="25" r="5" fill="#B8934A"/>
      <!-- Wing shapes left -->
      <path d="M50,38 C35,32 30,48 48,50" fill="none" stroke="#B8934A" stroke-width="2" stroke-linecap="round"/>
      <path d="M50,46 C38,42 35,56 48,58" fill="none" stroke="#B8934A" stroke-width="2" stroke-linecap="round"/>
      <!-- Wing shapes right -->
      <path d="M50,38 C65,32 70,48 52,50" fill="none" stroke="#B8934A" stroke-width="2" stroke-linecap="round"/>
      <path d="M50,46 C62,42 65,56 52,58" fill="none" stroke="#B8934A" stroke-width="2" stroke-linecap="round"/>
      <!-- Small Globe / Circles at bottom -->
      <circle cx="50" cy="68" r="3" fill="#B8934A"/>
      <circle cx="42" cy="72" r="2" fill="#B8934A"/>
      <circle cx="58" cy="72" r="2" fill="#B8934A"/>
    </svg>
  `;
  
  // Set in footer logo src if SVG is not loaded or we want inline SVG representation
  // For simplicity, we can load it from a virtual Blob URL!
  const blob = new Blob([svgContent], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  
  const footerLogo = document.querySelector('.footer-navy img');
  if (footerLogo) {
    footerLogo.src = url;
  }
}

/**
 * Mobile responsive menu toggler logic.
 */
function setupMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      hamburgerBtn.classList.toggle('open');
      
      // Transform hamburger to X
      const lines = hamburgerBtn.querySelectorAll('.hamburger-line');
      if (hamburgerBtn.classList.contains('open')) {
        lines[0].style.transform = 'translateY(7px) rotate(45deg)';
        lines[1].style.opacity = '0';
        lines[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        lines[0].style.transform = 'none';
        lines[1].style.opacity = '1';
        lines[2].style.transform = 'none';
      }
    });
  }
}

/**
 * Highlights the current active navigation item in the header.
 */
function highlightActiveLink() {
  const currentPath = window.location.pathname.split("/").pop();
  const navItems = document.querySelectorAll('.nav-links a');
  
  navItems.forEach(item => {
    const itemHref = item.getAttribute('href');
    const parentLi = item.parentElement;
    
    if (currentPath === itemHref || (currentPath === '' && itemHref === 'index.html')) {
      parentLi.classList.add('active');
    } else {
      parentLi.classList.remove('active');
    }
  });
}

/**
 * Shared Modal Overlay System (to prevent loading Bootstrap dependency for simple modals)
 */
export function setupModalViewer() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'dynamic-modal-overlay';
  
  overlay.innerHTML = `
    <div class="modal-window">
      <div class="modal-header">
        <h5 class="modal-title" id="modal-title-node">Tribute Details</h5>
        <button class="modal-close-btn" id="modal-close-btn">&times;</button>
      </div>
      <div class="modal-body" id="modal-body-node">
        <!-- Content will be injected dynamically -->
      </div>
      <div class="modal-footer" id="modal-footer-node">
        <button class="btn btn-outline" id="modal-close-action-btn">Close</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Close actions
  const closeBtn = overlay.querySelector('#modal-close-btn');
  const closeActionBtn = overlay.querySelector('#modal-close-action-btn');
  
  const closeModal = () => {
    overlay.classList.remove('active');
    setTimeout(() => {
      overlay.style.display = 'none';
    }, 300);
  };

  closeBtn.addEventListener('click', closeModal);
  closeActionBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeModal();
    }
  });

  return {
    show: (title, bodyHtml, footerHtml = null) => {
      overlay.querySelector('#modal-title-node').textContent = title;
      overlay.querySelector('#modal-body-node').innerHTML = bodyHtml;
      
      const footerNode = overlay.querySelector('#modal-footer-node');
      if (footerHtml) {
        footerNode.innerHTML = footerHtml;
      } else {
        footerNode.innerHTML = `<button class="btn btn-outline" id="modal-close-action-btn-custom">Close</button>`;
        overlay.querySelector('#modal-close-action-btn-custom').addEventListener('click', closeModal);
      }
      
      overlay.style.display = 'flex';
      // Force repaint
      overlay.offsetHeight;
      overlay.classList.add('active');
    },
    close: closeModal
  };
}

/**
 * HOME PAGE FUNCTIONS
 */
function initHomePage() {
  // 1. Hero Carousel Banner Slider
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('slider-dots');
  let currentSlide = 0;
  let slideInterval;

  if (slides.length > 0 && dotsContainer) {
    // Generate dots
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => {
        goToSlide(idx);
        resetSlideTimer();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slider-dot');

    const goToSlide = (n) => {
      slides[currentSlide].classList.remove('active');
      dots[currentSlide].classList.remove('active');
      currentSlide = (n + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
      goToSlide(currentSlide + 1);
    };

    const startSlideTimer = () => {
      slideInterval = setInterval(nextSlide, 5000); // 5 sec slide transitions
    };

    const resetSlideTimer = () => {
      clearInterval(slideInterval);
      startSlideTimer();
    };

    startSlideTimer();
  }

  // 2. Upcoming Event countdown timer
  const upcomingEvent = EVENTS.find(e => e.type === 'upcoming');
  const spotlightCard = document.getElementById('upcoming-event-spotlight');
  if (spotlightCard) {
    if (upcomingEvent) {
      spotlightCard.innerHTML = `
        <div class="inner-hero-eyebrow" style="color: var(--accent-gold); font-size: 11px;">Upcoming Scientific Meeting</div>
        <h4 style="color: var(--surface-white); font-size: 18px; margin: 10px 0; text-align: left; font-weight:600;">
          ${upcomingEvent.title}
        </h4>
        <p style="font-size:13px; color: rgba(255,255,255,0.7); margin-bottom: 12px;">
          📅 ${upcomingEvent.timeStr}<br>
          📍 ${upcomingEvent.venue}
        </p>
        
        <!-- Countdown Timer -->
        <div class="countdown-box" id="spotlight-countdown">
          <div class="countdown-segment">
            <div class="countdown-val" id="cd-days">00</div>
            <div class="countdown-lbl">Days</div>
          </div>
          <div class="countdown-segment">
            <div class="countdown-val" id="cd-hours">00</div>
            <div class="countdown-lbl">Hrs</div>
          </div>
          <div class="countdown-segment">
            <div class="countdown-val" id="cd-mins">00</div>
            <div class="countdown-lbl">Mins</div>
          </div>
          <div class="countdown-segment">
            <div class="countdown-val" id="cd-secs">00</div>
            <div class="countdown-lbl">Secs</div>
          </div>
        </div>

        <div style="display:flex; gap:12px; margin-top:20px;">
          <a href="events.html" class="btn btn-primary" style="font-size:11px; padding: 8px 16px;">View Program Details</a>
          <a href="contact.html" class="btn btn-outline-white" style="font-size:11px; padding: 8px 16px;">Register / Enquire</a>
        </div>
      `;
      
      // Setup Countdown logic dynamically pointing to the upcoming event's start date
      startCountdown(new Date(upcomingEvent.startDate), 'spotlight-countdown');
    } else {
      spotlightCard.innerHTML = `
        <div class="inner-hero-eyebrow" style="color: var(--accent-gold); font-size: 11px;">Scientific Calendar</div>
        <h4 style="color: var(--surface-white); font-size: 18px; margin: 10px 0; text-align: left; font-weight:600;">
          No Upcoming Events
        </h4>
        <p style="font-size:13px; color: rgba(255,255,255,0.7); margin-bottom: 12px; line-height: 1.6;">
          There are currently no upcoming scientific meetings or workshops scheduled. Please check back later for updates.
        </p>
        <div style="display:flex; gap:12px; margin-top:20px;">
          <a href="contact.html" class="btn btn-outline-white" style="font-size:11px; padding: 8px 16px; width: 100%; text-align: center;">Get Calendar Updates &rarr;</a>
        </div>
      `;
    }
  }

  // 3. Populate Recent news in sidebar or grid teaser
  const recentNewsTeaser = document.getElementById('recent-news-teaser');
  if (recentNewsTeaser) {
    const featuredNews = NEWS[0]; // VUR management article
    if (featuredNews) {
      recentNewsTeaser.innerHTML = `
        <div class="news-img-box">
          <div class="news-placeholder-graphic">📖</div>
        </div>
        <div class="news-card-body">
          <div class="news-category-badge">${featuredNews.category}</div>
          <span class="news-date">May 2025</span>
          <h4 class="news-title" style="text-align: left;">${featuredNews.title}</h4>
          <p class="news-excerpt">${featuredNews.excerpt}</p>
          <a href="news.html" class="card-link">Read Full Announcement &rarr;</a>
        </div>
      `;
    }
  }

  // 4. Populate Progress Medal teaser
  const medalsTeaser = document.getElementById('medals-teaser');
  if (medalsTeaser) {
    const latestMedal = PROGRESS_MEDALS[0]; // Prof M. Bajpai
    if (latestMedal) {
      medalsTeaser.innerHTML = `
        <div class="avatar-wrapper" style="width: 70px; height: 70px; margin-bottom: 16px; border-color: var(--accent-gold);">
          <span class="avatar-fallback">MB</span>
        </div>
        <h4 style="text-align:left; font-size:16px; font-weight:600; margin-bottom: 6px;">
          ${latestMedal.year} Recipient: ${latestMedal.name}
        </h4>
        <p style="font-size:11px; color: var(--accent-gold); text-transform: uppercase; font-weight:600; letter-spacing:1px; margin-bottom: 10px;">
          ${latestMedal.credentials.split(',')[0]}
        </p>
        <p class="card-text" style="font-size: 13.5px; line-height: 1.6; margin-bottom: 20px;">
          Awarded for outstanding contributions in developing pediatric urology education and standardizing clinical research.
        </p>
        <a href="progress-medals.html" class="card-link" style="margin-top: auto;">Explore Tributes &rarr;</a>
      `;
    }
  }

  // 5. Populate Journal teaser
  const journalTeaser = document.getElementById('journal-teaser');
  if (journalTeaser) {
    const latestJournal = JOURNALS[0]; // Adolescent Urology
    if (latestJournal) {
      journalTeaser.innerHTML = `
        <span class="journal-vol-badge" style="font-size:9px; font-weight:600; letter-spacing:1.5px; color: var(--accent-gold); display:block; margin-bottom:8px;">
          ${latestJournal.volume}
        </span>
        <h4 style="text-align:left; font-size:16px; font-weight:600; margin-bottom: 8px;">
          ${latestJournal.title}
        </h4>
        <p class="card-text" style="font-size: 13.5px; line-height: 1.6; margin-bottom: 20px;">
          ${latestJournal.description.substring(0, 110)}...
        </p>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top: auto;">
          <a href="journals.html" class="card-link">Read Issue</a>
          <span style="font-size: 11px; color: var(--text-muted); font-weight: 500;">Editor: AIIMS New Delhi</span>
        </div>
      `;
    }
  }
}

/**
 * Countdown timer logic.
 */
function startCountdown(targetDate, elementId) {
  const timerContainer = document.getElementById(elementId);
  if (!timerContainer) return;

  const daysVal = timerContainer.querySelector('#cd-days');
  const hoursVal = timerContainer.querySelector('#cd-hours');
  const minsVal = timerContainer.querySelector('#cd-mins');
  const secsVal = timerContainer.querySelector('#cd-secs');

  const updateTimer = () => {
    const now = new Date().getTime();
    const difference = targetDate.getTime() - now;

    if (difference < 0) {
      // Countdown finished
      if (daysVal) daysVal.textContent = "00";
      if (hoursVal) hoursVal.textContent = "00";
      if (minsVal) minsVal.textContent = "00";
      if (secsVal) secsVal.textContent = "00";
      clearInterval(interval);
      return;
    }

    const d = Math.floor(difference / (1000 * 60 * 60 * 24));
    const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((difference % (1000 * 60)) / 1000);

    if (daysVal) daysVal.textContent = d < 10 ? '0' + d : d;
    if (hoursVal) hoursVal.textContent = h < 10 ? '0' + h : h;
    if (minsVal) minsVal.textContent = m < 10 ? '0' + m : m;
    if (secsVal) secsVal.textContent = s < 10 ? '0' + s : s;
  };

  updateTimer();
  const interval = setInterval(updateTimer, 1000);
}

/**
 * ABOUT US PAGE FUNCTIONS
 */
import { BOARD_MEMBERS } from './data.js';
function initAboutPage() {
  // Load Governing Board dynamically based on tab clicks
  const boardButtons = document.querySelectorAll('[data-board-target]');
  const boardContainer = document.getElementById('board-members-grid');

  if (boardContainer) {
    const renderBoard = (societyKey) => {
      const data = BOARD_MEMBERS[societyKey];
      if (!data) return;

      boardContainer.innerHTML = ''; // clear

      // Executive Council Section
      const execSection = document.createElement('div');
      execSection.style.gridColumn = '1 / -1';
      execSection.innerHTML = `
        <h3 class="serif-display" style="font-size:24px; margin-bottom: 24px; border-bottom: 1px solid var(--border-warm); padding-bottom: 12px;">
          ${societyKey} Executive Council
        </h3>
      `;
      boardContainer.appendChild(execSection);

      // Chair Card
      const chair = data.executiveCouncil.chair;
      const chairCard = document.createElement('div');
      chairCard.className = 'person-card';
      chairCard.style.gridColumn = '1 / -1'; // Full width for Chair
      chairCard.style.borderLeft = '4px solid var(--accent-gold)';
      chairCard.innerHTML = `
        <div class="avatar-wrapper" style="width: 90px; height: 90px;">
          <span class="avatar-fallback">${chair.name.split(' ').pop().substring(0, 2).toUpperCase()}</span>
        </div>
        <div class="person-details">
          <div class="person-role" style="font-size: 13px;">${chair.role}</div>
          <div class="person-name" style="font-size: 18px;">${chair.name}</div>
          <div class="person-inst">${chair.institution}</div>
          <div class="person-inst" style="font-weight: 500; font-size:12px; color: var(--accent-gold); margin-top:2px;">📍 ${chair.location}</div>
        </div>
      `;
      boardContainer.appendChild(chairCard);

      // Other Executive Members
      if (data.executiveCouncil.members) {
        data.executiveCouncil.members.forEach(mem => {
          const card = document.createElement('div');
          card.className = 'person-card';
          card.innerHTML = `
            <div class="avatar-wrapper">
              <span class="avatar-fallback">${mem.role.substring(0,2).toUpperCase()}</span>
            </div>
            <div class="person-details">
              <div class="person-role">${mem.role}</div>
              <div class="person-name">${mem.name}</div>
              <div class="person-inst">${mem.institution}</div>
            </div>
          `;
          boardContainer.appendChild(card);
        });
      }

      // Council Board Section (if exists)
      if (data.councilBoard) {
        const boardSection = document.createElement('div');
        boardSection.style.gridColumn = '1 / -1';
        boardSection.style.marginTop = '40px';
        boardSection.innerHTML = `
          <h3 class="serif-display" style="font-size:24px; margin-bottom: 24px; border-bottom: 1px solid var(--border-warm); padding-bottom: 12px;">
            ${societyKey} Council Board
          </h3>
        `;
        boardContainer.appendChild(boardSection);

        // Board Chair Card
        const bChair = data.councilBoard.chair;
        const bChairCard = document.createElement('div');
        bChairCard.className = 'person-card';
        bChairCard.style.gridColumn = '1 / -1';
        bChairCard.style.borderLeft = '4px solid var(--medical-blue)';
        bChairCard.innerHTML = `
          <div class="avatar-wrapper" style="width: 90px; height: 90px;">
            <span class="avatar-fallback">${bChair.name.substring(0, 2).toUpperCase()}</span>
          </div>
          <div class="person-details">
            <div class="person-role" style="font-size: 13px; color: var(--medical-blue);">${bChair.role}</div>
            <div class="person-name" style="font-size: 18px;">${bChair.name}</div>
            <div class="person-inst">${bChair.institution}</div>
          </div>
        `;
        boardContainer.appendChild(bChairCard);

        // Board Members
        if (data.councilBoard.members) {
          data.councilBoard.members.forEach(mem => {
            const card = document.createElement('div');
            card.className = 'person-card';
            card.innerHTML = `
              <div class="avatar-wrapper">
                <span class="avatar-fallback">${mem.role.substring(0,2).toUpperCase()}</span>
              </div>
              <div class="person-details">
                <div class="person-role">${mem.role}</div>
                <div class="person-name">${mem.name}</div>
                <div class="person-inst">${mem.institution}</div>
              </div>
            `;
            boardContainer.appendChild(card);
          });
        }
      }
    };

    // Default load WOFSPU board
    renderBoard('WOFSPU');

    // Attach click listeners to tabs
    boardButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        boardButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-board-target');
        renderBoard(target);
      });
    });
  }
}

/**
 * JOURNALS PAGE FUNCTIONS
 */
function initJournalsPage() {
  const tabs = document.querySelectorAll('.tab-item[data-journal-tab]');
  const gridContainer = document.getElementById('journals-list-container');

  if (gridContainer) {
    const renderJournals = (tabType) => {
      gridContainer.innerHTML = ''; // clear
      const filtered = JOURNALS.filter(j => j.type === tabType);

      if (filtered.length === 0) {
        gridContainer.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--text-muted); background: var(--surface-white); border-radius: var(--radius-subtle); border: 1px dashed var(--border-warm);">
            <p style="font-size: 16px; font-weight:500;">No articles or issues found for this category.</p>
            <p style="font-size:13px; margin-top:8px;">Contributors list is currently empty. Nominations are open.</p>
          </div>
        `;
        return;
      }

      filtered.forEach(j => {
        const card = document.createElement('div');
        card.className = 'journal-card';
        
        // Dynamic cover representation
        const initials = j.title.split(' ').map(w => w[0]).join('').substring(0, 3).toUpperCase();
        
        card.innerHTML = `
          <div class="journal-cover-col">
            <div class="journal-cover-dummy">
              <span class="journal-cover-vol">${j.volume}</span>
              <h5 class="journal-cover-title">${j.title}</h5>
              <span style="font-size: 9px; font-weight: 500; color: rgba(255,255,255,0.5);">${j.year}</span>
            </div>
          </div>
          <div class="journal-content-col">
            <span class="journal-vol-badge">${j.volume} (${j.year})</span>
            <h3 class="journal-title serif-display">${j.title}</h3>
            <span class="journal-editor">Editor-in-Chief: ${j.editor}</span>
            <p class="journal-desc">${j.description}</p>
            
            <div class="journal-actions">
              <a href="#" class="btn btn-primary" style="font-size:11px; padding: 8px 16px;" onclick="alert('PDF download has been triggered: ${j.pdfLink}'); return false;">
                📄 Download PDF
              </a>
              <a href="#" class="btn btn-outline" style="font-size:11px; padding: 8px 16px;" id="read-issue-${j.id}">
                Read Abstract / Details
              </a>
            </div>
          </div>
        `;
        
        gridContainer.appendChild(card);
        
        // Attach dynamic modal viewer for details
        const readBtn = card.querySelector(`#read-issue-${j.id}`);
        readBtn.addEventListener('click', (e) => {
          e.preventDefault();
          const viewer = setupModalViewer();
          const modalBody = `
            <div style="text-align:justify;">
              <p style="font-size:16px; line-height: 1.8; color: var(--primary-navy); font-weight: 500; margin-bottom: 20px;">
                Editorial Philosophies and Rationale:
              </p>
              <p style="margin-bottom: 16px;">
                The past few years have seen rapid changes in the understanding of congenital malformations and acquired diseases. Paediatric Urology has not remained untouched by these developments. Presently, there are numerous journals which address these problems with authors presenting their points of view. A personal bias in the results of the study, albeit inadvertently, becomes unavoidable in such publications.
              </p>
              <p style="margin-bottom: 16px;">
                Also, at one point of time several articles exist on the same subject, with as many points of view. On the other hand, some textbooks attempt to review the subject. But, unfortunately, sometimes several years may pass before a new edition of the textbook is printed. Thus, the reader is left with exhaustive reviews of the journals needed to keep pace with the developments.
              </p>
              <p style="margin-bottom: 24px; font-weight: 500; border-left: 3px solid var(--accent-gold); padding-left: 16px;">
                Our attempt is to provide the reader with a balanced and comprehensive review of the problem, with clear instructions and key information, on an annual basis.
              </p>
              <div style="background-color: var(--bg-warm-white); padding: 16px; border-radius: 6px; font-size:13.5px; border: 1px solid var(--border-warm);">
                <strong>Publication Title:</strong> ${j.title}<br>
                <strong>Volume/Year:</strong> ${j.volume} (${j.year})<br>
                <strong>Editor Credits:</strong> New Delhi (India) & global collaborators
              </div>
            </div>
          `;
          viewer.show(j.title, modalBody);
        });
      });
    };

    // Initial render
    renderJournals('recent');

    // Attach listeners
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const tabType = tab.getAttribute('data-journal-tab');
        renderJournals(tabType);
      });
    });
  }
}

/**
 * EVENTS PAGE FUNCTIONS
 */
function initEventsPage() {
  const listContainer = document.getElementById('events-page-list');
  const countdownContainer = document.getElementById('events-page-countdown');

  if (countdownContainer) {
    const upcomingEvent = EVENTS.find(e => e.type === 'upcoming');
    if (upcomingEvent) {
      countdownContainer.innerHTML = `
        <div style="background-color: var(--primary-navy); border-radius: var(--radius-subtle); color: var(--surface-white); padding: 32px; border-bottom: 4px solid var(--accent-gold);">
          <div class="inner-hero-eyebrow">Upcoming Scientific Session</div>
          <h2 style="color:var(--surface-white); text-align:left; font-size:24px; margin: 8px 0 16px 0;">
            ${upcomingEvent.title}
          </h2>
          <p style="font-size:14px; color: rgba(255,255,255,0.8); margin-bottom: 24px;">
            📍 Venue: ${upcomingEvent.venue}<br>
            📅 Duration: Dec 21–23, ${new Date(upcomingEvent.startDate).getFullYear()} | Hours: ${upcomingEvent.timeStr}
          </p>
          
          <div class="countdown-box" id="events-countdown" style="margin-bottom: 24px;">
            <div class="countdown-segment" style="background-color: rgba(255,255,255,0.05); min-width:80px;">
              <div class="countdown-val" id="cd-days" style="font-size:28px;">00</div>
              <div class="countdown-lbl">Days</div>
            </div>
            <div class="countdown-segment" style="background-color: rgba(255,255,255,0.05); min-width:80px;">
              <div class="countdown-val" id="cd-hours" style="font-size:28px;">00</div>
              <div class="countdown-lbl">Hours</div>
            </div>
            <div class="countdown-segment" style="background-color: rgba(255,255,255,0.05); min-width:80px;">
              <div class="countdown-val" id="cd-mins" style="font-size:28px;">00</div>
              <div class="countdown-lbl">Minutes</div>
            </div>
            <div class="countdown-segment" style="background-color: rgba(255,255,255,0.05); min-width:80px;">
              <div class="countdown-val" id="cd-secs" style="font-size:28px;">00</div>
              <div class="countdown-lbl">Seconds</div>
            </div>
          </div>

          <div style="display:flex; gap:16px;">
            <a href="contact.html" class="btn btn-primary">Enquire / Register</a>
            <button class="btn btn-outline-white" onclick="alert('Program PDF has been triggered to download.');">📄 Download Brochure</button>
          </div>
        </div>
      `;
      // Dynamic target counting down to the upcoming event's start date
      startCountdown(new Date(upcomingEvent.startDate), 'events-countdown');
    } else {
      countdownContainer.innerHTML = `
        <div style="background-color: var(--primary-navy); border-radius: var(--radius-subtle); color: var(--surface-white); padding: 40px; border-bottom: 4px solid var(--accent-gold); text-align: center;">
          <span style="font-size: 40px; display: block; margin-bottom: 16px;">📅</span>
          <h2 style="color:var(--surface-white); text-align:center; font-size:22px; margin-bottom: 12px; font-weight:600;">
            No Upcoming Scientific Meetings
          </h2>
          <p style="font-size:14px; color: rgba(255,255,255,0.8); max-width: 500px; margin: 0 auto 24px auto; line-height: 1.7;">
            There are currently no upcoming scientific sessions or live operative workshops listed. Join our announcement desk to receive alerts when new dates are finalized.
          </p>
          <a href="contact.html" class="btn btn-primary" style="display: inline-block;">Get Event Notifications</a>
        </div>
      `;
    }
  }

  if (listContainer) {
    listContainer.innerHTML = ''; // clear
    
    // Sort events (Past first/only in this section)
    const pastEvents = EVENTS.filter(e => e.type === 'past');
    
    pastEvents.forEach(e => {
      const date = new Date(e.startDate);
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      
      const card = document.createElement('div');
      card.className = 'event-card';
      
      let facultyHtml = '';
      if (e.faculty && e.faculty.length > 0) {
        facultyHtml = `
          <div class="event-faculty-list">
            <div class="event-faculty-title">Named Faculty Members:</div>
            <p style="color: var(--text-charcoal); font-size: 13px; line-height: 1.5;">
              ${e.faculty.join(', ')}
            </p>
          </div>
        `;
      }

      card.innerHTML = `
        <div class="event-date-block">
          <span class="event-date-day">${date.getDate()}</span>
          <span class="event-date-month">${months[date.getMonth()]}</span>
        </div>
        <div class="event-details">
          <h3 class="event-title">${e.title}</h3>
          <div class="event-meta">
            <div class="event-meta-item"><span>📍</span> ${e.venue}</div>
            <div class="event-meta-item"><span>📅</span> ${e.timeStr}</div>
          </div>
          <p style="font-size:14px; color: var(--text-charcoal); line-height: 1.6;">
            ${e.description}
          </p>
          ${facultyHtml}
          <div style="margin-top: 16px;">
            <a href="#" class="btn btn-outline" style="font-size:11px; padding: 6px 12px;" onclick="alert('Opening details brochure for ${e.title}'); return false;">
              View Historical Details
            </a>
          </div>
        </div>
      `;
      
      listContainer.appendChild(card);
    });
  }
}

/**
 * PROGRESS MEDALS PAGE FUNCTIONS
 */
function initMedalsPage() {
  const medalsGrid = document.getElementById('medals-page-grid');
  
  if (medalsGrid) {
    medalsGrid.innerHTML = ''; // clear
    
    PROGRESS_MEDALS.forEach((medal, idx) => {
      const card = document.createElement('div');
      card.className = 'person-card';
      card.style.cursor = 'pointer';
      
      // Initials for avatar fallback
      const initials = medal.name.split(' ').map(n => n.replace('.', '')).filter(Boolean).map(n => n[0]).join('').substring(0, 2).toUpperCase();
      
      card.innerHTML = `
        <div class="avatar-wrapper" style="border-color: var(--accent-gold); position:relative;">
          <span class="avatar-fallback">${initials}</span>
          <div style="position:absolute; bottom:-4px; right:-4px; background:var(--accent-gold); color:var(--primary-navy); border-radius:50%; width:20px; height:20px; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:700; border: 1px solid var(--surface-white);">
            🏆
          </div>
        </div>
        <div class="person-details">
          <div class="person-role" style="font-weight:600; font-size:12px;">${medal.year} Recipient</div>
          <div class="person-name" style="font-size:16px;">${medal.name}</div>
          <div class="person-inst" style="font-size:12px; margin-top:2px;">
            ${medal.credentials.split(',')[0]}
          </div>
          <p style="font-size:13px; color:var(--text-muted); line-height: 1.4; margin-top: 8px; font-style:italic;">
            Click to view tribute details &rarr;
          </p>
        </div>
      `;
      
      medalsGrid.appendChild(card);
      
      // Modal trigger
      card.addEventListener('click', () => {
        const viewer = setupModalViewer();
        const bodyHtml = `
          <div class="modal-body-header">
            <div class="modal-body-avatar" style="display:flex; align-items:center; justify-content:center; background-color: var(--bg-warm-white);">
              <span style="font-family:'Cormorant Garamond', Georgia, serif; font-size:32px; font-weight:700; color:var(--accent-gold);">${initials}</span>
            </div>
            <div class="modal-body-meta">
              <span style="font-size:10px; font-weight:600; text-transform:uppercase; color:var(--accent-gold); letter-spacing:1px; display:block; margin-bottom:4px;">
                🏆 Progress Medalist — Year ${medal.year}
              </span>
              <h2 class="modal-body-name serif-display">${medal.name}</h2>
              <div class="modal-body-credentials">${medal.credentials}</div>
            </div>
          </div>
          
          <div class="modal-body-text">
            <img src="images/trophy-placeholder.svg" class="trophy-icon" alt="Trophy" />
            <p style="font-weight:600; color: var(--primary-navy); font-size: 15px; margin-bottom: 16px;">
              Academic Tribute:
            </p>
            <p style="text-align: justify; line-height: 1.8; margin-bottom: 24px;">
              ${medal.tributeText}
            </p>
            <p style="font-size:13px; color:var(--text-muted); text-align:right; font-style:italic; font-weight:500;">
              — A tribute presented by ${medal.tributeBy}
            </p>
          </div>
        `;
        
        const footerHtml = `
          <button class="btn btn-primary" style="font-size:11px; padding: 8px 16px;" onclick="alert('Downloading full tribute document (PDF)');">📄 Download PDF</button>
          <a href="${medal.webLink}" target="_blank" class="btn btn-outline" style="font-size:11px; padding: 8px 16px;">🌐 Visit Institution Website</a>
          <button class="btn btn-outline" style="font-size:11px; padding: 8px 16px; margin-left:auto;" id="tribute-modal-close">Close</button>
        `;
        
        viewer.show(`Tribute — ${medal.name} (${medal.year})`, bodyHtml, footerHtml);
        
        document.getElementById('tribute-modal-close').addEventListener('click', () => {
          viewer.close();
        });
      });
    });
    
    // Create trophy placeholder SVG if not exists
    createTrophySVG();
  }
}

function createTrophySVG() {
  const trophyContent = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
      <path d="M35,20 L65,20 L65,45 C65,55 58,62 50,62 C42,62 35,55 35,45 Z" fill="#B8934A" stroke="#9E7D3A" stroke-width="2"/>
      <path d="M35,28 C28,28 25,36 35,38" fill="none" stroke="#B8934A" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M65,28 C72,28 75,36 65,38" fill="none" stroke="#B8934A" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="50" y1="62" x2="50" y2="78" stroke="#B8934A" stroke-width="4"/>
      <path d="M30,80 L70,80 L65,85 L35,85 Z" fill="#0C1B33" stroke="#B8934A" stroke-width="2"/>
      <circle cx="50" cy="40" r="3" fill="#0C1B33"/>
    </svg>
  `;
  const blob = new Blob([trophyContent], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  
  // Set in localStorage/Blob cache
  window.trophyPlaceholderUrl = url;
}

/**
 * NEWS PAGE FUNCTIONS
 */
function initNewsPage() {
  const newsGrid = document.getElementById('news-page-grid');
  
  if (newsGrid) {
    newsGrid.innerHTML = ''; // clear
    
    NEWS.forEach(article => {
      const card = document.createElement('div');
      card.className = 'news-card';
      
      const date = new Date(article.date);
      const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      
      card.innerHTML = `
        <div class="news-img-box">
          <div class="news-placeholder-graphic">📖</div>
        </div>
        <div class="news-card-body">
          <div class="news-category-badge">${article.category}</div>
          <span class="news-date">${months[date.getMonth()]} ${date.getFullYear()}</span>
          <h3 class="news-title" style="text-align: left; font-size: 16px;">${article.title}</h3>
          <p class="news-excerpt" style="font-size:13px; line-height: 1.6;">${article.excerpt}</p>
          <a href="#" class="card-link" id="read-news-${article.title.replace(/\s+/g, '-')}">Read Article &rarr;</a>
        </div>
      `;
      
      newsGrid.appendChild(card);
      
      // Click logic
      card.querySelector('a').addEventListener('click', (e) => {
        e.preventDefault();
        const viewer = setupModalViewer();
        const bodyHtml = `
          <div style="text-align:justify;">
            <span class="news-category-badge" style="margin-bottom:16px;">${article.category}</span>
            <p style="font-size:13px; color:var(--text-muted); margin-bottom: 12px;">Published: ${months[date.getMonth()]} ${date.getFullYear()}</p>
            <h2 class="serif-display" style="font-size: 24px; color: var(--primary-navy); margin-bottom: 20px; text-align:left;">
              ${article.title}
            </h2>
            <p style="line-height: 1.8; margin-bottom: 16px; font-size:14.5px;">
              ${article.content}
            </p>
            <div style="margin-top: 24px; padding: 16px; background-color: var(--bg-warm-white); border-radius: 6px; font-size:13px; border: 1px solid var(--border-warm); color: var(--text-charcoal);">
              🎓 <strong>Prof. M. Bajpai Academic Update:</strong> Presented during clinical courses for continuous medical training in pediatric surgery.
            </div>
          </div>
        `;
        viewer.show(article.category, bodyHtml);
      });
    });
  }
}

/**
 * PRODUCTS PAGE FUNCTIONS
 */
function initProductsPage() {
  const form = document.getElementById('product-enquiry-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your enquiry. We have received your request for the AIIMS Muscle Stimulator. We will contact you at ' + form.querySelector('#enquiry-email').value + ' shortly.');
      form.reset();
    });
  }
}

/**
 * CONTACT PAGE FUNCTIONS
 */
function initContactPage() {
  const contactForm = document.getElementById('society-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('#contact-name').value;
      alert(`Dear ${name}, thank you for reaching out. Your message/enquiry has been submitted successfully to Dr. M. Bajpai's coordinator desk.`);
      contactForm.reset();
    });
  }
}
