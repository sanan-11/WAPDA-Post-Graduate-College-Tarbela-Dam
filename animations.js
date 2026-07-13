/**
 * WAPDA Post Graduate College Tarbela Dam - Animations & Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all components
  initHeaderScroll();
  initMobileMenu();
  initHeroCarousel();
  initScrollReveals();
  initTestimonialSlider();
  initGalleryFilterAndLightbox();
  initAdmissionFormModal();
});

/* --- STICKY HEADER SCROLL EFFECT --- */
function initHeaderScroll() {
  const header = document.getElementById('mainHeader');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  // Trigger once on page load to check initial position
  handleScroll();
}

/* --- MOBILE NAVIGATION SIDEBAR --- */
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');
const menuBackdrop = document.getElementById('menuBackdrop');

function initMobileMenu() {
  if (navToggle && mobileNav && menuBackdrop) {
    navToggle.addEventListener('click', toggleMobileMenu);
    menuBackdrop.addEventListener('click', toggleMobileMenu);
  }
}

function toggleMobileMenu() {
  navToggle.classList.toggle('open');
  mobileNav.classList.toggle('open');
  menuBackdrop.classList.toggle('open');
  
  // Prevent body scroll when menu is open
  if (mobileNav.classList.contains('open')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

/* --- AUTO-PLAYING HERO CAROUSEL --- */
function initHeroCarousel() {
  const slides = document.querySelectorAll('.carousel-slide');
  const indicators = document.querySelectorAll('.indicator');
  const btnPrev = document.getElementById('carouselPrev');
  const btnNext = document.getElementById('carouselNext');
  
  if (slides.length === 0) return;
  
  let currentSlide = 0;
  let carouselInterval;
  const slideDuration = 5500; // 5.5s change interval

  const showSlide = (index) => {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    if (indicators[currentSlide]) {
      indicators[currentSlide].classList.add('active');
    }
  };

  const nextSlide = () => {
    showSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    showSlide(currentSlide - 1);
  };

  const startAutoPlay = () => {
    stopAutoPlay();
    carouselInterval = setInterval(nextSlide, slideDuration);
  };

  const stopAutoPlay = () => {
    if (carouselInterval) clearInterval(carouselInterval);
  };

  // Nav buttons click
  if (btnPrev && btnNext) {
    btnPrev.addEventListener('click', () => {
      prevSlide();
      startAutoPlay(); // Reset timer on interaction
    });
    btnNext.addEventListener('click', () => {
      nextSlide();
      startAutoPlay();
    });
  }

  // Bullet indicators click
  indicators.forEach(ind => {
    ind.addEventListener('click', (e) => {
      const targetIndex = parseInt(e.target.getAttribute('data-slide'));
      showSlide(targetIndex);
      startAutoPlay();
    });
  });

  // Pause on hover
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', stopAutoPlay);
    heroSection.addEventListener('mouseleave', startAutoPlay);
  }

  // Initial trigger
  startAutoPlay();
}

/* --- SCROLL-REVEAL TRIGGER ANIMATIONS --- */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if (revealElements.length === 0) return;
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Trigger when 15% visible
  };
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve after revealing to prevent repeating animations
        observer.unobserve(entry.target);
      }
    });
  };
  
  const observer = new IntersectionObserver(revealCallback, observerOptions);
  
  revealElements.forEach(el => {
    observer.observe(el);
  });
}

/* --- ACADEMIC PROGRAM TAB SWITCHER --- */
function switchTab(tabId) {
  const contents = document.querySelectorAll('.tab-content');
  const buttons = document.querySelectorAll('.tab-btn');
  
  contents.forEach(content => content.classList.remove('active'));
  buttons.forEach(btn => btn.classList.remove('active'));
  
  const targetContent = document.getElementById(tabId);
  if (targetContent) {
    targetContent.classList.add('active');
  }
  
  // Find the button associated and set active
  const targetBtn = Array.from(buttons).find(btn => btn.textContent.toLowerCase().includes(tabId.substring(0, 5)));
  if (targetBtn) {
    targetBtn.classList.add('active');
  } else {
    // Fallback search
    buttons.forEach(btn => {
      if (btn.getAttribute('onclick').includes(tabId)) {
        btn.classList.add('active');
      }
    });
  }
}

/* --- TESTIMONIAL SLIDER --- */
function initTestimonialSlider() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const btnPrev = document.getElementById('testimonialPrev');
  const btnNext = document.getElementById('testimonialNext');
  
  if (slides.length === 0) return;
  
  let currentSlide = 0;
  let autoplayTimer;
  
  const showSlide = (index) => {
    slides.forEach(slide => slide.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  };
  
  const nextSlide = () => {
    showSlide(currentSlide + 1);
  };
  
  const prevSlide = () => {
    showSlide(currentSlide - 1);
  };
  
  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, 7000); // Rotate every 7s
  };
  
  const stopAutoplay = () => {
    if (autoplayTimer) clearInterval(autoplayTimer);
  };
  
  if (btnPrev && btnNext) {
    btnPrev.addEventListener('click', () => {
      prevSlide();
      startAutoplay();
    });
    btnNext.addEventListener('click', () => {
      nextSlide();
      startAutoplay();
    });
  }
  
  const testimonialBlock = document.querySelector('.testimonial-card');
  if (testimonialBlock) {
    testimonialBlock.addEventListener('mouseenter', stopAutoplay);
    testimonialBlock.addEventListener('mouseleave', startAutoplay);
  }
  
  startAutoplay();
}

/* --- GALLERY CATEGORY FILTER & LIGHTBOX --- */
function initGalleryFilterAndLightbox() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  
  let activeItems = Array.from(galleryItems);
  let currentImgIndex = 0;
  
  // 1. Gallery Filters
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      const filterValue = e.target.getAttribute('data-filter');
      
      activeItems = [];
      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hidden');
          activeItems.push(item);
        } else {
          item.classList.add('hidden');
        }
      });
      
      // Update data-indexes for active slides
      activeItems.forEach((item, index) => {
        item.setAttribute('data-index', index);
      });
    });
  });
  
  // 2. Lightbox Open
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const idx = parseInt(item.getAttribute('data-index'));
      // Adjust index if filtered
      currentImgIndex = idx;
      openLightbox();
    });
  });
  
  const openLightbox = () => {
    const targetItem = activeItems[currentImgIndex];
    if (!targetItem) return;
    
    const imgElement = targetItem.querySelector('img');
    const titleElement = targetItem.querySelector('.gallery-item-title');
    
    lightboxImg.src = imgElement.src;
    lightboxImg.alt = imgElement.alt;
    lightboxCaption.textContent = titleElement ? titleElement.textContent : imgElement.alt;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  
  // 3. Lightbox Controls
  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };
  
  const showNextImg = () => {
    currentImgIndex = (currentImgIndex + 1) % activeItems.length;
    openLightbox();
  };
  
  const showPrevImg = () => {
    currentImgIndex = (currentImgIndex - 1 + activeItems.length) % activeItems.length;
    openLightbox();
  };
  
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', showNextImg);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevImg);
  
  // Close on background click
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  
  // Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImg();
    if (e.key === 'ArrowLeft') showPrevImg();
  });
}

/* --- MULTI-STEP ADMISSION FORM MODAL WIZARD --- */
let activeStep = 1;
const totalSteps = 3;

function initAdmissionFormModal() {
  // Setup key validation event listeners or field masks
  const stdFatherCNIC = document.getElementById('stdFatherCNIC');
  if (stdFatherCNIC) {
    stdFatherCNIC.addEventListener('input', (e) => {
      // Auto hyphen formatting for Pakistani CNIC: XXXXX-XXXXXXX-X
      let val = e.target.value.replace(/\D/g, '');
      if (val.length > 5 && val.length <= 12) {
        val = val.slice(0, 5) + '-' + val.slice(5);
      } else if (val.length > 12) {
        val = val.slice(0, 5) + '-' + val.slice(5, 12) + '-' + val.slice(12, 13);
      }
      e.target.value = val;
    });
  }
}

function openAdmissionModal() {
  const modal = document.getElementById('admissionModal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  activeStep = 1;
  updateFormWizard();
}

function closeAdmissionModal() {
  const modal = document.getElementById('admissionModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Wizard Step Navigator
function navigateStep(direction) {
  if (direction === 1) {
    // Validate current step fields before going forward
    if (!validateStepFields(activeStep)) {
      return; // Stop navigation if form validation fails
    }
  }
  
  activeStep += direction;
  if (activeStep < 1) activeStep = 1;
  if (activeStep > totalSteps) activeStep = totalSteps;
  
  updateFormWizard();
}

// Update views, buttons and dots for Wizard
function updateFormWizard() {
  // Update section display
  for (let i = 1; i <= totalSteps; i++) {
    const section = document.getElementById(`secStep${i}`);
    const dot = document.getElementById(`mStep${i}`);
    
    if (section) {
      if (i === activeStep) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    }
    
    if (dot) {
      dot.classList.remove('active', 'completed');
      if (i === activeStep) {
        dot.classList.add('active');
      } else if (i < activeStep) {
        dot.classList.add('completed');
      }
    }
  }
  
  // Show/Hide buttons based on current step
  const btnBack = document.getElementById('btnModalBack');
  const btnNext = document.getElementById('btnModalNext');
  const btnSubmit = document.getElementById('btnModalSubmit');
  
  if (activeStep === 1) {
    btnBack.style.display = 'none';
    btnNext.style.display = 'inline-flex';
    btnSubmit.style.display = 'none';
  } else if (activeStep === totalSteps) {
    btnBack.style.display = 'inline-flex';
    btnNext.style.display = 'none';
    btnSubmit.style.display = 'inline-flex';
  } else {
    btnBack.style.display = 'inline-flex';
    btnNext.style.display = 'inline-flex';
    btnSubmit.style.display = 'none';
  }
}

// Validation helper for inputs in active section
function validateStepFields(step) {
  const activeSection = document.getElementById(`secStep${step}`);
  if (!activeSection) return true;
  
  const inputs = activeSection.querySelectorAll('input, select, checkbox');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!input.checkValidity()) {
      input.reportValidity();
      isValid = false;
    }
  });
  
  return isValid;
}

/* --- FORM SUBMISSION HANDLERS --- */
function handleAdmissionSubmit(e) {
  e.preventDefault();
  
  if (!validateStepFields(activeStep)) return;
  
  const submitBtn = document.getElementById('btnModalSubmit');
  const originalText = submitBtn.innerHTML;
  
  // Submit state visualization
  submitBtn.disabled = true;
  submitBtn.innerHTML = 'Submitting... <i class="fa-solid fa-spinner fa-spin"></i>';
  
  // Simulate API submit latency
  setTimeout(() => {
    closeAdmissionModal();
    showToastNotification();
    
    // Reset Form
    document.getElementById('admissionForm').reset();
    activeStep = 1;
    updateFormWizard();
    
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
  }, 1500);
}

function handleInquirySubmit(e) {
  e.preventDefault();
  
  const form = document.getElementById('inquiryForm');
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  
  btn.disabled = true;
  btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
  
  setTimeout(() => {
    showToastNotification();
    form.reset();
    
    btn.disabled = false;
    btn.innerHTML = originalText;
  }, 1200);
}

// Toast Display notification
function showToastNotification() {
  const toast = document.getElementById('toast');
  toast.classList.add('active');
  
  setTimeout(() => {
    toast.classList.remove('active');
  }, 4000);
}
