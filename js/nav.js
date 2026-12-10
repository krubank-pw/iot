document.addEventListener('DOMContentLoaded', function () {
  const navPlaceholder = document.getElementById('nav-placeholder');
  const page = typeof CURRENT_PAGE !== 'undefined' ? CURRENT_PAGE : '';

  const pcbIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;"><rect x="2" y="3" width="20" height="18" rx="3" fill="#f97316" stroke="#fff" stroke-width="1.5"/><circle cx="6" cy="7" r="1.5" fill="#fff"/><circle cx="18" cy="17" r="1.5" fill="#fff"/><circle cx="18" cy="7" r="1.5" fill="#fff"/><path d="M7.5 7H11L13 9H16.5M6 8.5V15L8.5 17H16.5" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><rect x="9" y="10" width="6" height="5" rx="1" fill="#0f172a"/></svg>';

  if (navPlaceholder) {
    navPlaceholder.innerHTML =
      '<a href="#main-content" class="skip-link"><span class="th-only">ข้ามไปยังเนื้อหาหลัก</span><span class="en-only">Skip to main content</span></a>' +
      '<nav>' +
        '<div class="nav-inner">' +
          '<a href="index.html" class="nav-brand">' + pcbIcon + '<span>IoT &amp; Smart Systems</span></a>' +
          '<button class="nav-hamburger" id="navHamburger" aria-label="Menu">☰</button>' +
          '<div class="nav-menu" id="navMenu">' +
            '<a href="index.html" class="nav-link ' + (page === 'home' ? 'active' : '') + '"><span class="th-only">หน้าแรก</span><span class="en-only">Home</span></a>' +
            '<div class="nav-dropdown">' +
              '<button class="nav-dropdown-toggle" type="button"><span class="th-only">บทเรียน</span><span class="en-only">Lessons</span> <span class="nav-chevron">▼</span></button>' +
              '<div class="nav-dropdown-menu">' +
                '<a href="esp32-intro.html">🧠 <span class="th-only">บอร์ด ESP32 &amp; Arduino</span><span class="en-only">ESP32 &amp; Arduino</span></a>' +
                '<a href="c-programming.html">💻 <span class="th-only">พื้นฐานภาษา C</span><span class="en-only">C Programming</span></a>' +
                '<a href="digital-analog.html">📶 <span class="th-only">Digital / Analog / PWM</span><span class="en-only">Digital / Analog / PWM</span></a>' +
                '<a href="env-sensors.html">🌡️ <span class="th-only">เซนเซอร์สภาพแวดล้อม</span><span class="en-only">Sensors</span></a>' +
                '<a href="relay-control.html">🧲 <span class="th-only">การขับรีเลย์และโหลด</span><span class="en-only">Relay Control</span></a>' +
                '<a href="display-oled.html">📟 <span class="th-only">จอแสดงผล OLED / LCD</span><span class="en-only">OLED / LCD Display</span></a>' +
              '</div>' +
            '</div>' +
            '<div class="nav-dropdown">' +
              '<button class="nav-dropdown-toggle" type="button"><span class="th-only">งานปฏิบัติ</span><span class="en-only">Labs</span> <span class="nav-chevron">▼</span></button>' +
              '<div class="nav-dropdown-menu">' +
                '<a href="smart-home.html">🏠 <span class="th-only">ระบบ Smart Home</span><span class="en-only">Smart Home</span></a>' +
                '<a href="smart-farm.html">🌱 <span class="th-only">ระบบ Smart Farm</span><span class="en-only">Smart Farm</span></a>' +
                '<a href="cloud-bot.html">☁️ <span class="th-only">Cloud &amp; Bot แจ้งเตือน</span><span class="en-only">Cloud &amp; Alert Bot</span></a>' +
              '</div>' +
            '</div>' +
            '<a href="downloads.html" class="nav-link ' + (page === 'downloads' ? 'active' : '') + '"><span class="th-only">ใบงาน PDF</span><span class="en-only">PDF Labs</span></a>' +
            '<span class="nav-sep"></span>' +
            '<div class="lang-toggle">' +
              '<button class="lang-btn" data-lang="th" type="button">TH</button>' +
              '<button class="lang-btn" data-lang="en" type="button">EN</button>' +
            '</div>' +
            '<button class="dark-toggle" id="darkToggle" type="button">🌙 Dark</button>' +
          '</div>' +
        '</div>' +
      '</nav>';
  }

  // Dropdown & Mobile Menu
  const hamburger = document.getElementById('navHamburger');
  const navMenu = document.getElementById('navMenu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      navMenu.classList.toggle('open');
    });
  }

  document.querySelectorAll('.nav-dropdown-toggle').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const parent = btn.parentElement;
      const wasOpen = parent.classList.contains('open');
      document.querySelectorAll('.nav-dropdown').forEach(function (d) { d.classList.remove('open'); });
      if (!wasOpen) parent.classList.add('open');
    });
  });

  document.addEventListener('click', function () {
    document.querySelectorAll('.nav-dropdown').forEach(function (d) { d.classList.remove('open'); });
  });

  // Language Switcher
  function setLanguage(lang) {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
    const titleAttr = lang === 'en' ? 'data-title-en' : 'data-title-th';
    const newTitle = document.documentElement.getAttribute(titleAttr);
    if (newTitle) document.title = newTitle;
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });
  setLanguage(localStorage.getItem('lang') === 'en' ? 'en' : 'th');

  // Dark Mode
  const darkToggle = document.getElementById('darkToggle');
  function applyTheme(isDark) {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (darkToggle) darkToggle.textContent = '☀️ Light';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (darkToggle) darkToggle.textContent = '🌙 Dark';
    }
  }
  applyTheme(localStorage.getItem('theme') === 'dark');

  if (darkToggle) {
    darkToggle.addEventListener('click', function () {
      const nextDark = document.documentElement.getAttribute('data-theme') !== 'dark';
      localStorage.setItem('theme', nextDark ? 'dark' : 'light');
      applyTheme(nextDark);
    });
  }

  // Footer Credit
  const pageFooter = document.querySelector('footer');
  if (pageFooter && !pageFooter.querySelector('.footer-credit')) {
    const credit = document.createElement('div');
    credit.className = 'footer-credit';
    credit.innerHTML =
      '<span class="th-only">พัฒนาเนื้อหาและเว็บไซต์โดย <strong>วิภาส วงศ์โสภา (ครูแบงค์)</strong></span>' +
      '<span class="en-only">Content &amp; website developed by <strong>Wiphat Wongsopa (Kru Bank)</strong></span> · ' +
      '<a href="https://github.com/krubank-pw" target="_blank" rel="noopener">GitHub</a>';
    pageFooter.appendChild(credit);
  }

  // Back to Top Button
  const btt = document.createElement('button');
  btt.id = 'back-to-top';
  btt.innerHTML = '↑';
  btt.setAttribute('aria-label', 'Back to top');
  btt.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  document.body.appendChild(btt);

  window.addEventListener('scroll', function () {
    btt.classList.toggle('visible', window.scrollY > 300);
  });
});
