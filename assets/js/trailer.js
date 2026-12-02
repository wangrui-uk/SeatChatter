// The v1.2 trailer on YouTube.
//
// >>> SET THE VIDEO ID HERE once the trailer is uploaded (the part after "watch?v=" or "youtu.be/"),
// >>> e.g. var YOUTUBE_ID = 'AbCdEfGhIjk';  It's used by both index.html and zh.html.
// While it's empty the whole "Watch the trailer" section stays hidden.
var YOUTUBE_ID = '2qcrP81jxJE';

// Trailer facade: nothing loads from YouTube until the visitor taps play; then the poster becomes
// the youtube-nocookie player.
(function () {
  var id = (YOUTUBE_ID || '').trim();
  if (!/^[A-Za-z0-9_-]{6,20}$/.test(id)) return;
  document.querySelectorAll('[data-trailer-section]').forEach(function (section) {
    section.hidden = false;
    section.querySelectorAll('a[data-youtube-link]').forEach(function (a) { a.href = 'https://youtu.be/' + id; });
    var box = section.querySelector('.trailer');
    var btn = box && box.querySelector('.trailer-play');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
      frame.title = box.getAttribute('data-title') || 'YouTube video';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.setAttribute('allowfullscreen', '');
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      box.replaceChild(frame, btn);
      frame.focus();
    }, { once: true });
  });
})();
