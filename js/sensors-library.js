document.addEventListener('DOMContentLoaded', function () {
  const sensors = window.SENSORS_DATA;
  const componentExamples = window.COMPONENT_EXAMPLES || {};
  const labComponents = window.LAB_COMPONENTS;
  if (!Array.isArray(sensors) || sensors.length !== 10) {
    throw new Error('Sensor library data must contain exactly 10 sensors.');
  }
  if (!labComponents || typeof labComponents !== 'object') {
    throw new Error('The local lab component catalogue is unavailable.');
  }

  const searchInput = document.getElementById('sensor-search');
  const filtersElement = document.getElementById('sensor-filters');
  const grid = document.getElementById('sensor-grid');
  const resultCount = document.getElementById('sensor-result-count');
  const emptyMessage = document.getElementById('sensor-empty');
  const modalOverlay = document.getElementById('sensor-modal-overlay');
  const modalContent = document.getElementById('sensor-modal-content');
  const strings = {
    th: {
      all: 'ทั้งหมด',
      results: function (visible, total) { return 'แสดง ' + visible + ' จาก ' + total + ' รายการ'; },
      details: 'ดูโมเดล 3D และรายละเอียด',
      model: 'โมเดล 3D',
      missing: 'ไม่มีโมเดล 3D',
      diagram: '1) โมเดล 3D แบบหมุน-ซูมได้',
      rotate: 'ลากเพื่อหมุน · เลื่อนล้อเมาส์เพื่อซูม',
      reset: 'รีเซ็ตมุมกล้อง',
      loading: 'กำลังโหลดโมเดลจาก ',
      fileError: 'เบราว์เซอร์จำกัดการโหลด .glb บน file:/// — โปรดลองเปิดผ่าน Live Server หรือ GitHub Pages',
      loadError: 'โหลดโมเดลไม่สำเร็จ โปรดตรวจไฟล์ .glb และลองเปิดผ่าน Live Server หรือ GitHub Pages',
      unavailable: 'ไม่พบ Three.js/GLTFLoader กรุณาตรวจการเชื่อมต่อแล้วโหลดหน้าใหม่',
      renderError: 'เบราว์เซอร์หรืออุปกรณ์นี้ไม่สามารถเริ่ม WebGL ได้',
      missingText: 'ยังไม่มีโมเดล 3D ในโปรเจกต์ — วางไฟล์ .glb เพิ่มได้ที่ models/',
      wiring: '2) รายการขาพินและการต่อสายเข้า NodeMCU ESP32 30-Pin',
      sensorPin: 'ขาอุปกรณ์',
      esp32Pin: 'ขา ESP32 / จุดต่อ',
      note: 'หมายเหตุแรงดัน / การต่อ',
      library: '3) ไลบรารีสำหรับ Arduino IDE',
      code: '4) โค้ดตัวอย่าง Arduino IDE',
      copy: 'คัดลอกโค้ด',
      copied: 'คัดลอกแล้ว',
      copyError: 'คัดลอกไม่สำเร็จ กรุณาเลือกโค้ดคัดลอกเอง',
      serial: '5) ตัวอย่าง Serial Monitor',
      lab: 'เปิดทดลองในห้อง 3D',
      empty: 'ไม่พบรายการที่ตรงกับคำค้น'
    },
    en: {
      all: 'All',
      results: function (visible, total) { return 'Showing ' + visible + ' of ' + total + ' items'; },
      details: 'View 3D model & details',
      model: '3D model',
      missing: 'No 3D model',
      diagram: '1) Interactive 3D model',
      rotate: 'Drag to rotate · Scroll to zoom',
      reset: 'Reset camera',
      loading: 'Loading model from ',
      fileError: 'The browser restricts .glb loading on file:/// — open with Live Server or GitHub Pages instead.',
      loadError: 'Could not load the model. Check the .glb file, then try Live Server or GitHub Pages.',
      unavailable: 'Three.js/GLTFLoader is unavailable. Check your connection and reload.',
      renderError: 'WebGL could not be initialized in this browser or device.',
      missingText: 'ยังไม่มีโมเดล 3D ในโปรเจกต์ — วางไฟล์ .glb เพิ่มได้ที่ models/',
      wiring: '2) Pins and wiring for NodeMCU ESP32 30-Pin',
      sensorPin: 'Device pin',
      esp32Pin: 'ESP32 pin / connection',
      note: 'Voltage / wiring notes',
      library: '3) Arduino IDE library',
      code: '4) Arduino IDE example code',
      copy: 'Copy code',
      copied: 'คัดลอกแล้ว',
      copyError: 'Copy failed. Select and copy the code manually.',
      serial: '5) Serial Monitor example',
      lab: 'Open in 3D Lab',
      empty: 'No items match your search'
    }
  };
  const libraryNames = {
    'ds1307': 'RTClib by Adafruit',
    'loadcell': 'HX711 library by bogde',
    'gps': 'TinyGPSPlus by Mikal Hart',
    'oled': 'Adafruit SSD1306 and Adafruit GFX',
    'lcd-i2c': 'LiquidCrystal_I2C (select the backpack address)',
    '7segment-8': 'LedControl or MD_MAX72XX',
    'matrix-1': 'MD_MAX72XX or LedControl',
    'matrix-4': 'MD_MAX72XX or LedControl',
    'tft-lcd': 'Adafruit ST7789 and Adafruit GFX',
    'ws2812b': 'Adafruit NeoPixel',
    'max98357': 'ESP32 Arduino I2S API',
    'mic-i2s': 'ESP32 Arduino I2S API',
    'sdcard': 'SD library (included with Arduino-ESP32)',
    'nrf24l01': 'RF24 by TMRh20',
    'ir-remote': 'IRremote by Arduino-IRremote',
    'rfid': 'MFRC522 by GithubCommunity',
    'hc05': 'HardwareSerial (included with Arduino-ESP32)',
    'hc06': 'HardwareSerial (included with Arduino-ESP32)'
  };
  const componentSpecs = Object.keys(labComponents).map(function (id) {
    return labComponents[id];
  });
  const componentIds = new Set(componentSpecs.map(function (spec) { return spec.id; }));
  const catalog = componentSpecs.map(function (spec) {
    const example = sensors.find(function (sensor) {
      return Array.isArray(sensor.modelIds) && sensor.modelIds.includes(spec.id);
    });
    const componentExample = componentExamples[spec.id];
    let code = example ? example.code : (componentExample ? componentExample.code : createSafeStarterCode(spec.name));
    let modelName = spec.id + '.glb';
    if (example && example.id === 'dht22-dht11' && spec.id === 'dht11') {
      code = code.replace('DHT_TYPE DHT22', 'DHT_TYPE DHT11');
      modelName = 'DHT11';
    } else if (example) {
      modelName = example.model;
    }
    return {
      id: spec.id,
      modelId: spec.id,
      modelPath: 'models/' + spec.id + '.glb',
      modelName: modelName,
      hasModel: true,
      labAvailable: true,
      name: spec.name,
      category: spec.category || 'อุปกรณ์อื่น',
      principle: example ? example.principle : (componentExample ? componentExample.principle : (spec.desc || 'อุปกรณ์ในคลังโมเดล 3D ของห้องทดลอง')),
      wiring: example ? example.wiring : (componentExample ? componentExample.wiring : getComponentWiring(spec)),
      library: example ? example.library : (componentExample ? componentExample.library : (libraryNames[spec.id] || 'ไม่ต้องติดตั้งไลบรารีเฉพาะตามข้อมูลคลังโมเดล; ตรวจ datasheet ของรุ่นจริง')),
      code: code,
      codeNote: example || componentExample ? '' : 'โค้ดตั้งต้นนี้ใช้ตรวจ Serial เท่านั้น ไม่ได้ขับอุปกรณ์; กำหนด pinout และวงจรตาม datasheet ก่อนใช้งานจริง',
      serialOutput: example ? example.serialOutput : (componentExample ? componentExample.serialOutput : '115200 baud\nCatalogue ready: ' + spec.name + '\nUse the exact module pinout before connecting.'),
      searchText: [spec.id, spec.name, spec.category, spec.desc, modelName].join(' ')
    };
  });
  const extraSensors = sensors.filter(function (sensor) {
    return !Array.isArray(sensor.modelIds) || sensor.modelIds.every(function (modelId) {
      return !componentIds.has(modelId);
    });
  }).map(function (sensor) {
    return {
      id: sensor.id,
      modelId: '',
      modelPath: '',
      modelName: sensor.model,
      hasModel: false,
      labAvailable: false,
      name: sensor.name,
      category: sensor.category,
      principle: sensor.principle,
      wiring: sensor.wiring,
      library: sensor.library,
      code: sensor.code,
      codeNote: '',
      serialOutput: sensor.serialOutput,
      searchText: [sensor.id, sensor.name, sensor.category, sensor.model, sensor.principle].join(' ')
    };
  });
  const entries = catalog.concat(extraSensors);
  const categories = Array.from(new Set(entries.map(function (entry) { return entry.category; })));
  let activeCategory = '';
  let activeEntry = null;
  let previousFocus = null;
  let activeViewer = null;

  function currentStrings() {
    return strings[document.documentElement.lang === 'en' ? 'en' : 'th'];
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  function cppString(value) {
    return String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r?\n/g, ' ');
  }

  function createSafeStarterCode(name) {
    const safeName = cppString(name);
    return '// Serial-only starter; this does not drive the component.\n' +
      '// Check the exact module datasheet and assign safe pins before wiring.\n' +
      'void setup() {\n' +
      '  Serial.begin(115200);\n' +
      '  Serial.println("Catalogue ready: ' + safeName + '");\n' +
      '}\n\n' +
      'void loop() {\n' +
      '  delay(1000);\n' +
      '}';
  }

  function getComponentWiring(spec) {
    const pins = Array.isArray(spec.pins) ? spec.pins : [];
    if (pins.length === 0) {
      return [{
        sensorPin: 'Pinout',
        esp32Pin: 'ตรวจรุ่นจริงก่อนต่อ',
        note: 'คลังโมเดลไม่มีข้อมูล pinout; ห้ามเดาแรงดันหรือขา'
      }];
    }
    return pins.map(function (pin) {
      const label = pin.label || pin.id || 'Pin';
      const normalized = (String(pin.id || '') + ' ' + label).toLowerCase();
      const supplyCategory = spec.category === 'แหล่งจ่ายไฟ';
      if (supplyCategory) {
        const highVoltage = /psu-ac|250\s*v|mains|ac power/i.test(spec.id + ' ' + spec.name + ' ' + (spec.desc || ''));
        return {
          sensorPin: label,
          esp32Pin: 'วงจรจ่ายไฟเท่านั้น — ห้ามต่อ GPIO',
          note: highVoltage
            ? 'อันตรายจากไฟ AC แรงดันสูง; ห้ามสัมผัสหรือเชื่อมตรงกับ ESP32 ใช้การแยกวงจรโดยผู้ชำนาญ'
            : 'ใช้แหล่งจ่าย/เรกูเลเตอร์ตามพิกัด; ตรวจแรงดันก่อนต่อกับบอร์ด'
        };
      }
      if (spec.category === 'บอร์ดไมโครคอนโทรลเลอร์') {
        const note = typeof pin.voltage === 'number'
          ? 'ขาบอร์ดระบุ ' + pin.voltage + 'V; ตรวจเอกสารบอร์ดก่อนใช้งาน'
          : 'ขาบอร์ดตาม pinout จริง; GPIO ESP32 เป็นลอจิก 3.3V';
        return { sensorPin: label, esp32Pin: label, note: note };
      }
      if (/gnd|ground/.test(normalized)) {
        return { sensorPin: label, esp32Pin: 'GND', note: 'ต่อกราวด์ร่วม; อย่าต่อขาไฟเลี้ยงสลับขั้ว' };
      }
      if (/vcc|3v3|5v|vin|power/.test(normalized)) {
        const supplyDescription = spec.name + ' ' + (spec.desc || '');
        const moduleRequiresFiveVolts = /5\s*v|6\s*v|9\s*v|12\s*v|24\s*v|30\s*v|250\s*v/i.test(supplyDescription);
        const highVoltageSupply = /6\s*v|9\s*v|12\s*v|24\s*v|30\s*v|250\s*v/i.test(supplyDescription);
        const isFiveVolt = pin.voltage > 3.3 || /5v|vin/.test(normalized) || moduleRequiresFiveVolts;
        return {
          sensorPin: label,
          esp32Pin: highVoltageSupply
            ? 'แหล่งจ่ายแยกตามพิกัด — ห้ามต่อเข้า ESP32'
            : (isFiveVolt ? 'VIN / 5V ตาม datasheet (ไฟเลี้ยงเท่านั้น)' : '3V3 (ถ้ารุ่นรองรับ)'),
          note: highVoltageSupply
            ? 'ห้ามต่อแรงดันโหลดเข้าบอร์ด; ใช้ driver/วงจรแยกและกราวด์ร่วมเมื่อวงจรกำหนด'
            : (isFiveVolt ? 'เป็นขาไฟเลี้ยง ไม่ใช่ GPIO; ห้ามป้อนสัญญาณ 5V เข้า ESP32'
            : 'ตรวจช่วงไฟเลี้ยงและระดับเอาต์พุตของโมดูลก่อนต่อ'
            )
        };
      }
      if (/motor|pump|fan|solenoid|relay|servo|stepper|speaker|load/.test(spec.id)) {
        return { sensorPin: label, esp32Pin: 'ผ่าน driver / วงจรที่เหมาะสม', note: 'ห้ามขับโหลดหรือมอเตอร์โดยตรงจาก GPIO; ใช้ไฟเลี้ยงแยกตามพิกัด' };
      }
      if (/sda/.test(normalized)) return { sensorPin: label, esp32Pin: 'GPIO21 (I²C SDA)', note: 'ตรวจแรงดัน pull-up ของโมดูล; สัญญาณต้องไม่เกิน 3.3V' };
      if (/scl/.test(normalized)) return { sensorPin: label, esp32Pin: 'GPIO22 (I²C SCL)', note: 'ตรวจแรงดัน pull-up ของโมดูล; สัญญาณต้องไม่เกิน 3.3V' };
      if (/^(.*\b)?(cs|ss)(\b.*)?$/.test(normalized)) return { sensorPin: label, esp32Pin: 'GPIO5 (SPI CS; เลือก GPIO ว่างได้)', note: 'ตรวจ logic level; GPIO5 เป็น strapping pin บางบอร์ด' };
      if (/miso/.test(normalized)) return { sensorPin: label, esp32Pin: 'GPIO19 (SPI MISO)', note: 'SPI default pin; ตรวจ logic level ของอุปกรณ์' };
      if (/mosi|din/.test(normalized)) return { sensorPin: label, esp32Pin: 'GPIO23 (SPI MOSI / DIN)', note: 'ตรวจว่าเป็นขา data-in ของโมดูลและใช้ลอจิก 3.3V' };
      if (/sck|clk/.test(normalized) && /i2s|mic-i2s|max98357/.test(spec.id)) return { sensorPin: label, esp32Pin: 'GPIO26 (I²S BCLK)', note: 'กำหนดขาตาม I²S bus และไลบรารีของอุปกรณ์' };
      if (/sck|clk/.test(normalized)) return { sensorPin: label, esp32Pin: 'GPIO18 (SPI SCK)', note: 'SPI default pin; ตรวจ logic level ของอุปกรณ์' };
      if (/ws|lrclk|word select/.test(normalized) && /i2s|mic-i2s|max98357/.test(spec.id)) return { sensorPin: label, esp32Pin: 'GPIO25 (I²S WS)', note: 'กำหนดขาตาม I²S bus และไลบรารีของอุปกรณ์' };
      if (/miso|dout/.test(normalized) && /i2s|mic-i2s|max98357/.test(spec.id)) return { sensorPin: label, esp32Pin: 'GPIO33 (I²S data)', note: 'กำหนดขาตาม I²S bus และไลบรารีของอุปกรณ์' };
      if (/rx/.test(normalized)) return { sensorPin: label, esp32Pin: 'GPIO17 (UART TX2)', note: 'ต่อ RX ของโมดูลกับ TX ของ ESP32; ตรวจ logic level' };
      if (/tx/.test(normalized)) return { sensorPin: label, esp32Pin: 'GPIO16 (UART RX2)', note: 'ต่อ TX ของโมดูลกับ RX ของ ESP32; ตรวจ logic level' };
      if (/ao|analog|vrx|vry/.test(normalized)) return { sensorPin: label, esp32Pin: 'GPIO34 (ADC1)', note: 'ADC input-only; สัญญาณต้องอยู่ในช่วง 0–3.3V' };
      if (/^.*(out|sig|do|int|trigger|echo).*$/.test(normalized)) return { sensorPin: label, esp32Pin: 'GPIO27 (เลือก GPIO ว่าง)', note: 'ตัวอย่าง pin mapping; ตรวจทิศทางสัญญาณและให้แรงดันไม่เกิน 3.3V' };
      return {
        sensorPin: label,
        esp32Pin: 'GPIO ที่เลือกตามวงจร',
        note: 'ไม่มี GPIO กำหนดไว้ใน pinout ของโมเดล; ตรวจ datasheet และเลือกขาที่ว่าง โดยสัญญาณต้องไม่เกิน 3.3V'
      };
    });
  }

  function renderFilters() {
    const labels = currentStrings();
    const options = [{ value: '', label: labels.all }].concat(categories.map(function (category) {
      return { value: category, label: category };
    }));
    filtersElement.innerHTML = options.map(function (option) {
      return '<button class="sensor-filter" type="button" data-category="' + escapeHtml(option.value) + '" aria-pressed="' + (option.value === activeCategory) + '">' +
        escapeHtml(option.label) + '</button>';
    }).join('');
  }

  function renderCatalog() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const visibleEntries = entries.filter(function (entry) {
      return (!activeCategory || entry.category === activeCategory) &&
        entry.searchText.toLocaleLowerCase().includes(query);
    });
    const labels = currentStrings();
    grid.innerHTML = visibleEntries.map(function (entry) {
      const badge = entry.hasModel ? labels.model : labels.missing;
      const modelLine = entry.hasModel ? entry.modelPath : entry.modelName + ' · ' + labels.missing;
      return '<article class="sensor-card">' +
        '<div class="sensor-card-icon"><strong>' + escapeHtml(entry.modelName) + '</strong><span>' + escapeHtml(badge) + '</span></div>' +
        '<div class="sensor-card-body">' +
          '<span class="sensor-card-category">' + escapeHtml(entry.category) + '</span>' +
          '<h2>' + escapeHtml(entry.name) + '</h2>' +
          '<p class="sensor-model">' + escapeHtml(modelLine) + '</p>' +
          '<p class="sensor-principle">' + escapeHtml(entry.principle) + '</p>' +
          '<button class="sensor-open-button" type="button" data-entry-id="' + escapeHtml(entry.id) + '">' + escapeHtml(labels.details) + '</button>' +
        '</div>' +
      '</article>';
    }).join('');
    resultCount.textContent = labels.results(visibleEntries.length, entries.length);
    emptyMessage.hidden = visibleEntries.length !== 0;
  }

  function buildWiringTable(entry) {
    const labels = currentStrings();
    return '<div class="sensor-table-wrap"><table class="sensor-wiring-table">' +
      '<thead><tr><th>' + escapeHtml(labels.sensorPin) + '</th><th>' + escapeHtml(labels.esp32Pin) + '</th><th>' + escapeHtml(labels.note) + '</th></tr></thead>' +
      '<tbody>' + entry.wiring.map(function (wire) {
        return '<tr><td><code>' + escapeHtml(wire.sensorPin) + '</code></td><td><code>' + escapeHtml(wire.esp32Pin) + '</code></td><td>' + escapeHtml(wire.note) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function renderModal(entry) {
    const labels = currentStrings();
    const modelPanel = entry.hasModel
      ? '<div class="sensor-viewer-shell" id="sensor-viewer-shell">' +
          '<canvas id="sensor-model-canvas" aria-label="' + escapeHtml(entry.name + ' 3D model') + '"></canvas>' +
          '<p class="sensor-viewer-status" id="sensor-viewer-status" role="status">' + escapeHtml(labels.loading + entry.modelPath) + '</p>' +
        '</div>' +
        '<p class="chapter-note">' + escapeHtml(labels.rotate) + '</p>' +
        '<div class="sensor-viewer-actions">' +
          '<button class="sensor-viewer-button" id="sensor-reset-camera" type="button">' + escapeHtml(labels.reset) + '</button>' +
          (entry.labAvailable ? '<a class="sensor-lab-link" href="lab-3d.html">' + escapeHtml(labels.lab) + '</a>' : '') +
        '</div>'
      : '<div class="sensor-model-missing"><strong>' + escapeHtml(labels.missingText) + '</strong></div>';
    modalContent.innerHTML =
      '<p class="sensor-card-category">' + escapeHtml(entry.category) + '</p>' +
      '<h2 id="sensor-modal-title">' + escapeHtml(entry.name) + '</h2>' +
      '<p class="sensor-modal-model">' + escapeHtml(entry.modelName) + '</p>' +
      '<p>' + escapeHtml(entry.principle) + '</p>' +
      '<section class="sensor-detail-section"><h3>' + escapeHtml(labels.diagram) + '</h3>' + modelPanel + '</section>' +
      '<section class="sensor-detail-section"><h3>' + escapeHtml(labels.wiring) + '</h3>' + buildWiringTable(entry) + '</section>' +
      '<section class="sensor-detail-section"><h3>' + escapeHtml(labels.library) + '</h3><p class="sensor-library-name">' + escapeHtml(entry.library) + '</p></section>' +
      '<section class="sensor-detail-section"><h3>' + escapeHtml(labels.code) + '</h3>' +
        (entry.codeNote ? '<p class="chapter-note">' + escapeHtml(entry.codeNote) + '</p>' : '') +
        '<div class="sensor-code-card"><div class="sensor-code-header"><strong>' + escapeHtml(entry.modelName) + '</strong><button class="sensor-copy-button" type="button" data-copy-code>' + escapeHtml(labels.copy) + '</button></div>' +
          '<pre><code id="sensor-example-code">' + escapeHtml(entry.code) + '</code></pre>' +
          '<p class="sensor-copy-status" id="sensor-copy-status" aria-live="polite"></p></div>' +
      '</section>' +
      '<section class="sensor-detail-section"><h3>' + escapeHtml(labels.serial) + '</h3><pre class="sensor-serial-output">' + escapeHtml(entry.serialOutput) + '</pre></section>';
  }

  function disposeObjectResources(root) {
    if (!root || typeof root.traverse !== 'function') return;
    const disposed = new Set();
    root.traverse(function (object) {
      if (object.geometry && !disposed.has(object.geometry)) {
        disposed.add(object.geometry);
        object.geometry.dispose();
      }
      const materials = Array.isArray(object.material) ? object.material : (object.material ? [object.material] : []);
      materials.forEach(function (material) {
        if (disposed.has(material)) return;
        disposed.add(material);
        Object.keys(material).forEach(function (key) {
          const value = material[key];
          if (value && value.isTexture && !disposed.has(value)) {
            disposed.add(value);
            value.dispose();
          }
        });
        if (material.uniforms) {
          Object.keys(material.uniforms).forEach(function (key) {
            const value = material.uniforms[key] && material.uniforms[key].value;
            if (value && value.isTexture && !disposed.has(value)) {
              disposed.add(value);
              value.dispose();
            }
          });
        }
        material.dispose();
      });
    });
  }

  function disposeViewer() {
    const viewer = activeViewer;
    if (!viewer) return;
    activeViewer = null;
    if (viewer.request && viewer.request.readyState !== 4) viewer.request.abort();
    if (viewer.frame) cancelAnimationFrame(viewer.frame);
    if (viewer.resizeHandler) window.removeEventListener('resize', viewer.resizeHandler);
    if (viewer.controls) viewer.controls.dispose();
    if (viewer.scene) disposeObjectResources(viewer.scene);
    if (viewer.dracoLoader) viewer.dracoLoader.dispose();
    if (viewer.renderer) {
      viewer.renderer.dispose();
      if (typeof viewer.renderer.forceContextLoss === 'function') viewer.renderer.forceContextLoss();
      if (viewer.renderer.domElement.parentNode) viewer.renderer.domElement.parentNode.removeChild(viewer.renderer.domElement);
    }
  }

  function showViewerError(viewer, message, error) {
    if (activeViewer !== viewer) return;
    const status = document.getElementById('sensor-viewer-status');
    if (status) {
      status.textContent = message;
      status.hidden = false;
    }
    console.error('3D model viewer error:', error);
    disposeViewer();
  }

  function initializeModelViewer(entry) {
    const status = document.getElementById('sensor-viewer-status');
    const canvas = document.getElementById('sensor-model-canvas');
    const shell = document.getElementById('sensor-viewer-shell');
    if (!status || !canvas || !shell) return;
    if (!window.THREE || typeof THREE.WebGLRenderer !== 'function' || typeof THREE.GLTFLoader !== 'function' || typeof THREE.OrbitControls !== 'function') {
      status.textContent = currentStrings().unavailable;
      status.hidden = false;
      return;
    }

    const viewer = { scene: null, renderer: null, controls: null, dracoLoader: null, request: null, frame: 0, resizeHandler: null };
    activeViewer = viewer;
    try {
      const width = Math.max(320, shell.clientWidth);
      const height = Math.max(280, shell.clientHeight);
      const scene = new THREE.Scene();
      const background = document.documentElement.getAttribute('data-theme') === 'dark' ? '#0f172a' : '#f8fafc';
      scene.background = new THREE.Color(background);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x64748b, 1.7));
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.3);
      keyLight.position.set(4, 7, 5);
      scene.add(keyLight);
      const fillLight = new THREE.DirectionalLight(0xf97316, 0.45);
      fillLight.position.set(-4, 2, -3);
      scene.add(fillLight);

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.05, 100);
      camera.position.set(3.2, 2.6, 3.8);
      const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height);
      if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
      const controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 1;
      controls.maxDistance = 12;
      controls.target.set(0, 0, 0);
      controls.update();
      viewer.scene = scene;
      viewer.renderer = renderer;
      viewer.controls = controls;

      viewer.resizeHandler = function () {
        if (activeViewer !== viewer) return;
        const nextWidth = Math.max(1, shell.clientWidth);
        const nextHeight = Math.max(1, shell.clientHeight);
        camera.aspect = nextWidth / nextHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(nextWidth, nextHeight);
      };
      window.addEventListener('resize', viewer.resizeHandler);

      const loader = new THREE.GLTFLoader();
      if (typeof THREE.DRACOLoader === 'function') {
        viewer.dracoLoader = new THREE.DRACOLoader();
        viewer.dracoLoader.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/libs/draco/');
        loader.setDRACOLoader(viewer.dracoLoader);
      }
      viewer.request = loader.load(entry.modelPath, function (gltf) {
        if (activeViewer !== viewer) {
          disposeObjectResources(gltf.scene);
          return;
        }
        try {
          const model = gltf.scene;
          let bounds = new THREE.Box3().setFromObject(model);
          const dimensions = bounds.getSize(new THREE.Vector3());
          const largestDimension = Math.max(dimensions.x, dimensions.y, dimensions.z);
          if (!Number.isFinite(largestDimension) || largestDimension <= 0) {
            throw new Error('The GLB model has no measurable geometry.');
          }
          model.scale.setScalar(2.4 / largestDimension);
          model.updateMatrixWorld(true);
          bounds = new THREE.Box3().setFromObject(model);
          const center = bounds.getCenter(new THREE.Vector3());
          model.position.sub(center);
          scene.add(model);
          viewer.controls.target.set(0, 0, 0);
          camera.position.set(3.2, 2.6, 3.8);
          viewer.controls.update();
          const modelStatus = document.getElementById('sensor-viewer-status');
          if (modelStatus) modelStatus.hidden = true;
          if (viewer.dracoLoader) {
            viewer.dracoLoader.dispose();
            viewer.dracoLoader = null;
          }
          const animate = function () {
            if (activeViewer !== viewer) return;
            viewer.controls.update();
            viewer.renderer.render(viewer.scene, camera);
            viewer.frame = requestAnimationFrame(animate);
          };
          animate();
        } catch (error) {
          showViewerError(viewer, currentStrings().loadError, error);
        }
      }, function (progress) {
        if (activeViewer !== viewer || !progress.lengthComputable) return;
        const percent = Math.round(progress.loaded / progress.total * 100);
        const modelStatus = document.getElementById('sensor-viewer-status');
        if (modelStatus) modelStatus.textContent = currentStrings().loading + entry.modelPath + ' (' + percent + '%)';
      }, function (error) {
        const message = window.location.protocol === 'file:' ? currentStrings().fileError : currentStrings().loadError;
        showViewerError(viewer, message, error);
      });
    } catch (error) {
      const message = error && error.name === 'Error' && /WebGL|context/i.test(error.message)
        ? currentStrings().renderError
        : currentStrings().loadError;
      showViewerError(viewer, message, error);
    }
  }

  function openEntry(entry, trigger) {
    disposeViewer();
    activeEntry = entry;
    previousFocus = trigger;
    renderModal(entry);
    modalOverlay.hidden = false;
    document.getElementById('sensor-modal-close').focus();
    if (entry.hasModel) initializeModelViewer(entry);
  }

  function closeEntry() {
    disposeViewer();
    modalOverlay.hidden = true;
    activeEntry = null;
    if (previousFocus && document.contains(previousFocus)) previousFocus.focus();
  }

  async function copyExampleCode() {
    const code = document.getElementById('sensor-example-code').textContent;
    const status = document.getElementById('sensor-copy-status');
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
      } else {
        const temporaryInput = document.createElement('textarea');
        temporaryInput.value = code;
        temporaryInput.setAttribute('readonly', '');
        temporaryInput.style.position = 'fixed';
        temporaryInput.style.opacity = '0';
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        const copied = document.execCommand('copy');
        temporaryInput.remove();
        if (!copied) throw new Error('Browser did not copy the selected code.');
      }
      status.textContent = currentStrings().copied;
    } catch (error) {
      status.textContent = currentStrings().copyError;
      console.error('Could not copy sensor example code:', error);
    }
  }

  searchInput.addEventListener('input', renderCatalog);
  filtersElement.addEventListener('click', function (event) {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    renderFilters();
    renderCatalog();
  });
  grid.addEventListener('click', function (event) {
    const button = event.target.closest('[data-entry-id]');
    if (!button) return;
    const entry = entries.find(function (item) { return item.id === button.dataset.entryId; });
    if (entry) openEntry(entry, button);
  });
  document.getElementById('sensor-modal-close').addEventListener('click', closeEntry);
  modalOverlay.addEventListener('click', function (event) {
    if (event.target === modalOverlay) closeEntry();
  });
  modalContent.addEventListener('click', function (event) {
    if (event.target.closest('[data-copy-code]')) copyExampleCode();
    if (event.target.id === 'sensor-reset-camera' && activeViewer && activeViewer.controls) {
      activeViewer.controls.reset();
      activeViewer.controls.target.set(0, 0, 0);
      activeViewer.controls.update();
    }
  });
  document.querySelectorAll('.lang-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      const labels = currentStrings();
      searchInput.placeholder = labels === strings.en ? 'e.g. DHT22, HC-SR04, buzzer' : 'เช่น DHT22, HC-SR04, buzzer';
      renderFilters();
      renderCatalog();
      if (activeEntry) {
        const entry = activeEntry;
        disposeViewer();
        renderModal(entry);
        modalOverlay.hidden = false;
        if (entry.hasModel) initializeModelViewer(entry);
      }
    });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modalOverlay.hidden) closeEntry();
  });

  searchInput.placeholder = document.documentElement.lang === 'en'
    ? 'e.g. DHT22, HC-SR04, buzzer'
    : 'เช่น DHT22, HC-SR04, buzzer';
  renderFilters();
  renderCatalog();
});
