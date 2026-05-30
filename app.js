document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Dark / Light Theme Toggle
  // ==========================================
  const themeToggleBtn = document.getElementById('themeToggle');
  
  // Check local storage or system preferences
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'light') {
    document.body.classList.add('light-mode');
  } else if (!currentTheme && window.matchMedia('(prefers-color-scheme: light)').matches) {
    document.body.classList.add('light-mode');
  }

  // Toggle Theme Function
  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const theme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
  });


  // ==========================================
  // 2. Mobile Navigation Menu
  // ==========================================
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const navbarLinks = document.getElementById('navbarLinks');
  const navLinks = document.querySelectorAll('.navbar-link');

  // Toggle menu display
  mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navbarLinks.classList.toggle('active');
  });

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuToggle.classList.remove('active');
      navbarLinks.classList.remove('active');
    });
  });


  // ==========================================
  // 3. Dynamic Typing Effect (Hero)
  // ==========================================
  const typedTextSpan = document.getElementById('typedText');
  const textArray = [
    'Technical Lead',
    'Full-Stack Node.js Engineer',
    'Payment Systems Architect',
    'Cloud Native Architect'
  ];
  const typingDelay = 100;
  const erasingDelay = 50;
  const newTextDelay = 2000; // Delay between words
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingDelay);
    } else {
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingDelay);
    } else {
      textArrayIndex++;
      if (textArrayIndex >= textArray.length) textArrayIndex = 0;
      setTimeout(type, typingDelay + 300);
    }
  }

  // Start typing animation
  if (textArray.length) setTimeout(type, 1000);


  // ==========================================
  // 4. Scroll Reveal Animations (Intersection Observer)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // ==========================================
  // 5. Active Link Highlight on Scroll
  // ==========================================
  const sections = document.querySelectorAll('section, header');
  
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.4,
    rootMargin: '-10% 0px -50% 0px'
  });

  sections.forEach(section => {
    navObserver.observe(section);
  });


  // ==========================================
  // 6. Interactive Skill Filter
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button class
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  // ==========================================
  // 7. Interactive Projects Modal Showcase
  // ==========================================
  const modalOverlay = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalBadge = document.getElementById('modalBadge');

  // Project details data dictionary
  const projectDetails = {
    kyckglobal: {
      title: 'KyckGlobal — Unified Cross-Border Payment Gateway',
      badge: 'Architecture Case Study',
      content: `
        <p><strong>Overview:</strong> Designed a single unified payment API abstracting ACH (domestic), IACH (international ACH), PayPal, and Card payment rails. This centralized layer eliminated the need for client systems to maintain 4 separate external integrations.</p>
        
        <h4>Key Engineering Milestones:</h4>
        <ul class="modal-list">
          <li><strong>High Reliability:</strong> Achieved a <strong>99.7% transaction success rate</strong> by engineering distributed transaction logs, automatic idempotency keys, and smart routing retry systems.</li>
          <li><strong>Serverless Scale:</strong> Developed an AWS Lambda and API Gateway infrastructure handling <strong>10K+ daily transactions</strong>. Latency was optimized using connection pooling for databases and fine-tuned provisioned concurrency.</li>
          <li><strong>Performance Optimization:</strong> Decoupled latency-sensitive operations via AWS SQS + SNS, lowering core API response times from 820ms to 310ms.</li>
          <li><strong>Compliance & Security:</strong> Built automated KYC/AML data pipelines to process cross-border transactions under strict regulatory SLAs.</li>
        </ul>

        <h4>System Tech Stack:</h4>
        <div class="modal-tags">
          <span class="tech-tag">Node.js</span>
          <span class="tech-tag">TypeScript</span>
          <span class="tech-tag">AWS Lambda</span>
          <span class="tech-tag">DynamoDB</span>
          <span class="tech-tag">SQS</span>
          <span class="tech-tag">EventBridge</span>
          <span class="tech-tag">Redis</span>
        </div>
      `
    },
    openmednet: {
      title: 'OpenMedNet (OMN) — Healthcare Portal',
      badge: 'Software Optimization',
      content: `
        <p><strong>Overview:</strong> Architected and delivered community collaboration features for OMN, a medical research web portal connecting 5,000+ patients and doctors across 12 healthcare systems.</p>
        
        <h4>Key Engineering Milestones:</h4>
        <ul class="modal-list">
          <li><strong>Memory Profiling:</strong> Optimized application memory usage by 30% and improved initial page load performance by 45% via active script profiling, image lazy-loading, and database indexing.</li>
          <li><strong>Monolith Decomposition:</strong> Migrated legacy monolith systems into clean, modular service packages. Isolated critical domain failure boundaries, reducing deployment time from 3 hours to 40 minutes and eliminating P1 severity incidents.</li>
          <li><strong>Robust API Validation:</strong> Overhauled validation routines and error formatting across 20+ REST API endpoints, cutting endpoint error rates from 4.2% to 0.6% within two sprints.</li>
        </ul>

        <h4>System Tech Stack:</h4>
        <div class="modal-tags">
          <span class="tech-tag">Ruby on Rails</span>
          <span class="tech-tag">AngularJS</span>
          <span class="tech-tag">PostgreSQL</span>
          <span class="tech-tag">jQuery</span>
          <span class="tech-tag">AJAX</span>
        </div>
      `
    },
    cheersbye: {
      title: 'Cheersbye Platform — Core Food Ordering Engine',
      badge: 'Full-Stack Development',
      content: `
        <p><strong>Overview:</strong> Owned the complete product life cycle for Cheersbye's flagship food portal and restaurant CMS systems, building scalable transactional layers from scratch.</p>
        
        <h4>Key Engineering Milestones:</h4>
        <ul class="modal-list">
          <li><strong>API Engine:</strong> Designed and deployed the core REST APIs supporting iOS and Android mobile app clients handling <strong>2,000+ daily orders</strong> across 15+ restaurant partners.</li>
          <li><strong>CMS Portals:</strong> Engineered and scaled centralized content management portals for major clients like Citrus Hotel and Ideal Beach Resort, enabling instant content sync and pricing updates.</li>
          <li><strong>SDLC Management:</strong> Ran client discovery phases, set infrastructure templates, and managed direct deployments with zero client-escalated incidents.</li>
        </ul>

        <h4>System Tech Stack:</h4>
        <div class="modal-tags">
          <span class="tech-tag">PHP</span>
          <span class="tech-tag">MySQL</span>
          <span class="tech-tag">AngularJS</span>
          <span class="tech-tag">JavaScript</span>
          <span class="tech-tag">HTML5 / CSS3</span>
        </div>
      `
    }
  };

  // Open Modal Helper
  function openModal(projectId) {
    const data = projectDetails[projectId];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalBadge.textContent = data.badge;
    modalBody.innerHTML = data.content;
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  }

  // Close Modal Helper
  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Event Listeners for Modal Buttons
  document.getElementById('viewKyckGlobalBtn').addEventListener('click', () => openModal('kyckglobal'));
  document.getElementById('viewOmnBtn').addEventListener('click', () => openModal('openmednet'));
  document.getElementById('viewCheersbyeBtn').addEventListener('click', () => openModal('cheersbye'));

  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });




});
