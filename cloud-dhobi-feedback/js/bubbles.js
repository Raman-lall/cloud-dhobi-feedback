/**
 * bubbles.js
 * Generates floating bubble elements in the background.
 * Cloud Dhobi – Feedback App
 */

(function () {
  var BUBBLE_COUNT = 22;

  for (var i = 0; i < BUBBLE_COUNT; i++) {
    var b = document.createElement('div');
    b.className = 'bubble';

    var size     = 16 + Math.random() * 48;
    var leftPos  = Math.random() * 100;
    var duration = 7 + Math.random() * 10;
    var delay    = Math.random() * 10;

    b.style.cssText = [
      'width:'            + size     + 'px',
      'height:'           + size     + 'px',
      'left:'             + leftPos  + '%',
      'animation-duration:' + duration + 's',
      'animation-delay:'  + delay    + 's'
    ].join(';');

    document.body.appendChild(b);
  }
})();
