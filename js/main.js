/**
 * FITFUSION Premium Fitness Website
 * Core Interactive Client JavaScript Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initGlobalNavigation();
  initTestimonialSlider();
  initNewsletterForm();
  
  // Page-specific initializations
  if (document.getElementById('bmi-calc-btn')) {
    initBMICalculator();
  }
  
  if (document.querySelector('.filter-btn')) {
    initProgramFilter();
  }
  
  if (document.querySelector('.coach-card')) {
    initCoachModal();
  }
  
  if (document.getElementById('booking-multi-form')) {
    initBookingEngine();
  }
});

/* ==========================================================================
   1. GLOBAL STICKY HEADER & RESPONSIVE MOBILE NAVIGATION MENU
   ========================================================================== */
function initGlobalNavigation() {
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Scroll Class Trigger
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Hamburger Toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Close Mobile Menu on Link Clicks
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Automatically mark current page active in menu
  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
  
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === pageName || (pageName === '' && linkHref === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================================================
   2. HOMEPAGE TESTIMONIAL CAROUSEL SLIDER
   ========================================================================== */
function initTestimonialSlider() {
  const items = document.querySelectorAll('.testimonial-item');
  const dots = document.querySelectorAll('.dot');
  if (items.length === 0) return;

  let currentIndex = 0;
  let timer = null;

  function showSlide(index) {
    items.forEach(item => item.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    items[index].classList.add('active');
    dots[index].classList.add('active');
    currentIndex = index;
  }

  function startAutoPlay() {
    timer = setInterval(() => {
      let nextIndex = (currentIndex + 1) % items.length;
      showSlide(nextIndex);
    }, 5000);
  }

  function resetAutoPlay() {
    clearInterval(timer);
    startAutoPlay();
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      resetAutoPlay();
    });
  });

  // Start slider
  showSlide(0);
  startAutoPlay();
}

/* ==========================================================================
   3. CLIENT-SIDE NEWSLETTER FORM SUBMISSION
   ========================================================================== */
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;

  const input = form.querySelector('.cta-input');
  const submitBtn = form.querySelector('.cta-btn');
  const successMsg = document.getElementById('newsletter-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailValue = input.value.trim();

    if (!validateEmail(emailValue)) {
      alert('Please enter a valid email address.');
      input.focus();
      return;
    }

    // Dynamic success animation trigger
    submitBtn.innerHTML = 'Subscribing...';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      successMsg.style.display = 'block';
      successMsg.innerHTML = `<i class='fas fa-check-circle highlight'></i> Thank you! <strong>${emailValue}</strong> has been subscribed successfully!`;
    }, 1200);
  });
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}

/* ==========================================================================
   4. PROGRAMS PAGE: CATEGORY GRID FILTER
   ========================================================================== */
function initProgramFilter() {
  const filters = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.gallery-card');
  if (filters.length === 0) return;

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      // Toggle Active Class
      filters.forEach(btn => btn.classList.remove('active'));
      filter.classList.add('active');

      const category = filter.getAttribute('data-filter');

      cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          if (category === 'all' || cardCat === category) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });
}

/* ==========================================================================
   5. PROGRAMS PAGE: INTERACTIVE BMI CALCULATOR WIDGET
   ========================================================================== */
function initBMICalculator() {
  const calcBtn = document.getElementById('bmi-calc-btn');
  const heightInput = document.getElementById('bmi-height');
  const weightInput = document.getElementById('bmi-weight');
  const scoreDisplay = document.getElementById('bmi-score');
  const statusDisplay = document.getElementById('bmi-status');
  const adviceDisplay = document.getElementById('bmi-advice');
  const resultCard = document.getElementById('bmi-result');
  const pointer = document.getElementById('bmi-pointer');

  if (!calcBtn) return;

  calcBtn.addEventListener('click', () => {
    const height = parseFloat(heightInput.value) / 100; // cm to m
    const weight = parseFloat(weightInput.value);

    if (isNaN(height) || height <= 0 || isNaN(weight) || weight <= 0) {
      alert('Please enter valid numeric height and weight values.');
      return;
    }

    const bmi = (weight / (height * height)).toFixed(1);
    
    // Determine category and advice
    let status = '';
    let advice = '';
    let pointerPercentage = 50; // default center

    if (bmi < 18.5) {
      status = 'Underweight';
      advice = 'Focus on a nutrient-rich caloric surplus and structured strength building at FITFUSION. Our personalized coaching programs will help you safely gain lean muscle mass.';
      pointerPercentage = 15;
    } else if (bmi >= 18.5 && bmi < 24.9) {
      status = 'Normal Weight';
      advice = 'Incredible! You are in an optimal healthy range. Maintain your superb vitality by balancing HIIT cardio conditioning with strength training classes at our studios.';
      pointerPercentage = 40;
    } else if (bmi >= 25 && bmi < 29.9) {
      status = 'Overweight';
      advice = 'A smart lifestyle shift can optimize your body composition. Engage in regular high-energy Cardio Conditioning and HIIT programs to increase metabolism and shed fat.';
      pointerPercentage = 68;
    } else {
      status = 'Obese';
      advice = 'Take charge of your wellness journey. Combine professional nutrition consults with low-impact cardio classes and basic resistance work. Safety and consistency are key!';
      pointerPercentage = 90;
    }

    // Trigger visual fade-in
    resultCard.style.display = 'flex';
    scoreDisplay.innerHTML = bmi;
    statusDisplay.innerHTML = status;
    adviceDisplay.innerHTML = advice;

    // Slide neon pointer to matching zone
    setTimeout(() => {
      pointer.style.left = `${pointerPercentage}%`;
    }, 100);
  });
}

/* ==========================================================================
   6. COACHES PAGE: POPUP DETAILS MODAL
   ========================================================================== */
function initCoachModal() {
  const overlay = document.getElementById('coach-modal');
  const cards = document.querySelectorAll('.coach-card');
  const closeBtn = document.querySelector('.modal-close');
  
  // Target DOM parts inside modal
  const modalImg = document.getElementById('modal-coach-img');
  const modalSpecialty = document.getElementById('modal-specialty');
  const modalName = document.getElementById('modal-name');
  const modalCert = document.getElementById('modal-cert');
  const modalExperience = document.getElementById('modal-exp');
  const modalBio = document.getElementById('modal-bio');

  if (!overlay || cards.length === 0) return;

  cards.forEach(card => {
    // Add "View Profile" button dynamically or click trigger on whole card
    const infoBox = card.querySelector('.coach-info-box');
    
    // Create view button inside info card
    const viewBtn = document.createElement('button');
    viewBtn.className = 'btn-secondary';
    viewBtn.style.padding = '0.5rem 1.2rem';
    viewBtn.style.fontSize = '0.8rem';
    viewBtn.style.marginTop = '1rem';
    viewBtn.innerHTML = 'View Professional Bio';
    infoBox.appendChild(viewBtn);

    viewBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // Avoid card bubble triggers
      
      const name = card.getAttribute('data-name');
      const specialty = card.getAttribute('data-specialty');
      const imageSrc = card.querySelector('.coach-img').getAttribute('src');
      const certs = card.getAttribute('data-certs') || 'FITFUSION Pro Elite Trainer';
      const exp = card.getAttribute('data-experience') || '8+ Years';
      const bio = card.getAttribute('data-bio') || 'Passionate about shaping elite fitness mindsets and creating body transformations.';

      // Set values inside modal
      modalImg.setAttribute('src', imageSrc);
      modalImg.setAttribute('alt', name);
      modalSpecialty.innerHTML = specialty;
      modalName.innerHTML = name;
      modalCert.innerHTML = certs;
      modalExperience.innerHTML = exp;
      modalBio.innerHTML = bio;

      // Show modal
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Modal Close Events
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  
  // Escape key handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeModal();
    }
  });

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   7. BOOKING PAGE: MULTI-STEP SESSION SCHEDULER & TICKET GENERATOR
   ========================================================================== */
function initBookingEngine() {
  const steps = document.querySelectorAll('.booking-step');
  const stepIndicators = document.querySelectorAll('.step-indicator');
  const nextBtns = document.querySelectorAll('.btn-next');
  const prevBtns = document.querySelectorAll('.btn-prev');
  const submitBtn = document.getElementById('btn-submit-booking');
  const summaryList = document.querySelector('.summary-list');
  const bookingWrapper = document.getElementById('booking-active-wrapper');
  const successTicket = document.getElementById('booking-ticket-success');

  // Input bindings
  const programSelect = document.getElementById('booking-program');
  const trainerSelect = document.getElementById('booking-trainer');
  const dateInput = document.getElementById('booking-date');
  const nameInput = document.getElementById('booking-name');
  const emailInput = document.getElementById('booking-email');
  const phoneInput = document.getElementById('booking-phone');
  
  // Slots Buttons
  const slotButtons = document.querySelectorAll('.slot-btn');

  let currentStep = 0;
  let selectedSlot = '';

  // Set minimum booking date to today
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // Update Summary Side-Card in Real Time
  function updateSummary() {
    const program = programSelect.options[programSelect.selectedIndex]?.text || 'Not Selected';
    const trainer = trainerSelect.options[trainerSelect.selectedIndex]?.text || 'Not Selected';
    const date = dateInput.value ? formatDate(dateInput.value) : 'Not Selected';
    const slot = selectedSlot || 'Not Selected';
    const name = nameInput.value.trim() || 'Guest User';

    summaryList.innerHTML = `
      <li class="summary-item">
        <span class="summary-label">Selected Program</span>
        <span class="summary-val highlight">${program}</span>
      </li>
      <li class="summary-item">
        <span class="summary-label">Assigned Coach</span>
        <span class="summary-val">${trainer}</span>
      </li>
      <li class="summary-item">
        <span class="summary-label">Session Date</span>
        <span class="summary-val">${date}</span>
      </li>
      <li class="summary-item">
        <span class="summary-label">Chosen Time Slot</span>
        <span class="summary-val highlight">${slot}</span>
      </li>
      <li class="summary-item">
        <span class="summary-label">Member Name</span>
        <span class="summary-val">${name}</span>
      </li>
    `;
  }

  // Form step navigation logic
  function goToStep(stepIdx) {
    steps.forEach((step, idx) => {
      step.classList.remove('active');
      if (idx === stepIdx) step.classList.add('active');
    });

    stepIndicators.forEach((indicator, idx) => {
      indicator.classList.remove('active', 'completed');
      if (idx < stepIdx) {
        indicator.classList.add('completed');
      } else if (idx === stepIdx) {
        indicator.classList.add('active');
      }
    });

    currentStep = stepIdx;
  }

  // Validate fields in current step before moving forward
  function validateStep(stepIdx) {
    if (stepIdx === 0) {
      if (programSelect.value === '' || trainerSelect.value === '') {
        alert('Please choose a training program and elite coach.');
        return false;
      }
    } else if (stepIdx === 1) {
      if (dateInput.value === '') {
        alert('Please choose a session date.');
        return false;
      }
      if (selectedSlot === '') {
        alert('Please select an active time slot.');
        return false;
      }
    } else if (stepIdx === 2) {
      if (nameInput.value.trim() === '' || emailInput.value.trim() === '' || phoneInput.value.trim() === '') {
        alert('Please complete all contact details fields.');
        return false;
      }
      if (!validateEmail(emailInput.value.trim())) {
        alert('Please enter a valid email address.');
        return false;
      }
    }
    return true;
  }

  // Bind step button triggers
  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        goToStep(currentStep + 1);
        updateSummary();
      }
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      goToStep(currentStep - 1);
    });
  });

  // Date and trainer bindings to update scheduler
  if (dateInput) {
    dateInput.addEventListener('change', () => {
      // Simulate random slot bookings based on selected dates
      selectedSlot = '';
      slotButtons.forEach(btn => {
        btn.classList.remove('selected');
        // Randomly disable 2 time slots for dynamic realistic scheduler
        const isReserved = Math.random() < 0.35;
        if (isReserved) {
          btn.classList.add('disabled');
        } else {
          btn.classList.remove('disabled');
        }
      });
      updateSummary();
    });
  }

  // Slot Select bindings
  slotButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('disabled')) return;

      slotButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedSlot = btn.getAttribute('data-slot');
      updateSummary();
    });
  });

  // Track live input updates
  [programSelect, trainerSelect, nameInput].forEach(elem => {
    if (elem) elem.addEventListener('change', updateSummary);
    if (elem) elem.addEventListener('input', updateSummary);
  });

  // Final ticket generation
  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      if (!validateStep(2)) return;

      submitBtn.innerHTML = 'Securing Reservation...';
      submitBtn.disabled = true;

      // Extract details
      const programName = programSelect.options[programSelect.selectedIndex].text;
      const trainerName = trainerSelect.options[trainerSelect.selectedIndex].text;
      const sessionDate = formatDate(dateInput.value);
      const sessionSlot = selectedSlot;
      const memberName = nameInput.value.trim();
      const memberEmail = emailInput.value.trim();

      // Mock random VIP reservation ID
      const datePart = new Date().toISOString().slice(2,10).replace(/-/g,'');
      const randomPart = Math.random().toString(36).substring(2,5).toUpperCase();
      const ticketId = `FF-${datePart}-${randomPart}`;

      setTimeout(() => {
        // Hydrate details onto VIP Ticket Pass
        document.getElementById('t-ticket-id').innerHTML = ticketId;
        document.getElementById('t-program').innerHTML = programName;
        document.getElementById('t-coach').innerHTML = trainerName;
        document.getElementById('t-date').innerHTML = sessionDate;
        document.getElementById('t-slot').innerHTML = sessionSlot;
        document.getElementById('t-member').innerHTML = memberName;
        document.getElementById('t-email').innerHTML = memberEmail;
        document.getElementById('t-barcode-id').innerHTML = ticketId;

        // Visual fade out / swap
        bookingWrapper.style.display = 'none';
        successTicket.style.display = 'block';
        window.scrollTo({ top: 150, behavior: 'smooth' });
      }, 1500);
    });
  }

  // Print function link
  const printBtn = document.getElementById('btn-print-ticket');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Helper date formatter
  function formatDate(dateStr) {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  }
}
