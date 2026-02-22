const adSelectors = [
  '.ytp-ad-module',
  '.ytp-ad-overlay-container',
  '#masthead-ad',
  '.ytd-banner-promo-renderer',
  'ytd-ad-slot-renderer',
  'ytd-in-feed-ad-layout-renderer',
  '.ytd-promoted-sparkles-web-renderer'
];

function removeAdElements() {
  adSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => el.remove());
  });
}

function skipVideoAd() {
  const player = document.querySelector('#movie_player');
  const video = document.querySelector('video');
  if (!player || !video) return;

  if (player.classList.contains('ad-showing')) {
    const skipBtn = document.querySelector(
      '.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern'
    );

    if (skipBtn) {
      const opacity = parseFloat(window.getComputedStyle(skipBtn).opacity);
      if (opacity >= 1) {
        skipBtn.click();
        console.log('[AdBlocker] Реклама пропущена через кнопку');
      }
    } else {
      if (video.duration && !isNaN(video.duration)) {
        video.currentTime = video.duration;
        console.log('[AdBlocker] Реклама пропущена через перемотку');
      }
    }
  }
}

let skipInterval = null;

function onAdDetected(hasAd) {
  if (hasAd) {
    console.log('[AdBlocker] Реклама виявлена');
    removeAdElements();
    skipVideoAd();

    if (!skipInterval) {
      skipInterval = setInterval(() => {
        const player = document.querySelector('#movie_player');
        if (!player || !player.classList.contains('ad-showing')) {
          clearInterval(skipInterval);
          skipInterval = null;
          return;
        }
        skipVideoAd();
      }, 300);
    }
  } else {
    if (skipInterval) {
      clearInterval(skipInterval);
      skipInterval = null;
    }
  }
}

const observer = new MutationObserver(() => {
  removeAdElements();

  const player = document.querySelector('#movie_player');
  if (player) {
    onAdDetected(player.classList.contains('ad-showing'));
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ['class']
});

removeAdElements();
console.log('[AdBlocker] Завантажено');