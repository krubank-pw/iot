document.addEventListener('DOMContentLoaded', function () {
  const navPlaceholder = document.getElementById('nav-placeholder');
  const page = typeof CURRENT_PAGE !== 'undefined' ? CURRENT_PAGE : '';

  const pcbIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;"><rect x="2" y="3" width="20" height="18" rx="3" fill="#f97316" stroke="#fff" stroke-width="1.5"/><circle cx="6" cy="7" r="1.5" fill="#fff"/><circle cx="18" cy="17" r="1.5" fill="#fff"/><circle cx="18" cy="7" r="1.5" fill="#fff"/><path d="M7.5 7H11L13 9H16.5M6 8.5V15L8.5 17H16.5" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><rect x="9" y="10" width="6" height="5" rx="1" fill="#0f172a"/></svg>';

  if (navPlaceholder) {
    navPlaceholder.innerHTML =
      '<a href="#main-content" class="skip-link"><span class="th-only">ข้ามไปยังเนื้อหาหลัก</span><span class="en-only">Skip to main content</span></a>' +
      '<nav>' +
        '<div class="nav-inner">' +
          '<a href="index.html" class="nav-brand">' + pcbIcon + '<span>IoT & Smart Systems</span></a>' +
          '<button class="nav-hamburger" id="navHamburger" aria-label="Menu">☰</button>' +
          '<div class="nav-menu" id="navMenu">' +
            '<a href="index.html" class="nav-link ' + (page === 'home' ? 'active' : '') + '"><span class="th-only">หน้าแรก</span><span class="en-only">Home</span></a>' +
            '<a href="lab-3d.html" class="nav-link ' + (page === 'lab-3d' ? 'active' : '') + '">🧪 <span class="th-only">ห้องทดลอง 3D</span><span class="en-only">3D Lab</span></a>' +
            '<div class="nav-dropdown">' +
              '<button class="nav-dropdown-toggle" type="button"><span class="th-only">บทเรียน 01–12</span><span class="en-only">Lessons 01–12</span> <span class="nav-chevron">▼</span></button>' +
              '<div class="nav-dropdown-menu" style="max-height:72vh; overflow-y:auto;">' +
                '<a href="ch01-iot-intro.html">🌐 <span class="th-only">01. รู้จักกับ IoT</span><span class="en-only">01. Intro to IoT</span></a>' +
                '<a href="ch02-iot-boards.html">🧠 <span class="th-only">02. บอร์ดพัฒนา IoT</span><span class="en-only">02. IoT Boards</span></a>' +
                '<a href="ch03-setup-ide.html">⚙️ <span class="th-only">03. เตรียมอุปกรณ์และ IDE</span><span class="en-only">03. Setup & IDE</span></a>' +
                '<a href="ch04-upload-serial.html">💻 <span class="th-only">04. ทดสอบและอัปโหลดโค้ด</span><span class="en-only">04. Upload & Serial</span></a>' +
                '<a href="ch05-gpio.html">🔌 <span class="th-only">05. ขาอินพุต/เอาต์พุต GPIO</span><span class="en-only">05. Digital GPIO</span></a>' +
                '<a href="ch06-adc-dac.html">📈 <span class="th-only">06. การเชื่อมต่อ ADC / DAC</span><span class="en-only">06. ADC & DAC</span></a>' +
                '<a href="ch07-pwm.html">🌊 <span class="th-only">07. สัญญาณ PWM</span><span class="en-only">07. PWM Control</span></a>' +
                '<a href="ch08-communication.html">🔗 <span class="th-only">08. การสื่อสาร & จอ LCD/OLED</span><span class="en-only">08. UART/SPI/I2C & OLED</span></a>' +
                '<a href="ch09-led-displays.html">📟 <span class="th-only">09. 7-Segment & LED Matrix</span><span class="en-only">09. 7-Seg & Matrix</span></a>' +
                '<a href="ch10-sensors.html">🌡️ <span class="th-only">10. เซนเซอร์และการใช้งาน</span><span class="en-only">10. Sensors</span></a>' +
                '<a href="ch11-actuators.html">🦾 <span class="th-only">11. การควบคุม Actuators</span><span class="en-only">11. Actuators</span></a>' +
                '<a href="ch12-blynk-iot.html">📱 <span class="th-only">12. แพลตฟอร์ม Blynk IoT</span><span class="en-only">12. Blynk IoT Cloud</span></a>' +
              '</div>' +
            '</div>' +
            '<div class="nav-dropdown">' +
              '<button class="nav-dropdown-toggle ' + (['projects', 'showcase-2-69', 'sensors-library', 'downloads', 'quiz', 'appendix', 'c-programming'].includes(page) ? 'active' : '') + '" type="button"><span class="th-only">คลังความรู้</span><span class="en-only">Resources</span> <span class="nav-chevron">▼</span></button>' +
              '<div class="nav-dropdown-menu">' +
                '<a href="projects.html">💡 <span class="th-only">รวมไอเดียโปรเจกต์ IoT</span><span class="en-only">IoT Project Ideas</span></a>' +
                '<a href="showcase-2-69.html">🏆 <span class="th-only">ผลงานนักศึกษา</span><span class="en-only">Student Showcase</span></a>' +
                '<a href="sensors-library.html">🧰 <span class="th-only">คลังเซนเซอร์และโค้ด ESP32</span><span class="en-only">ESP32 Sensor Library</span></a>' +
                '<a href="appendix-ide2.html">🛠️ <span class="th-only">ภาคผนวก: Arduino IDE 2.0</span><span class="en-only">Appendix: IDE 2.0</span></a>' +
                '<a href="downloads.html">📥 <span class="th-only">ดาวน์โหลดใบงาน PDF</span><span class="en-only">Download PDF Labs</span></a>' +
                '<a href="quiz.html">📝 <span class="th-only">แบบทดสอบทบทวน</span><span class="en-only">Review Quizzes</span></a>' +
                '<a href="c-programming.html">💻 <span class="th-only">บทเรียนพื้นฐานภาษา C</span><span class="en-only">C Programming Basics</span></a>' +
                '<a href="projects.html#ai-esp32s3">🤖 <span class="th-only">คู่มือ AI ด้วย ESP32-S3 (PDF)</span><span class="en-only">ESP32-S3 AI Guides (PDF)</span></a>' +
              '</div>' +
            '</div>' +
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
      '<span class="en-only">Content & website developed by <strong>Wiphat Wongsopa (Kru Bank)</strong></span> · ' +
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
