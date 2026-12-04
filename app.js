// The Dementia Barber Co. — mobile menu and enquiry form.
// Everything works without this file: anchors scroll natively and the form
// falls back to a plain post to Web3Forms.

(function () {
  // --- Mobile menu ---
  const burger = document.querySelector('.nav-burger');
  const menu = document.getElementById('mobile-menu');

  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
  }

  burger.addEventListener('click', function () {
    setMenu(menu.hidden);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) {
      setMenu(false);
      burger.focus();
    }
  });

  // --- Enquiry form ---
  // Sends the enquiry to Chris's inbox through Web3Forms, then swaps the
  // form for a thank-you note. Without JavaScript the form still posts to
  // Web3Forms and shows their own confirmation page.
  const form = document.querySelector('.enquiry');
  const done = document.querySelector('.form-done');
  const error = document.querySelector('.form-error');
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    error.hidden = true;
    button.disabled = true;
    const label = button.textContent;
    button.textContent = 'Sending...';

    fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (!data.success) throw new Error(data.message || 'Send failed');
        form.hidden = true;
        done.hidden = false;
        done.focus();
      })
      .catch(function () {
        error.hidden = false;
      })
      .finally(function () {
        button.disabled = false;
        button.textContent = label;
      });
  });
  done.tabIndex = -1;
})();
