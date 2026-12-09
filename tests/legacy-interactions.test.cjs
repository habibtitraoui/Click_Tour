const { test } = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const interactions = fs.readFileSync(path.join(root, 'public/assets/js/script.js'), 'utf8');
const routes = ['home', 'flight', 'trip', 'visa', 'agency'];

test('legacy route markup initializes without missing-element errors', () => {
  for (const route of routes) {
    const html = JSON.parse(fs.readFileSync(path.join(root, `app/${route}.json`), 'utf8'));
    const dom = new JSDOM(`<body><main>${html}</main></body>`, { runScripts: 'outside-only' });
    const { window } = dom;
    window.eval(interactions);
    assert.doesNotThrow(() => window.initializeClickTour(), `${route} initialization`);
    const nav = window.document.querySelector('[data-navbar]');
    const trigger = window.document.querySelector('[data-nav-open-btn]');
    if (nav && trigger) {
      trigger.click();
      assert.equal(nav.classList.contains('active'), true, `${route} menu opens`);
    }
    dom.window.close();
  }
});

test('booking form handlers are optional and submit values are written as text', () => {
  const dom = new JSDOM(`<body>
    <form id="reservationForm"><input id="fullName"><input id="placeNumber"><input id="email"></form>
    <div id="bookingFormPopup"></div><div class="popup"><button class="close-btn"></button></div>
    <span id="userName"></span><span id="numberOfPeople"></span><span id="userEmail"></span>
  </body>`, { runScripts: 'outside-only' });
  const { window } = dom;
  window.eval(interactions);
  assert.doesNotThrow(() => window.initializeClickTour());
  window.document.querySelector('#fullName').value = '<img src=x>';
  window.document.querySelector('#placeNumber').value = '2';
  window.document.querySelector('#email').value = 'person@example.com';
  window.document.querySelector('#reservationForm').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  assert.equal(window.document.querySelector('#userName').textContent, '<img src=x>');
  assert.equal(window.document.querySelector('#userName img'), null);
  dom.window.close();
});
