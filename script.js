// ============================================
// IMAGE GALLERY JAVASCRIPT
// Author: Ashar Ijaz
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // Select DOM Elements
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('search-input');
  const noResults = document.getElementById('no-results');

  // Lightbox Elements
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const closeBtn = document.getElementById('close-btn');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  // Active state trackers
  let currentFilter = 'all';
  let searchQuery = '';
  let visibleItems = [...galleryItems];
  let currentIndex = 0;

  // Filter & Search Function
  function filterGallery() {
    let count = 0;
    visibleItems = [];

    galleryItems.forEach(item => {
      const category = item.dataset.category.toLowerCase();
      const title = item.dataset.title.toLowerCase();

      const matchesFilter = (currentFilter === 'all' || category === currentFilter);
      const matchesSearch = title.includes(searchQuery) || category.includes(searchQuery);

      if (matchesFilter && matchesSearch) {
        item.classList.remove('hide');
        visibleItems.push(item);
        count++;
      } else {
        item.classList.add('hide');
      }
    });

    // Toggle No Results Message
    if (count === 0) {
      noResults.classList.add('show');
    } else {
      noResults.classList.remove('show');
    }
  }

  // Filter Button Event Listeners
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter.toLowerCase();
      filterGallery();
    });
  });

  // Search Input Event Listener
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    filterGallery();
  });

  // Open Lightbox
  function openLightbox(index) {
    if (visibleItems.length === 0) return;
    
    currentIndex = index;
    const item = visibleItems[currentIndex];
    const img = item.querySelector('img');
    
    lightboxImg.src = img.src;
    lightboxImg.alt = item.dataset.title;
    lightboxTitle.textContent = item.dataset.title;
    lightboxCategory.textContent = item.dataset.category;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Close Lightbox
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  // Navigate Lightbox
  function changeSlide(direction) {
    if (visibleItems.length === 0) return;

    if (direction === 'next') {
      currentIndex = (currentIndex + 1) % visibleItems.length;
    } else if (direction === 'prev') {
      currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    }

    openLightbox(currentIndex);
  }

  // Click Event on Gallery Items to Open Lightbox
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const indexInVisible = visibleItems.indexOf(item);
      if (indexInVisible !== -1) {
        openLightbox(indexInVisible);
      }
    });
  });

  // Lightbox Navigation Event Listeners
  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => changeSlide('prev'));
  nextBtn.addEventListener('click', () => changeSlide('next'));

  // Close when clicking outside image content
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      changeSlide('next');
    } else if (e.key === 'ArrowLeft') {
      changeSlide('prev');
    }
  });

});
