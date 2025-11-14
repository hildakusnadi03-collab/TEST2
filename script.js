/*
  Central site JS for Helda Portfolio
  Features:
  - Mobile hamburger / dropdown toggle
  - Close dropdown when a link is clicked or clicking outside
  - Scroll-spy to highlight active section in nav
  - Typewriter effect in hero
  - Simple contact form handler (no network) with inline message
*/

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger-btn");
  const dropdown = document.getElementById("dropdown-menu");
const links = document.querySelectorAll(".dropdown .link a");

  // --- Hamburger / dropdown toggle ---
  function openDropdown() {
    dropdown.classList.add('active');
    hamburger.classList.remove('fa-bars');
    hamburger.classList.add('fa-xmark');
  }
  function closeDropdown() {
    dropdown.classList.remove('active');
    hamburger.classList.remove('fa-xmark');
    hamburger.classList.add('fa-bars');
  }

  if (hamburger) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
      hamburger.classList.toggle('fa-xmark');
      hamburger.classList.toggle('fa-bars');
    });
  }

  // Close dropdown when clicking a dropdown link
  dropdownLinks.forEach(link => {
    link.addEventListener('click', () => closeDropdown());
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && !hamburger.contains(e.target)) {
      closeDropdown();
    }
  });

  // --- Scroll spy (highlight active nav links) ---
  function setActiveLink(id) {
    const selector = `.nav-container .links .link a[href="#${id}"]`;
    const selectorDrop = `#dropdown-menu .link a[href="#${id}"]`;

    desktopLinks.forEach(a => a.classList.toggle('active', a.matches(selector)));
    dropdownLinks.forEach(a => a.classList.toggle('active', a.matches(selectorDrop)));
  }

  function onScrollSpy() {
    let current = '';
    const buffer = 100; // offset to trigger earlier
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top <= buffer) current = section.id;
    });
    if (current) setActiveLink(current);
  }

  window.addEventListener('scroll', onScrollSpy, { passive: true });
  onScrollSpy(); // init

  // Also close mobile dropdown when a desktop nav link is clicked (safety)
  desktopLinks.forEach(a => a.addEventListener('click', () => closeDropdown()));

  // --- Typewriter effect ---
  (function typewriter() {
    const el = document.querySelector('.typewriter span');
    if (!el) return;
    const texts = ["I'm a Developer", "Saya suka belajar", "Saya membuat website"];
    let idx = 0, char = 0, deleting = false;

    function tick() {
      const full = texts[idx];
      if (!deleting) {
        el.textContent = full.substring(0, char + 1);
        char++;
        if (char === full.length) {
          deleting = true;
          setTimeout(tick, 900);
          return;
        }
      } else {
        el.textContent = full.substring(0, char - 1);
        char--;
        if (char === 0) {
          deleting = false;
          idx = (idx + 1) % texts.length;
        }
      }
      setTimeout(tick, deleting ? 60 : 120);
    }
    tick();
  })();

  // --- Contact form handler (client-side only) ---
  const form = document.querySelector('.contact-form form');
  if (form) {
    // create a small inline message node
    let msgNode = document.querySelector('.contact-form .form-message');
    if (!msgNode) {
      msgNode = document.createElement('div');
      msgNode.className = 'form-message';
      msgNode.style.marginTop = '10px';
      form.appendChild(msgNode);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector("input[type='text']").value.trim();
      const email = form.querySelector("input[type='email']").value.trim();
      const message = form.querySelector('textarea').value.trim();

      if (!name || !email || !message) {
        msgNode.textContent = 'Harap isi semua field sebelum mengirim.';
        msgNode.style.color = '#b33';
        return;
      }

      // For now we simply show a success message and reset the form.
      msgNode.textContent = 'Pesan berhasil dikirim. Terima kasih, ' + name + '!';
      msgNode.style.color = '#2a9d8f';
      form.reset();
      // Optionally close the dropdown if open (mobile)
      closeDropdown();
    });
  }

});

