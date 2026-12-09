'use strict';

// The legacy pages are mounted client-side by Next.js. Expose an explicit,
// repeatable initializer instead of assuming DOMContentLoaded has not fired.
(function () {
  let activeCleanup = null;

  window.initializeClickTour = function initializeClickTour() {
    if (activeCleanup) activeCleanup();
    const controller = new AbortController();
    const { signal } = controller;
    const on = (element, event, handler) => element?.addEventListener(event, handler, { signal });
    const overlay = document.querySelector('[data-overlay]');
    const navbar = document.querySelector('[data-navbar]');
    const toggleNav = () => {
      navbar?.classList.toggle('active');
      overlay?.classList.toggle('active');
    };

    document.querySelectorAll('[data-nav-open-btn], [data-nav-close-btn], [data-nav-link]').forEach((el) => on(el, 'click', toggleNav));

    const header = document.querySelector('[data-header]');
    const goTop = document.querySelector('[data-go-top]');
    const updateScroll = () => {
      const active = window.scrollY >= 200;
      header?.classList.toggle('active', active);
      goTop?.classList.toggle('active', active);
    };
    on(window, 'scroll', updateScroll);
    updateScroll();

    const home = document.querySelector('.home');
    on(document.querySelector('#form-open'), 'click', () => home?.classList.add('show'));
    on(document.querySelector('.form_close'), 'click', () => home?.classList.remove('show'));
    const formContainer = document.querySelector('.form_container');
    on(document.querySelector('#signup'), 'click', (event) => { event.preventDefault(); formContainer?.classList.add('active'); });
    on(document.querySelector('#login'), 'click', (event) => { event.preventDefault(); formContainer?.classList.remove('active'); });
    document.querySelectorAll('.pw_hide').forEach((icon) => on(icon, 'click', () => {
      const input = icon.parentElement?.querySelector('input');
      if (!input) return;
      input.type = input.type === 'password' ? 'text' : 'password';
    }));

    const bookingForm = document.querySelector('#bookingFormPopup');
    const popup = document.querySelector('.popup');
    window.openBookingFormPopup = () => { if (bookingForm) bookingForm.style.display = 'block'; };
    window.closeBookingFormPopup = () => { if (bookingForm) bookingForm.style.display = 'none'; };
    window.closePopup = () => popup?.classList.remove('active');
    on(window, 'click', (event) => { if (event.target === bookingForm) window.closeBookingFormPopup(); });
    on(document.querySelector('#reservationForm'), 'submit', (event) => {
      event.preventDefault();
      const value = (selector) => document.querySelector(selector)?.value?.trim();
      const name = value('#fullName');
      const people = value('#placeNumber');
      const email = value('#email');
      const userName = document.querySelector('#userName');
      const numberOfPeople = document.querySelector('#numberOfPeople');
      const userEmail = document.querySelector('#userEmail');
      if (!name || !people || !email || !userName || !numberOfPeople || !userEmail || !bookingForm || !popup) return;
      userName.textContent = name;
      numberOfPeople.textContent = people;
      userEmail.textContent = email;
      bookingForm.style.display = 'none';
      popup.classList.add('active');
    });
    on(document.querySelector('.popup .close-btn'), 'click', () => popup?.classList.remove('active'));

    document.querySelectorAll('.nav-tabs li a').forEach((tab) => on(tab, 'click', (event) => {
      event.preventDefault();
      document.querySelectorAll('.nav-tabs li, .tab-pane').forEach((el) => el.classList.remove('active'));
      tab.parentElement?.classList.add('active');
      const target = tab.getAttribute('href');
      if (target?.startsWith('#')) document.querySelector(target)?.classList.add('active');
    }));

    const SwiperConstructor = window.Swiper;
    if (SwiperConstructor && document.querySelector('.swiper-container')) {
      new SwiperConstructor('.swiper-container', {
        loop: true,
        pagination: { el: '.swiper-pagination', clickable: true },
        autoplay: { delay: 3000, disableOnInteraction: false },
      });
    }
    activeCleanup = () => controller.abort();
    return activeCleanup;
  };
})();
