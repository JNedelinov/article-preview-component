'use strict';

const shareBtn = document.getElementById('share-toggle-btn');
const cardMetaEl = document.querySelector('.preview-card__meta');
const sharePopupEl = document.getElementById('share-popup');
const authorProfileEl = document.querySelector('.author-profile');

shareBtn.addEventListener('click', () => {
  // Toggle the new BEM modifier class and the hidden class
  cardMetaEl.classList.toggle('preview-card__meta--share-active');
  sharePopupEl.classList.toggle('hidden');

  // Accessibility: Update the aria-expanded attribute for screen readers
  const isExpanded = shareBtn.getAttribute('aria-expanded') === 'true';
  shareBtn.setAttribute('aria-expanded', !isExpanded);

  // check the view (mobile/tablet/desktop)
  if (document.body.clientWidth < 530) {
    // show/hide the author div whether or not the share button is already clicked
    if (cardMetaEl.classList.contains('preview-card__meta--share-active')) {
      authorProfileEl.classList.add('hidden');
    } else {
      authorProfileEl.classList.remove('hidden');
    }
  } else {
    authorProfileEl.classList.remove('hidden');
  }
});

window.addEventListener('resize', () => {
  const clientWidth = document.body.clientWidth;

  // check whether the share button is already clicked
  if (cardMetaEl.classList.contains('preview-card__meta--share-active')) {
    // if the share button is clicked and it's not a mobile view after the resize, show the author div
    if (clientWidth >= 530 && authorProfileEl.classList.contains('hidden')) {
      authorProfileEl.classList.remove('hidden');
    }

    // if the share button is clicked and it's a mobile view after the resize, hide the author div
    if (clientWidth < 530 && !authorProfileEl.classList.contains('hidden')) {
      authorProfileEl.classList.add('hidden');
    }
  }
});
