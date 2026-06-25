(function () {
  'use strict';

  /* Mobile nav */
  const burger  = document.querySelector('.meridax-nav__burger');
  const panel   = document.getElementById('navMobilePanel');
  const overlay = document.querySelector('.meridax-nav__mobile-overlay');
  const closeBtn = document.querySelector('.meridax-nav__mobile-close');

  function openMobile() {
    panel.classList.add('is-open');
    overlay.classList.add('is-visible');
    burger.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMobile() {
    panel.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (burger) burger.addEventListener('click', openMobile);
  if (closeBtn) closeBtn.addEventListener('click', closeMobile);
  if (overlay) overlay.addEventListener('click', closeMobile);

  /* Mobile sub-menu toggle */
  document.querySelectorAll('.meridax-nav__mobile-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sub = btn.nextElementSibling;
      const isOpen = sub.classList.contains('is-open');
      sub.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* Close mobile nav on link click */
  document.querySelectorAll('.meridax-nav__mobile-link:not(.meridax-nav__mobile-toggle), .meridax-nav__mobile-sublink').forEach((link) => {
    link.addEventListener('click', closeMobile);
  });

  /* Keyboard: close mobile nav on Escape */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel && panel.classList.contains('is-open')) closeMobile();
  });

  /* Countdown timer (coming-soon.html) */
  const countdown = document.getElementById('csCountdown');
  if (countdown) {
    const launch = new Date('2026-09-01T00:00:00').getTime();

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function tick() {
      const now  = Date.now();
      const diff = launch - now;

      if (diff <= 0) {
        document.getElementById('csDays').textContent    = '00';
        document.getElementById('csHours').textContent   = '00';
        document.getElementById('csMinutes').textContent = '00';
        document.getElementById('csSeconds').textContent = '00';
        return;
      }

      const days    = Math.floor(diff / 86400000);
      const hours   = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000)  / 60000);
      const seconds = Math.floor((diff % 60000)    / 1000);

      document.getElementById('csDays').textContent    = pad(days);
      document.getElementById('csHours').textContent   = pad(hours);
      document.getElementById('csMinutes').textContent = pad(minutes);
      document.getElementById('csSeconds').textContent = pad(seconds);
    }

    tick();
    setInterval(tick, 1000);
  }

  /* Notify form (coming-soon.html) */
  const csForm = document.getElementById('csNotifyForm');
  if (csForm) {
    csForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = csForm.querySelector('#csEmail');
      const note  = document.getElementById('csFormNote');
      if (!input.value || !input.checkValidity()) {
        note.textContent = 'Please enter a valid email address.';
        return;
      }
      note.textContent = 'You are on the list. We will be in touch.';
      input.value = '';
    });
  }

  /* Contact form (contact.html) */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name    = contactForm.querySelector('#cfName');
      const email   = contactForm.querySelector('#cfEmail');
      const message = contactForm.querySelector('#cfMessage');
      const consent = contactForm.querySelector('#cfConsent');
      const confirm = document.getElementById('cfConfirm');

      if (!name.value.trim() || !email.checkValidity() || !message.value.trim() || !consent.checked) {
        return;
      }

      confirm.hidden = false;
      contactForm.querySelectorAll('input, textarea, select, button[type="submit"]').forEach(function (el) {
        el.disabled = true;
      });
    });
  }

})();
