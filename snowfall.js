(function () {
  'use strict';

  var layer = document.getElementById('snowfallLayer');
  if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var count;
  var width = window.innerWidth;
  if (width < 600) count = 55;
  else if (width < 1024) count = 85;
  else count = 120;

  var fragment = document.createDocumentFragment();
  for (var i = 0; i < count; i++) {
    var flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.style.left = (Math.random() * 100) + '%';
    flake.style.setProperty('--snow-size', (1.5 + Math.random() * 3) + 'px');
    flake.style.setProperty('--snow-duration', (8 + Math.random() * 10) + 's');
    flake.style.setProperty('--snow-delay', (-Math.random() * 18) + 's');
    flake.style.setProperty('--snow-opacity', (0.25 + Math.random() * 0.45).toFixed(2));
    flake.style.setProperty('--snow-drift', ((Math.random() - 0.5) * 70) + 'px');
    fragment.appendChild(flake);
  }
  layer.appendChild(fragment);
}());
