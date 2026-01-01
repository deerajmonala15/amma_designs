import './style.css'

// Mobile Navigation Toggle
const navSlide = () => {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-links li');

  burger.addEventListener('click', () => {
    // Toggle Nav
    nav.classList.toggle('nav-active');

    // Burger Animation
    burger.classList.toggle('toggle');
  });
}

navSlide();

// Intersection Observer for Fade-in Animations
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function (entries, appearOnScroll) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) {
      return;
    } else {
      entry.target.classList.add('visible');
      appearOnScroll.unobserve(entry.target);
    }
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// Header Scroll Effect (Optional: add shadow on scroll)
const header = document.getElementById('main-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
  } else {
    header.style.boxShadow = "none";
  }
});

// Contact Form Submission Handler
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Update button state
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    try {
      const formData = new FormData(contactForm);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Thank you! Your message has been sent successfully.';
        contactForm.reset();
      } else {
        formStatus.className = 'form-status error';
        formStatus.textContent = '✗ Something went wrong. Please try again or email us directly.';
      }
    } catch (error) {
      formStatus.className = 'form-status error';
      formStatus.textContent = '✗ Network error. Please check your connection and try again.';
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

// Gallery Modal Functionality - Supports Mixed Media (Images + Videos)
const galleryModal = document.getElementById('gallery-modal');
const modalImage = document.getElementById('modal-image');
const modalVideo = document.getElementById('modal-video');
const modalThumbnails = document.getElementById('modal-thumbnails');
const currentIndexSpan = document.getElementById('current-index');
const totalCountSpan = document.getElementById('total-count');
const closeBtn = document.querySelector('.modal-close');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const modalBackdrop = document.querySelector('.modal-backdrop');

// Media items array with format: { type: 'image' | 'video', src: string }
let currentMedia = [];
let currentIndex = 0;

// Open gallery with mixed media (images and videos)
function openGallery(mediaItems, startIndex = 0) {
  currentMedia = mediaItems;
  currentIndex = startIndex;

  totalCountSpan.textContent = mediaItems.length;

  // Generate thumbnails for both images and videos
  modalThumbnails.innerHTML = mediaItems.map((item, index) => {
    if (item.type === 'video') {
      return `
        <div class="thumbnail-item ${index === startIndex ? 'active' : ''}" data-index="${index}">
          <div class="video-thumb-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </div>
          <video src="${item.src}" muted></video>
        </div>
      `;
    } else {
      return `
        <div class="thumbnail-item ${index === startIndex ? 'active' : ''}" data-index="${index}">
          <img src="${item.src}" alt="Thumbnail ${index + 1}">
        </div>
      `;
    }
  }).join('');

  // Add click handlers to thumbnails
  document.querySelectorAll('.thumbnail-item').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const index = parseInt(thumb.dataset.index);
      showMediaItem(index);
    });
  });

  showMediaItem(startIndex);
  galleryModal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Show/hide navigation based on media count
  prevBtn.style.display = mediaItems.length > 1 ? 'flex' : 'none';
  nextBtn.style.display = mediaItems.length > 1 ? 'flex' : 'none';
  document.querySelector('.modal-counter').style.display = 'block';
}

// Show specific media item (image or video)
function showMediaItem(index) {
  if (currentMedia.length === 0) return;

  // Stop any playing video before switching
  modalVideo.pause();
  modalVideo.currentTime = 0;

  currentIndex = index;
  const item = currentMedia[index];

  if (item.type === 'video') {
    modalImage.style.display = 'none';
    modalVideo.style.display = 'block';
    modalVideo.querySelector('source').src = item.src;
    modalVideo.load();
    // Don't autoplay - let user control
  } else {
    modalImage.style.display = 'block';
    modalVideo.style.display = 'none';
    modalImage.src = item.src;
  }

  currentIndexSpan.textContent = index + 1;

  // Update active thumbnail
  document.querySelectorAll('.thumbnail-item').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === index);
  });

  // Update button states
  updateNavButtons();
}

// Update navigation buttons
function updateNavButtons() {
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === currentMedia.length - 1;
}

// Navigate to previous item
function prevItem() {
  if (currentIndex > 0) {
    showMediaItem(currentIndex - 1);
  }
}

// Navigate to next item
function nextItem() {
  if (currentIndex < currentMedia.length - 1) {
    showMediaItem(currentIndex + 1);
  }
}

// Close gallery
function closeGallery() {
  galleryModal.classList.remove('active');
  document.body.style.overflow = '';

  // Stop video if playing
  modalVideo.pause();
  modalVideo.currentTime = 0;
}

// Event listeners
if (closeBtn) closeBtn.addEventListener('click', closeGallery);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeGallery);
if (prevBtn) prevBtn.addEventListener('click', prevItem);
if (nextBtn) nextBtn.addEventListener('click', nextItem);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (!galleryModal.classList.contains('active')) return;

  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowLeft') prevItem();
  if (e.key === 'ArrowRight') nextItem();
});

// Handle view gallery button clicks
document.querySelectorAll('.view-gallery-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();

    const mediaData = btn.dataset.media;
    const imagesData = btn.dataset.images; // Legacy support
    const videoData = btn.dataset.video; // Legacy support

    if (mediaData) {
      // New format: mixed media array
      try {
        const media = JSON.parse(mediaData);
        openGallery(media);
      } catch (err) {
        console.error('Error parsing media:', err);
      }
    } else if (videoData) {
      // Legacy: single video
      openGallery([{ type: 'video', src: videoData }]);
    } else if (imagesData) {
      // Legacy: images array
      try {
        const images = JSON.parse(imagesData);
        const media = images.map(src => ({ type: 'image', src }));
        openGallery(media);
      } catch (err) {
        console.error('Error parsing images:', err);
      }
    }
  });
});
