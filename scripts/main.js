'use strict';

const shareBtn = document.getElementById('share-btn');
shareBtn.addEventListener('click', () => {
  const cardBottomEl = document.querySelector('.card-bottom');
  const shareEl = document.querySelector('.share');
  const authorEl = document.querySelector('.author');

  cardBottomEl.classList.toggle('share-clicked');
  shareEl.classList.toggle('hidden');

  // check the view (mobile/tablet/desktop)
  if (document.body.clientWidth < 530) {
    // show/hide the author div whether or not the share button is already clicked
    if (cardBottomEl.classList.contains('share-clicked')) {
      authorEl.classList.add('hidden');
    } else {
      authorEl.classList.remove('hidden');
    }
  } else {
    authorEl.classList.remove('hidden');
  }
});

window.addEventListener('resize', () => {
  const body = document.body;
  const authorEl = document.querySelector('.author');

  // check whether the share button is already clicked
  if (
    document.querySelector('.card-bottom').classList.contains('share-clicked')
  ) {
    // if the share button is clicked and it's not a mobile view after the resize, show the author div
    if (body.clientWidth >= 530 && authorEl.classList.contains('hidden')) {
      authorEl.classList.remove('hidden');
    }

    // if the share button is clicked and it's a mobile view after the resize, hide the author div
    if (body.clientWidth < 530 && !authorEl.classList.contains('hidden')) {
      authorEl.classList.add('hidden');
    }
  }
});
