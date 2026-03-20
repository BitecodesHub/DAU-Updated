// AOS Init — smooth professional animations
AOS.init({
  duration: 900,
  once: true,
  offset: 80,
  easing: 'ease-out-cubic'
});

// === Navbar scroll with smooth transition ===
var navbar = document.getElementById('navbar');
var lastScroll = 0;
window.addEventListener('scroll', function() {
  var scrollY = window.scrollY;
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = scrollY;
});

// === Hero parallax-like effect ===
var heroBg = document.querySelector('.hero-bg img');
if (heroBg) {
  window.addEventListener('scroll', function() {
    var scrollY = window.scrollY;
    if (scrollY < 800) {
      heroBg.style.transform = 'scale(1.05) translateY(' + (scrollY * 0.15) + 'px)';
    }
  });
}

// === Animate numbers on scroll ===
function animateNumbers() {
  var nums = document.querySelectorAll('.hero-stat-num');
  nums.forEach(function(el) {
    if (el.dataset.animated) return;
    var text = el.textContent.trim();
    var match = text.match(/^(\d+)/);
    if (!match) return;
    el.dataset.animated = 'true';
    var target = parseInt(match[1]);
    var suffix = text.replace(match[1], '');
    var duration = 1500;
    var start = performance.now();
    function step(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// Trigger number animation when hero is visible
var heroObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      setTimeout(animateNumbers, 400);
      heroObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
var heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

// Why DAU stats counter animation
var whyStatsObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      document.querySelectorAll('.why-proof-num[data-target]').forEach(function(el) {
        var target = parseInt(el.getAttribute('data-target'));
        var duration = 1800;
        var startTime = null;
        function step(ts) {
          if (!startTime) startTime = ts;
          var progress = Math.min((ts - startTime) / duration, 1);
          var ease = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(ease * target);
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = target;
        }
        requestAnimationFrame(step);
      });
      whyStatsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
var whyProof = document.querySelector('.why-proof');
if (whyProof) whyStatsObserver.observe(whyProof);

// Why DAU accordion
function toggleWhyItem(el) {
  var wasActive = el.classList.contains('active');
  document.querySelectorAll('.why-item').forEach(function(item) {
    item.classList.remove('active');
  });
  if (!wasActive) el.classList.add('active');
}

// Programs tab switching
function switchProgTab(btn, id) {
  document.querySelectorAll('.prog-tab').forEach(function(t) { t.classList.remove('active'); });
  document.querySelectorAll('.prog-panel').forEach(function(p) { p.classList.remove('active'); });
  btn.classList.add('active');
  document.getElementById('prog-' + id).classList.add('active');
}

// === Mobile menu ===
function toggleMobile() {
  var menu = document.getElementById('mobile-menu');
  var icon = document.getElementById('menu-icon');
  menu.classList.toggle('show');
  icon.className = menu.classList.contains('show') ? 'fas fa-times' : 'fas fa-bars';
}
function closeMobile() {
  document.getElementById('mobile-menu').classList.remove('show');
  document.getElementById('menu-icon').className = 'fas fa-bars';
  // Also close programs submenu
  var sub = document.getElementById('mobile-programs-sub');
  var parent = document.querySelector('.mobile-parent-link');
  if (sub) sub.classList.remove('open');
  if (parent) parent.classList.remove('open');
}

function toggleMobilePrograms(e) {
  e.preventDefault();
  var sub = document.getElementById('mobile-programs-sub');
  var parent = e.currentTarget;
  sub.classList.toggle('open');
  parent.classList.toggle('open');
}

// === Form flip ===
var flipper = document.getElementById('formFlipper');

function showLogin() {
  flipper.classList.add('flipped');
}
function showRegister() {
  flipper.classList.remove('flipped');
}

// === Register form submit (auto-flip to login) ===
function handleFormSubmit(e) {
  e.preventDefault();
  alert('Registration successful! Please login to continue.');
  e.target.reset();
  showLogin();
}

// === Login form submit ===
function handleLoginSubmit(e) {
  e.preventDefault();
  alert('Login successful! Welcome back.');
  e.target.reset();
}

// === Lightweight smooth infinite scroll setup ===
(function() {
  // Avoid AOS transform conflicts on scrolling tracks.
  document.querySelectorAll('.life-scroll-container').forEach(function(el) {
    el.removeAttribute('data-aos');
    el.removeAttribute('data-aos-delay');
  });

  function initTrack(track) {
    var reverse = track.classList.contains('life-scroll-track-reverse');
    var animation = null;
    var resizeTimer = 0;

    function speedPxPerSec() {
      return window.matchMedia('(max-width: 767px)').matches ? 30 : 38;
    }

    function restartAnimation() {
      var halfWidth = track.scrollWidth / 2;
      if (!halfWidth) return;

      var fromX = reverse ? -halfWidth : 0;
      var toX = reverse ? 0 : -halfWidth;
      var durationMs = Math.max((halfWidth / speedPxPerSec()) * 1000, 18000);

      if (animation) animation.cancel();

      if (typeof track.animate === 'function') {
        animation = track.animate(
          [
            { transform: 'translate3d(' + fromX + 'px,0,0)' },
            { transform: 'translate3d(' + toX + 'px,0,0)' }
          ],
          {
            duration: durationMs,
            easing: 'linear',
            iterations: Infinity,
            fill: 'both'
          }
        );
      } else {
        // Fallback for older browsers.
        track.style.animation = (reverse ? 'scrollRight' : 'scrollLeft') + ' ' + Math.round(durationMs) + 'ms linear infinite';
      }
    }

    function scheduleRestart() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(restartAnimation, 120);
    }

    track.querySelectorAll('img').forEach(function(img) {
      if (!img.complete) {
        img.addEventListener('load', scheduleRestart, { once: true });
        img.addEventListener('error', scheduleRestart, { once: true });
      }
    });

    window.addEventListener('resize', scheduleRestart, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(scheduleRestart);
      ro.observe(track);
    }

    restartAnimation();
  }

  document.querySelectorAll('.life-scroll-track').forEach(initTrack);
})();