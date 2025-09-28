'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');
  let currentIndex = 0;
  const totalSlides = cards.length;

  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const currentSlideSpan = document.getElementById('current-slide');
  const totalSlidesSpan = document.getElementById('total-slides');

  const rightTitle = document.getElementById('right-title');
  const rightDesc  = document.getElementById('right-desc');

  // Initialize total slide count
  totalSlidesSpan.textContent = totalSlides;

  function rotateCards() {
    // Rotate and stack the cards
    let angle = 0;
    cards.forEach((card) => {
      if (card.classList.contains('active')) {
        // Cards that are already passed will move upwards and rotate
        card.style.transform = 'translate(-50%, -120vh) rotate(-48deg)';
      } else {
        // Remaining cards are stacked with a slight rotation
        card.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
        angle -= 10;
      }
    });
  }

  function animateRightOut() {
    // Animate the right side (title + description) out
    rightTitle.style.transition = 'transform 400ms ease, opacity 400ms ease';
    rightDesc.style.transition  = 'transform 400ms ease, opacity 400ms ease';

    rightTitle.style.opacity = 0;
    rightDesc.style.opacity  = 0;

    rightTitle.style.transform = 'translateY(-40px) rotate(-3deg)';
    rightDesc .style.transform = 'translateY(-40px) rotate(-3deg)';
  }

  function animateRightIn() {
    // Animate the right side (title + description) back in
    requestAnimationFrame(() => {
      rightTitle.style.transform = 'translateY(0) rotate(0)';
      rightDesc .style.transform = 'translateY(0) rotate(0)';

      rightTitle.style.opacity = 1;
      rightDesc .style.opacity  = 1;
    });
  }

  function updateRightContent() {
    // Update right panel with content from the active card
    const activeCard = cards[currentIndex];
    const title   = activeCard.dataset.title || 'The 100 Girlfriends';
    const desc    = activeCard.dataset.description || '';
    const seeMore = activeCard.dataset.url || '#';

    // Play out animation, then swap content, then play in animation
    animateRightOut();

    setTimeout(() => {
      rightTitle.textContent = title;
      rightDesc.innerHTML = `
        ${desc}
        <br/>
        <a class="cta-btn" href="${seeMore}" target="_blank" rel="noopener">See More...</a>
      `;
      animateRightIn();
    }, 200);
  }

  function updateSlider() {
    // Mark passed cards as active
    cards.forEach(card => card.classList.remove('active'));
    for (let i = 0; i < currentIndex; i++) {
      cards[i].classList.add('active');
    }

    rotateCards();
    currentSlideSpan.textContent = currentIndex + 1;

    // Enable/disable navigation buttons
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalSlides - 1;

    // Update the right-hand content panel
    updateRightContent();
  }

  function nextSlide() {
    if (currentIndex < totalSlides - 1) {
      currentIndex++;
      updateSlider();
    }
  }

  function prevSlide() {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  }

  // --- Event bindings ---
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft')  prevSlide();
  });

  // Optional: navigate with mouse wheel (with lock to prevent spam)
  let wheelLock = false;
  document.addEventListener('wheel', (e) => {
    if (wheelLock) return;
    wheelLock = true;
    if (e.deltaY > 0) nextSlide(); else prevSlide();
    setTimeout(() => { wheelLock = false; }, 450);
  }, { passive: true });

  // Initial render
  updateSlider();
});
