/**
 * stars.js
 * Handles interactive 1–5 star rating logic.
 * Cloud Dhobi – Feedback App
 */

var rating  = 0;
var starEls = document.querySelectorAll('.star');

var RATING_LABELS = {
  0: 'Tap a star to rate',
  1: 'Terrible 😞',
  2: 'Not Good 😐',
  3: 'Okay 🙂',
  4: 'Good! 😊',
  5: 'Excellent! 🌟'
};

var RATING_COLORS = {
  1: '#e53935',
  2: '#ff7043',
  3: '#ffa726',
  4: '#66bb6a',
  5: '#43a047'
};

/**
 * Light up stars up to index n (1-based).
 */
function lightStars(n) {
  starEls.forEach(function (s) {
    s.classList.toggle('lit', +s.dataset.n <= n);
  });
}

/**
 * Update the rating label text + color.
 */
function updateLabel(n) {
  var el = document.getElementById('ratingText');
  el.textContent = RATING_LABELS[n] || '';
  el.style.color = n ? RATING_COLORS[n] : '#6a90a8';
}

/* Hover */
starEls.forEach(function (s) {
  s.addEventListener('mouseenter', function () {
    lightStars(+s.dataset.n);
  });

  s.addEventListener('mouseleave', function () {
    lightStars(rating); // revert to selected
  });

  /* Click / tap */
  s.addEventListener('click', function () {
    rating = +s.dataset.n;
    lightStars(rating);
    updateLabel(rating);
    document.getElementById('starErr').style.display = 'none';
  });
});
