/* ============================================
   Counter Animation - Vanilla JS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================
  // Counter Animation
  // ============================================
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  // ============================================
  // Early exit if no counters exist
  // ============================================
  if (counters.length === 0) {
    return;
  }

  // ============================================
  // Animate a single counter
  // ============================================
  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    if (isNaN(target) || target <= 0) {
      element.textContent = '0';
      return;
    }

    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    const startValue = 0;

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(eased * target);
      
      element.textContent = currentValue.toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(updateCounter);
  }

  // ============================================
  // Animate all counters
  // ============================================
  function animateAllCounters() {
    if (countersAnimated) return;
    
    counters.forEach(function(counter) {
      animateCounter(counter);
    });
    
    countersAnimated = true;
  }

  // ============================================
  // Intersection Observer for triggering counters
  // ============================================
  if ('IntersectionObserver' in window) {
    // Find the parent section containing counters
    let counterSection = null;
    if (counters.length > 0) {
      counterSection = counters[0].closest('.stats');
    }
    
    if (counterSection) {
      const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting && !countersAnimated) {
            animateAllCounters();
          }
        });
      }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
      });
      
      observer.observe(counterSection);
    } else {
      // Fallback: animate on load if section not found
      setTimeout(animateAllCounters, 500);
    }
  } else {
    // Fallback for older browsers
    setTimeout(animateAllCounters, 500);
  }

  // ============================================
  // Handle visibility change (tab switch)
  // ============================================
  function handleVisibilityChange() {
    if (!document.hidden && !countersAnimated) {
      // Check if counters are in viewport before animating
      if (counters.length > 0) {
        const counterSection = counters[0].closest('.stats');
        if (counterSection) {
          const rect = counterSection.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
          if (isVisible) {
            animateAllCounters();
          }
        }
      }
    }
  }

  document.addEventListener('visibilitychange', handleVisibilityChange);

  // ============================================
  // Re-animate on window resize (if not animated)
  // ============================================
  let resizeTimeout = null;
  window.addEventListener('resize', function() {
    if (countersAnimated) return;
    
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
      if (counters.length > 0) {
        const counterSection = counters[0].closest('.stats');
        if (counterSection) {
          const rect = counterSection.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
          if (isVisible) {
            animateAllCounters();
          }
        }
      }
    }, 300);
  }, { passive: true });

  // ============================================
  // Manual trigger for counters (useful for debugging)
  // ============================================
  window.triggerCounters = function() {
    animateAllCounters();
    console.log('✅ Counters manually triggered');
  };

  // ============================================
  // Console info
  // ============================================
  console.log(`📊 ${counters.length} counter(s) found and initialized`);
  console.log('💡 Tip: Call window.triggerCounters() to manually start counters');

}); // End DOMContentLoaded