/* ============================================
   Hero Slider - Vanilla JS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================
  // DOM Elements
  // ============================================
  const sliderContainer = document.querySelector('.slider-container');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');

  // ============================================
  // Early exit if no slider exists
  // ============================================
  if (!sliderContainer || slides.length === 0) {
    return;
  }

  // ============================================
  // Slider State
  // ============================================
  let currentSlide = 0;
  let slideInterval = null;
  const intervalTime = 5000; // 5 seconds
  let isTransitioning = false;

  // ============================================
  // Create Dots
  // ============================================
  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    slides.forEach(function(_, index) {
      const dot = document.createElement('span');
      dot.setAttribute('data-index', index);
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', function() {
        goToSlide(index);
      });
      dotsContainer.appendChild(dot);
    });
  }

  // ============================================
  // Update Dots
  // ============================================
  function updateDots() {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('span');
    dots.forEach(function(dot, index) {
      dot.classList.toggle('active', index === currentSlide);
    });
  }

  // ============================================
  // Go to Specific Slide
  // ============================================
  function goToSlide(index) {
    if (isTransitioning) return;
    if (index === currentSlide) return;
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    isTransitioning = true;
    
    // Remove active class from current slide
    slides[currentSlide].classList.remove('active');
    
    // Update current slide index
    currentSlide = index;
    
    // Add active class to new slide
    slides[currentSlide].classList.add('active');
    
    // Update dots
    updateDots();
    
    // Reset transition lock after animation
    setTimeout(function() {
      isTransitioning = false;
    }, 800);
  }

  // ============================================
  // Next Slide
  // ============================================
  function nextSlide() {
    if (isTransitioning) return;
    goToSlide(currentSlide + 1);
  }

  // ============================================
  // Previous Slide
  // ============================================
  function prevSlide() {
    if (isTransitioning) return;
    goToSlide(currentSlide - 1);
  }

  // ============================================
  // Start Auto-Play
  // ============================================
  function startAutoPlay() {
    if (slideInterval) {
      clearInterval(slideInterval);
    }
    slideInterval = setInterval(nextSlide, intervalTime);
  }

  // ============================================
  // Stop Auto-Play
  // ============================================
  function stopAutoPlay() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  // ============================================
  // Reset Auto-Play Timer
  // ============================================
  function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  // ============================================
  // Keyboard Navigation
  // ============================================
  function handleKeydown(e) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
      resetAutoPlay();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
      resetAutoPlay();
    }
  }

  // ============================================
  // Touch Support for Mobile
  // ============================================
  let touchStartX = 0;
  let touchEndX = 0;
  let isSwiping = false;

  function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
    isSwiping = true;
  }

  function handleTouchEnd(e) {
    if (!isSwiping) return;
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    
    // Minimum swipe distance (50px)
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swipe left -> next
        nextSlide();
      } else {
        // Swipe right -> previous
        prevSlide();
      }
      resetAutoPlay();
    }
    isSwiping = false;
  }

  // ============================================
  // Pause on Hover
  // ============================================
  function handleMouseEnter() {
    stopAutoPlay();
  }

  function handleMouseLeave() {
    startAutoPlay();
  }

  // ============================================
  // Initialize Slider
  // ============================================
  function initSlider() {
    // Set first slide as active
    slides.forEach(function(slide, index) {
      if (index === 0) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Create dots
    createDots();

    // Set initial slide index
    currentSlide = 0;
    updateDots();

    // Start auto-play
    startAutoPlay();

    // Event Listeners
    if (prevBtn) {
      prevBtn.addEventListener('click', function(e) {
        e.preventDefault();
        prevSlide();
        resetAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function(e) {
        e.preventDefault();
        nextSlide();
        resetAutoPlay();
      });
    }

    // Keyboard navigation
    document.addEventListener('keydown', handleKeydown);

    // Touch events
    sliderContainer.addEventListener('touchstart', handleTouchStart, { passive: true });
    sliderContainer.addEventListener('touchend', handleTouchEnd, { passive: true });

    // Pause on hover
    sliderContainer.addEventListener('mouseenter', handleMouseEnter);
    sliderContainer.addEventListener('mouseleave', handleMouseLeave);

    // Cleanup on page unload
    window.addEventListener('beforeunload', function() {
      stopAutoPlay();
    });
  }

  // ============================================
  // Handle Visibility Change (Tab switch)
  // ============================================
  function handleVisibilityChange() {
    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
  }

  document.addEventListener('visibilitychange', handleVisibilityChange);

  // ============================================
  // Start Slider
  // ============================================
  initSlider();

  // ============================================
  // Console info
  // ============================================
  console.log('🎠 Hero Slider initialized');
  console.log(`📸 ${slides.length} slides loaded`);
  console.log(`⏱️ Auto-slide interval: ${intervalTime/1000} seconds`);

}); // End DOMContentLoaded