/* ============================================
   Gallery Controller - Vanilla JS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================
   // Gallery Data
   // ============================================
   const galleryData = [
     { 
       src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&h=400&fit=crop&auto=format', 
       category: 'campus', 
       caption: 'School Campus Overview' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=500&fit=crop&auto=format', 
       category: 'classrooms', 
       caption: 'Modern Classroom' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop&auto=format', 
       category: 'campus', 
       caption: 'School Building' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&h=300&fit=crop&auto=format', 
       category: 'events', 
       caption: 'Annual Day Celebration' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop&auto=format', 
       category: 'activities', 
       caption: 'Sports Day' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=500&fit=crop&auto=format', 
       category: 'classrooms', 
       caption: 'Science Lab' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&h=400&fit=crop&auto=format', 
       category: 'events', 
       caption: 'Cultural Fest' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=300&fit=crop&auto=format', 
       category: 'activities', 
       caption: 'Art & Craft Session' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop&auto=format', 
       category: 'campus', 
       caption: 'Library' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&h=500&fit=crop&auto=format', 
       category: 'classrooms', 
       caption: 'Computer Lab' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop&auto=format', 
       category: 'events', 
       caption: 'Graduation Ceremony' 
     },
     { 
       src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=300&fit=crop&auto=format', 
       category: 'activities', 
       caption: 'Music Class' 
     }
   ];

  // ============================================
  // DOM Elements
  // ============================================
  const galleryGrid = document.getElementById('galleryGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-nav.prev');
  const lightboxNext = document.querySelector('.lightbox-nav.next');

  // ============================================
  // State
  // ============================================
  let currentFilter = 'all';
  let currentGalleryItems = [];
  let currentLightboxIndex = 0;

  // ============================================
  // Early exit if no gallery exists
  // ============================================
  if (!galleryGrid) {
    return;
  }

  // ============================================
  // Render Gallery
  // ============================================
  function renderGallery(filter = 'all') {
    const filtered = filter === 'all' 
      ? galleryData 
      : galleryData.filter(item => item.category === filter);
    
    currentGalleryItems = filtered;
    
    if (filtered.length === 0) {
      galleryGrid.innerHTML = `
        <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
          <i class="fas fa-images" style="font-size: 3rem; color: var(--gray);"></i>
          <p style="color: var(--gray); margin-top: 1rem;">No images found in this category.</p>
        </div>
      `;
      return;
    }

    galleryGrid.innerHTML = '';
    
    filtered.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = 'gallery-item';
      div.setAttribute('data-category', item.category);
      div.setAttribute('data-index', index);
      div.innerHTML = `
        <img src="${item.src}" alt="${item.caption}" loading="lazy">
        <div class="gallery-overlay">
          <i class="fas fa-search-plus"></i>
          <p>${item.caption}</p>
        </div>
      `;
      
      // Open lightbox on click
      div.addEventListener('click', function() {
        const index = parseInt(this.getAttribute('data-index'));
        openLightbox(index);
      });
      
      // Keyboard accessibility
      div.setAttribute('tabindex', '0');
      div.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const index = parseInt(this.getAttribute('data-index'));
          openLightbox(index);
        }
      });
      
      galleryGrid.appendChild(div);
    });
  }

  // ============================================
  // Lightbox Functions
  // ============================================
  function openLightbox(index) {
    if (!lightbox || !lightboxImg) return;
    
    currentLightboxIndex = index;
    const item = currentGalleryItems[index];
    if (!item) return;
    
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption;
    }
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Update navigation buttons visibility
    updateLightboxNav();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  function updateLightboxNav() {
    if (!lightboxPrev || !lightboxNext) return;
    
    if (currentGalleryItems.length <= 1) {
      lightboxPrev.style.display = 'none';
      lightboxNext.style.display = 'none';
      return;
    }
    
    lightboxPrev.style.display = 'block';
    lightboxNext.style.display = 'block';
  }

  function navigateLightbox(direction) {
    if (currentGalleryItems.length === 0) return;
    
    let newIndex = currentLightboxIndex + direction;
    if (newIndex < 0) newIndex = currentGalleryItems.length - 1;
    if (newIndex >= currentGalleryItems.length) newIndex = 0;
    
    openLightbox(newIndex);
  }

  // ============================================
  // Lightbox Event Listeners
  // ============================================
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', function(e) {
      if (e.target === this) {
        closeLightbox();
      }
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function(e) {
      e.stopPropagation();
      navigateLightbox(-1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', function(e) {
      e.stopPropagation();
      navigateLightbox(1);
    });
  }

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', function(e) {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    
    switch(e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        navigateLightbox(-1);
        break;
      case 'ArrowRight':
        e.preventDefault();
        navigateLightbox(1);
        break;
    }
  });

  // ============================================
  // Filter Buttons
  // ============================================
  filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      // Update active state
      filterButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      // Get filter value
      currentFilter = this.getAttribute('data-filter');
      
      // Render gallery with filter
      renderGallery(currentFilter);
      
      // Reset lightbox index
      currentLightboxIndex = 0;
    });
  });

  // ============================================
  // Initialize Gallery
  // ============================================
  renderGallery('all');

  // ============================================
  // Console info
  // ============================================
  console.log('🖼️ Gallery initialized');
  console.log(`📸 ${galleryData.length} images loaded`);
  console.log(`🏷️ ${filterButtons.length} filter categories available`);

}); // End DOMContentLoaded