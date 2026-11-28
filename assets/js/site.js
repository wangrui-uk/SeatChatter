// SeatChatter site: the hero's looping short, and the lightbox that plays a game's short.
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var BASE = 'assets/video/shorts/';

  // Hero: a muted loop. It only plays when motion is welcome; a button pauses or plays it.
  var film = document.querySelector('.hero-film video');
  var toggle = document.querySelector('.film-toggle');
  if (film && toggle) {
    var labels = { pause: toggle.getAttribute('data-pause'), play: toggle.getAttribute('data-play') };
    function sync() {
      var paused = film.paused;
      toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
      toggle.setAttribute('aria-label', paused ? labels.play : labels.pause);
    }
    film.muted = true;
    film.addEventListener('play', sync);
    film.addEventListener('pause', sync);
    toggle.addEventListener('click', function () {
      if (film.paused) { film.play().catch(function () {}); } else { film.pause(); }
    });
    if (!still.matches) { film.play().catch(sync); }
    sync();
  }

  // Lightbox: a modal <dialog> (focus stays inside; Esc closes). The video's sources are set only
  // when it opens, and removed when it closes, so nothing loads until someone asks for it.
  var box = document.getElementById('lightbox');
  if (!box || typeof box.showModal !== 'function') return;
  var video = box.querySelector('video');
  var title = box.querySelector('.lb-title');
  var close = box.querySelector('.lb-close');
  var opener = null;

  function open(name, label, from) {
    opener = from;
    title.textContent = label;
    video.setAttribute('aria-label', label);
    video.poster = BASE + name + '.jpg';
    video.innerHTML = '<source src="' + BASE + name + '.webm" type="video/webm">' +
                      '<source src="' + BASE + name + '.mp4" type="video/mp4">';
    video.load();
    box.showModal();
    close.focus();
    if (!still.matches) { video.play().catch(function () {}); }
  }
  function shut() {
    video.pause();
    video.innerHTML = '';
    video.removeAttribute('poster');
    video.load();
    if (opener) { opener.focus(); opener = null; }
  }

  document.querySelectorAll('[data-short]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.ncard');
      if (card) {
        card.classList.remove('wiggle'); void card.offsetWidth; card.classList.add('wiggle');
      }
      open(btn.getAttribute('data-short'), btn.getAttribute('data-title') || '', btn);
    });
  });
  close.addEventListener('click', function () { box.close(); });
  box.addEventListener('close', shut);
  // A click on the dimmed backdrop (outside the content) closes it too.
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  // Keep Tab inside the dialog (the close button and the video controls).
  box.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var items = [close, video];
    var i = items.indexOf(document.activeElement);
    e.preventDefault();
    items[(i + (e.shiftKey ? items.length - 1 : 1)) % items.length].focus();
  });
})();
