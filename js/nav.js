document.addEventListener('DOMContentLoaded', function () {
  const navPlaceholder = document.getElementById('nav-placeholder');
  const page = typeof CURRENT_PAGE !== 'undefined' ? CURRENT_PAGE : '';

  const lessonPages = ['c-programming', 'ch01', 'ch02', 'ch03', 'ch04', 'ch05', 'ch06', 'ch07', 'ch08', 'ch09', 'ch10', 'ch11', 'ch12'];
  const practicePages = ['lab-3d', 'sensors-library', 'quiz'];
  const projectPages = ['projects', 'showcase-2-69'];
  const docsPages = ['downloads'];
  const isActivePage = pages => pages.includes(page);
  const link = (href, pages, icon, th, en) =>
    '<a href="' + href + '"' + (isActivePage(pages) ? ' class="active" aria-current="page"' : '') + '>' +
      icon + ' <span class="th-only">' + th + '</span><span class="en-only">' + en + '</span></a>';
  const subheader = (th, en) =>
    '<div class="nav-subheader"><span class="th-only">' + th + '</span><span class="en-only">' + en + '</span></div>';
  const dropdown = (titleTh, titleEn, active, menuId, content, extraClass) =>
    '<div class="nav-dropdown">' +
      '<button class="nav-dropdown-toggle' + (active ? ' active' : '') + '" type="button" aria-expanded="false" aria-controls="' + menuId + '">' +
        '<span class="th-only">' + titleTh + '</span><span class="en-only">' + titleEn + '</span><span class="nav-chevron" aria-hidden="true">▼</span>' +
      '</button>' +
      '<div class="nav-dropdown-menu ' + (extraClass || '') + '" id="' + menuId + '">' + content + '</div>' +
    '</div>';

  if (navPlaceholder) {
    const lessonsContent =
      subheader('ปูพื้นฐานและเครื่องมือ', 'Foundations & Tools') +
      link('c-programming.html', ['c-programming'], '💻', 'บทเรียนพื้นฐานภาษา C', 'C Programming Basics') +
      link('ch03-setup-ide.html', [], '🛠️', 'ภาคผนวก: Arduino IDE 2.0', 'Appendix: Arduino IDE 2.0') +
      subheader('ส่วนที่ 1 (บทที่ 01–04)', 'Part 1 (Chapters 01–04)') +
      link('ch01-iot-intro.html', ['ch01'], '🌐', '01. รู้จักกับ IoT (Internet of Things)', '01. Introduction to IoT') +
      link('ch02-iot-boards.html', ['ch02'], '🧠', '02. บอร์ดพัฒนา IoT', '02. IoT Boards') +
      link('ch03-setup-ide.html', ['ch03'], '⚙️', '03. เตรียมอุปกรณ์และโปรแกรมให้พร้อม', '03. Hardware & Software Setup') +
      link('ch04-upload-serial.html', ['ch04'], '💻', '04. ทดสอบและอัปโหลดโค้ด', '04. Upload & Serial') +
      subheader('ส่วนที่ 2 (บทที่ 05–08)', 'Part 2 (Chapters 05–08)') +
      link('ch05-gpio.html', ['ch05'], '🔌', '05. ขาอินพุต/เอาต์พุต GPIO', '05. Digital Input/Output GPIO') +
      link('ch06-adc-dac.html', ['ch06'], '📈', '06. การเชื่อมต่อ ADC / DAC', '06. ADC & DAC') +
      link('ch07-pwm.html', ['ch07'], '🌊', '07. สัญญาณ PWM', '07. PWM Control') +
      link('ch08-communication.html', ['ch08'], '🔗', '08. การรับส่งข้อมูลระหว่างอุปกรณ์', '08. Device Communication') +
      subheader('ส่วนที่ 3 (บทที่ 09–12)', 'Part 3 (Chapters 09–12)') +
      link('ch09-led-displays.html', ['ch09'], '📟', '09. 7 Segment และ 8×8 LED Matrix', '09. 7-Segment & 8×8 LED Matrix') +
      link('ch10-sensors.html', ['ch10'], '🌡️', '10. เซนเซอร์และการใช้งาน', '10. Sensors & Applications') +
      link('ch11-actuators.html', ['ch11'], '🦾', '11. การสั่งการและควบคุม Actuators', '11. Controlling Actuators') +
      link('ch12-blynk-iot.html', ['ch12'], '📱', '12. ควบคุมอุปกรณ์ผ่านแพลตฟอร์ม Blynk IoT', '12. Cloud Control with Blynk IoT');
    const practiceContent =
      subheader('ฝึกปฏิบัติและทบทวน', 'Hands-on & Review') +
      link('lab-3d.html', [], '🧪', 'ห้องทดลองต่อวงจร 3D', '3D Circuit Lab') +
      link('sensors-library.html', ['sensors-library'], '🧰', 'คลังเซนเซอร์และโค้ด ESP32', 'ESP32 Sensor Library') +
      link('quiz.html', ['quiz'], '📝', 'แบบทดสอบทบทวน', 'Review Quizzes');
    const projectsContent =
      subheader('โครงงาน IoT', 'IoT Projects') +
      link('projects.html', ['projects'], '💡', 'รวมไอเดียโปรเจกต์ IoT', 'IoT Project Ideas') +
      link('showcase-2-69.html', ['showcase-2-69'], '🏆', 'ผลงานนักศึกษา', 'Student Showcase');
    const docsContent =
      subheader('เอกสารและคู่มือ', 'Documents & Guides') +
      link('index.html#home-documents', docsPages, '📥', 'ดาวน์โหลดใบงาน PDF', 'Download PDF Labs') +
      link('projects.html#ai-esp32s3', [], '🤖', 'คู่มือ AI ด้วย ESP32-S3 (PDF)', 'ESP32-S3 AI Guides (PDF)');
    const homeActive = page === 'home';
    const pcbIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="3" fill="#f97316" stroke="#fff" stroke-width="1.5"/><circle cx="6" cy="7" r="1.5" fill="#fff"/><circle cx="18" cy="17" r="1.5" fill="#fff"/><circle cx="18" cy="7" r="1.5" fill="#fff"/><path d="M7.5 7H11L13 9H16.5M6 8.5V15L8.5 17H16.5" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><rect x="9" y="10" width="6" height="5" rx="1" fill="#0f172a"/></svg>';

    navPlaceholder.innerHTML = `
      <a href="#main-content" class="skip-link"><span class="th-only">ข้ามไปยังเนื้อหาหลัก</span><span class="en-only">Skip to main content</span></a>
      <nav aria-label="Main navigation">
        <div class="nav-inner">
          <a href="index.html" class="nav-brand">${pcbIcon}<span>IoT & Smart Systems</span></a>
          <button class="nav-hamburger" id="navHamburger" type="button" aria-label="Open menu" aria-controls="navMenu" aria-expanded="false">☰</button>
          <div class="nav-menu" id="navMenu">
            <a href="index.html" class="nav-link${homeActive ? ' active' : ''}"${homeActive ? ' aria-current="page"' : ''}><span class="th-only">หน้าแรก</span><span class="en-only">Home</span></a>
            ${dropdown('บทเรียน', 'Lessons', isActivePage(lessonPages), 'lessonsMenu', lessonsContent, 'nav-dropdown-menu--lessons')}
            ${dropdown('ฝึกปฏิบัติ', 'Practice', isActivePage(practicePages), 'practiceMenu', practiceContent)}
            ${dropdown('โครงงาน', 'Projects', isActivePage(projectPages), 'projectsMenu', projectsContent)}
            ${dropdown('เอกสาร', 'Docs & PDF', isActivePage(docsPages), 'docsMenu', docsContent)}
            <span class="nav-sep" aria-hidden="true"></span>
            <div class="lang-toggle" aria-label="Language">
              <button class="lang-btn" data-lang="th" type="button">TH</button>
              <button class="lang-btn" data-lang="en" type="button">EN</button>
            </div>
            <button class="dark-toggle" id="darkToggle" type="button">🌙 Dark</button>
          </div>
        </div>
      </nav>`;
  }

  // Dropdown & Mobile Menu
  const hamburger = document.getElementById('navHamburger');
  const navMenu = document.getElementById('navMenu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('.nav-dropdown-toggle').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const parent = btn.parentElement;
      const wasOpen = parent.classList.contains('open');
      document.querySelectorAll('.nav-dropdown').forEach(function (d) {
        d.classList.remove('open');
        const toggle = d.querySelector('.nav-dropdown-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        parent.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', function () {
    document.querySelectorAll('.nav-dropdown').forEach(function (d) {
      d.classList.remove('open');
      const toggle = d.querySelector('.nav-dropdown-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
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
