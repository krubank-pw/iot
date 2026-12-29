// คลังโมเดลอุปกรณ์ 3D ครบทุกหมวดหมู่ (รองรับ .glb จริง 72 รายการ + ปรับค่าได้ + Thumbnail + Multimeter 3D)
window.loadGlbIntoGroup = function (group, modelPath, targetSpan, fallbackMesh, rotY, onLoaded) {
  if (fallbackMesh) group.add(fallbackMesh);
  if (typeof THREE.GLTFLoader === 'undefined') return;

  if (!window._sharedGltfLoader) {
    window._sharedGltfLoader = new THREE.GLTFLoader();
    if (typeof THREE.DRACOLoader !== 'undefined') {
      const draco = new THREE.DRACOLoader();
      draco.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/libs/draco/');
      window._sharedGltfLoader.setDRACOLoader(draco);
    }
  }

  window._sharedGltfLoader.load(
    modelPath,
    function (gltf) {
      const model = gltf.scene;
      if (rotY) model.rotation.y = rotY;

      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      box.getSize(size);
      const maxHoriz = Math.max(size.x, size.z) || 1;
      const scale = targetSpan / maxHoriz;
      model.scale.setScalar(scale);

      const scaledBox = new THREE.Box3().setFromObject(model);
      const center = new THREE.Vector3();
      scaledBox.getCenter(center);

      model.position.x -= center.x;
      model.position.z -= center.z;
      model.position.y -= scaledBox.min.y - 0.02;

      model.traverse(function (child) {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });

      if (fallbackMesh) group.remove(fallbackMesh);
      group.add(model);
      group.userData.loadedModel = model;
      if (typeof onLoaded === 'function') onLoaded(model);
    },
    undefined,
    function (err) {
      console.warn('โหลดโมเดล ' + modelPath + ' ไม่สำเร็จ:', err);
    }
  );
};

// วางเม็ดไฟ SMD LED บนบอร์ดให้แนบผิวบนสุดของโมเดล .glb จริง ไม่ลอยหรือจม
function snapLedMeshToSurface(group, model, ledMesh, offsetY) {
  if (!group || !model || !ledMesh) return;
  group.updateMatrixWorld(true);
  const worldPos = new THREE.Vector3();
  ledMesh.getWorldPosition(worldPos);
  const ray = new THREE.Raycaster(
    new THREE.Vector3(worldPos.x, 5.0, worldPos.z),
    new THREE.Vector3(0, -1, 0)
  );
  const hits = ray.intersectObject(model, true);
  if (hits.length > 0) {
    const localPt = group.worldToLocal(hits[0].point.clone());
    ledMesh.position.y = localPt.y + (offsetY || 0.025);
  }
}

// ดึง Material ของส่วนหัวหลอด LED จากโมเดล .glb จริงมาควบคุมการส่องสว่าง
function bindRealLedDomeMaterial(model, group, defaultHex) {
  let targetMat = null;
  let bestScore = -Infinity;

  model.traverse(function (child) {
    if (!child.isMesh || !child.material) return;
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach(function (m, idx) {
      const c = m.color || new THREE.Color(0xffffff);
      const isReddish = c.r > 0.45 && c.r > c.g * 1.4 && c.r > c.b * 1.4;
      const isTranslucent = m.transparent || m.opacity < 0.98;
      const nameHint = /led|bulb|dome|glass|lens|red|emit/i.test((child.name || '') + ' ' + (m.name || ''));
      const box = new THREE.Box3().setFromObject(child);
      const midY = (box.min.y + box.max.y) * 0.5;

      let score = midY;
      if (isReddish) score += 10;
      if (isTranslucent) score += 5;
      if (nameHint) score += 6;

      if (score > bestScore) {
        bestScore = score;
        const cloned = m.clone();
        if (Array.isArray(child.material)) child.material[idx] = cloned;
        else child.material = cloned;
        targetMat = cloned;
      }
    });
  });

  if (targetMat) {
    targetMat.color.setHex(defaultHex || 0xef4444);
    targetMat.emissive.setHex(0x000000);
    targetMat.emissiveIntensity = 0;
    group.userData.glowMat = targetMat;
  }
}

// คำนวณแถบสีตัวต้านทานมาตรฐาน IEC สำหรับแบบ 4 หรือ 5 แถบ
window.getResistorBandColors = function (ohms, bandCount = 5) {
  const colors = [
    { name: 'ดำ', hex: 0x09090b },
    { name: 'น้ำตาล', hex: 0x5c2808 },
    { name: 'แดง', hex: 0xe11d1d },
    { name: 'ส้ม', hex: 0xf97316 },
    { name: 'เหลือง', hex: 0xfacc15 },
    { name: 'เขียว', hex: 0x15803d },
    { name: 'น้ำเงิน', hex: 0x1e3a8a },
    { name: 'ม่วง', hex: 0x6d28d9 },
    { name: 'เทา', hex: 0x52525b },
    { name: 'ขาว', hex: 0xf8fafc }
  ];
  const count = Number(bandCount) === 4 ? 4 : 5;
  const rawValue = Number(ohms);
  if (rawValue === 0) return [{ name: colors[0].name, role: 'Jumper 0Ω', hex: colors[0].hex }];

  const minimum = count === 5 ? 1 : 0.1;
  const maximum = count === 5 ? 99900000 : 99000000;
  const value = Math.min(maximum, Math.max(minimum, Number.isFinite(rawValue) ? rawValue : 220));
  const significantDigits = count - 2;
  let exponent = Math.floor(Math.log10(value)) - significantDigits + 1;
  let significant = Math.round(value / Math.pow(10, exponent));
  const largestSignificant = Math.pow(10, significantDigits);
  if (significant >= largestSignificant) {
    significant = Math.round(significant / 10);
    exponent++;
  } else if (significant < largestSignificant / 10) {
    exponent--;
    significant = Math.round(value / Math.pow(10, exponent));
  }

  const digits = String(significant).padStart(significantDigits, '0').split('').map(Number);
  const bands = digits.map((digit, index) => ({
    name: colors[digit].name,
    role: 'หลักที่ ' + (index + 1),
    hex: colors[digit].hex
  }));
  bands.push(exponent === -1
    ? { name: 'ทอง', role: 'ตัวคูณ', hex: 0xca8a04 }
    : exponent === -2
      ? { name: 'เงิน', role: 'ตัวคูณ', hex: 0x94a3b8 }
      : { name: colors[exponent].name, role: 'ตัวคูณ', hex: colors[exponent].hex });
  bands.push(count === 5
    ? { name: 'น้ำตาล', role: 'คลาดเคลื่อน', hex: 0x5c2808 }
    : { name: 'ทอง', role: 'คลาดเคลื่อน', hex: 0xca8a04 });
  return bands;
};

// สร้างพื้นผิว Canvas สำหรับจอ LCD / OLED / Multimeter
function createCanvasScreen(w, h) {
  const cvs = document.createElement('canvas');
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');
  const tex = new THREE.CanvasTexture(cvs);
  tex.encoding = THREE.sRGBEncoding;
  return { canvas: cvs, ctx: ctx, texture: tex };
}

// เรนเดอร์รูปภาพตัวอย่าง (Thumbnail) จากโมเดล 3D จริงสำหรับเมนูด้านซ้าย
window._thumbCache = {};
window.renderComponentThumbnail = function (typeId, imgEl) {
  if (!imgEl) return;
  if (window._thumbCache[typeId]) {
    imgEl.src = window._thumbCache[typeId];
    return;
  }
  const spec = window.LAB_COMPONENTS && window.LAB_COMPONENTS[typeId];
  if (!spec) return;

  if (!window._thumbRenderer) {
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 96;
    const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(96, 96);
    r.outputEncoding = THREE.sRGBEncoding;
    const s = new THREE.Scene();
    s.background = new THREE.Color(0xf8fafc);
    s.add(new THREE.HemisphereLight(0xffffff, 0xe2e8f0, 1.4));
    const dl = new THREE.DirectionalLight(0xffffff, 0.9);
    dl.position.set(4, 8, 6);
    s.add(dl);
    const cam = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    window._thumbRenderer = { renderer: r, scene: s, camera: cam };
  }

  const { renderer, scene, camera } = window._thumbRenderer;
  const captureShot = function (meshObj) {
    while (scene.children.length > 2) scene.remove(scene.children[scene.children.length - 1]);
    scene.add(meshObj);
    const box = new THREE.Box3().setFromObject(meshObj);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const dist = Math.max(size.x, size.y, size.z, 1.5) * 1.95;
    camera.position.set(center.x, center.y + dist * 0.85, center.z + dist * 0.72);
    camera.lookAt(center);
    renderer.render(scene, camera);
    const url = renderer.domElement.toDataURL('image/png');
    window._thumbCache[typeId] = url;
    imgEl.src = url;
    scene.remove(meshObj);
  };

  const mesh = spec.buildMesh(function (loadedGroup) {
    captureShot(loadedGroup);
  });
  captureShot(mesh);
};

// ตัวช่วยสร้าง Definition อุปกรณ์มาตรฐานพร้อมโมเดล .glb
function makeGlbSpec(cfg) {
  return {
    id: cfg.id,
    name: cfg.name,
    category: cfg.category,
    desc: cfg.desc,
    defaultProps: cfg.defaultProps || {},
    propSchema: cfg.propSchema || [],
    pins: cfg.pins || [
      { id: 'VCC', label: 'VCC', x: -0.35, y: 0.22, z: 0.8 },
      { id: 'SIG', label: 'SIG / OUT', x: 0, y: 0.22, z: 0.8 },
      { id: 'GND', label: 'GND', x: 0.35, y: 0.22, z: 0.8 }
    ],
    buildMesh: function (onLoadedCallback) {
      const group = new THREE.Group();
      const w = cfg.boxW || 1.6;
      const d = cfg.boxD || 1.8;
      const fallback = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.16, d),
        new THREE.MeshStandardMaterial({ color: cfg.color || 0x1e3a8a })
      );
      fallback.position.y = 0.14;
      window.loadGlbIntoGroup(
        group,
        'models/' + cfg.file + '.glb',
        cfg.span || Math.max(w, d),
        fallback,
        cfg.rotY || 0,
        function (model) {
          if (typeof cfg.onModelLoaded === 'function') cfg.onModelLoaded(model, group);
          if (typeof onLoadedCallback === 'function') onLoadedCallback(group);
        }
      );
      if (typeof cfg.decorate === 'function') {
        cfg.decorate(group);
      }
      return group;
    }
  };
}

function setupEsp32BuiltinLed(model, group) {
  model.updateMatrixWorld(true);
  group.updateMatrixWorld(true);

  const ledPosition = new THREE.Vector3(0.247, 0, 0.622);
  let target = null;
  let targetMaterial = null;
  let bestDistance = Infinity;

  model.traverse(function (child) {
    if (!child.isMesh || !child.material) return;

    const bounds = new THREE.Box3().setFromObject(child);
    const center = group.worldToLocal(bounds.getCenter(new THREE.Vector3()));
    const distance = Math.hypot(center.x - ledPosition.x, center.z - ledPosition.z);
    if (distance > 0.025 || distance >= bestDistance) return;

    const materials = Array.isArray(child.material) ? child.material : [child.material];
    const material = materials.find(function (mat) {
      return mat.color && mat.roughness >= 0.45 && mat.metalness < 0.1 &&
        Math.min(mat.color.r, mat.color.g, mat.color.b) > 0.4;
    });
    if (!material) return;

    target = child;
    targetMaterial = material;
    bestDistance = distance;
  });

  if (!target || !targetMaterial) {
    console.warn('ไม่พบ Mesh ของ SMD LED บนโมเดล ESP32');
    return;
  }

  const materialClone = targetMaterial.clone();
  materialClone.emissive.setHex(0xff1e1e);
  materialClone.emissiveIntensity = 0;
  if (Array.isArray(target.material)) {
    target.material = target.material.map(function (material) {
      return material === targetMaterial ? materialClone : material;
    });
  } else {
    target.material = materialClone;
  }

  group.userData._ledMesh = target;
  group.userData.onboardLedMat = materialClone;
  if (typeof window.enhanceOnboardLed === 'function') {
    window.enhanceOnboardLed(group, 'esp32');
  } else {
    console.warn('ESP32 LED controller is unavailable');
  }
}

window.LAB_COMPONENTS = {
  // ══════════════════════════════════════════════════════════
  // 1. บอร์ดไมโครคอนโทรลเลอร์ (5 รุ่น)
  // ══════════════════════════════════════════════════════════
  esp32: makeGlbSpec({
    id: 'esp32', file: 'esp32', name: 'ESP32 DevKit V1',
    category: 'บอร์ดไมโครคอนโทรลเลอร์', desc: 'บอร์ด Wi-Fi + Bluetooth 30 ขา ระดับลอจิก 3.3V',
    span: 4.35, boxW: 2.35, boxD: 4.2, color: 0x1e293b,
    defaultProps: { powerOn: true, logicV: 3.3 },
    propSchema: [{ key: 'powerOn', label: 'เปิดจ่ายไฟบอร์ด (USB 5V)', type: 'checkbox' }],
    onModelLoaded: function (model, group) {
      setupEsp32BuiltinLed(model, group);
    },
    pins: [
      { id: '3V3', label: '3V3 (3.3V)', x: 1.357, y: 0.765, z: -1.02, voltage: 3.3 },
      { id: 'GND1', label: 'GND', x: 1.15, y: 0.765, z: -1.02, voltage: 0 },
      { id: 'D15', label: 'D15', x: 0.942, y: 0.765, z: -1.02 },
      { id: 'D2', label: 'D2 (LED)', x: 0.735, y: 0.765, z: -1.02 },
      { id: 'D4', label: 'D4', x: 0.528, y: 0.765, z: -1.02 },
      { id: 'RX2', label: 'RX2 (GPIO16)', x: 0.321, y: 0.765, z: -1.02 },
      { id: 'TX2', label: 'TX2 (GPIO17)', x: 0.113, y: 0.765, z: -1.02 },
      { id: 'D5', label: 'D5', x: -0.094, y: 0.765, z: -1.02 },
      { id: 'D18', label: 'D18', x: -0.301, y: 0.765, z: -1.02 },
      { id: 'D19', label: 'D19', x: -0.509, y: 0.765, z: -1.02 },
      { id: 'D21', label: 'D21 (SDA)', x: -0.716, y: 0.765, z: -1.02 },
      { id: 'RX0', label: 'RX0', x: -0.923, y: 0.765, z: -1.02 },
      { id: 'TX0', label: 'TX0', x: -1.13, y: 0.765, z: -1.02 },
      { id: 'D22', label: 'D22 (SCL)', x: -1.338, y: 0.765, z: -1.02 },
      { id: 'D23', label: 'D23', x: -1.545, y: 0.765, z: -1.02 },
      { id: 'VIN', label: 'VIN (5V)', x: 1.357, y: 0.765, z: 1.02, voltage: 5 },
      { id: 'GND2', label: 'GND', x: 1.15, y: 0.765, z: 1.02, voltage: 0 },
      { id: 'D13', label: 'D13', x: 0.942, y: 0.765, z: 1.02 },
      { id: 'D12', label: 'D12', x: 0.735, y: 0.765, z: 1.02 },
      { id: 'D14', label: 'D14', x: 0.528, y: 0.765, z: 1.02 },
      { id: 'D27', label: 'D27', x: 0.321, y: 0.765, z: 1.02 },
      { id: 'D26', label: 'D26', x: 0.113, y: 0.765, z: 1.02 },
      { id: 'D25', label: 'D25', x: -0.094, y: 0.765, z: 1.02 },
      { id: 'D33', label: 'D33', x: -0.301, y: 0.765, z: 1.02 },
      { id: 'D32', label: 'D32', x: -0.509, y: 0.765, z: 1.02 },
      { id: 'D35', label: 'D35 (ADC)', x: -0.716, y: 0.765, z: 1.02 },
      { id: 'D34', label: 'D34 (ADC)', x: -0.923, y: 0.765, z: 1.02 },
      { id: 'VN', label: 'VN (GPIO39)', x: -1.13, y: 0.765, z: 1.02 },
      { id: 'VP', label: 'VP (GPIO36)', x: -1.338, y: 0.765, z: 1.02 },
      { id: 'EN', label: 'EN (Reset)', x: -1.545, y: 0.765, z: 1.02 }
    ]
  }),

  uno: makeGlbSpec({
    id: 'uno', file: 'uno', name: 'Arduino Uno R3',
    category: 'บอร์ดไมโครคอนโทรลเลอร์', desc: 'บอร์ดมาตรฐาน ATmega328P ระดับลอจิก 5V',
    span: 4.9, boxW: 4.8, boxD: 3.5, color: 0x0284c7,
    defaultProps: { powerOn: true },
    propSchema: [{ key: 'powerOn', label: 'เปิดจ่ายไฟบอร์ด (5V)', type: 'checkbox' }],
    decorate: function (group) {
      const ledMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0x000000 });
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.05, 0.12), ledMat);
      led.position.set(-0.46, 0.38, -0.78);
      group.add(led);
      group.userData.onboardLedMat = ledMat;
      group.userData._ledMesh = led;
    },
    onModelLoaded: function (model, group) {
      snapLedMeshToSurface(group, model, group.userData._ledMesh, 0.025);
    },
    pins: [
      { id: 'SCL', label: 'SCL', x: -0.807, y: 0.815, z: -1.582 },
      { id: 'SDA', label: 'SDA', x: -0.635, y: 0.815, z: -1.581 },
      { id: 'AREF', label: 'AREF', x: -0.464, y: 0.815, z: -1.58 },
      { id: 'GND3', label: 'GND', x: -0.292, y: 0.815, z: -1.579, voltage: 0 },
      { id: 'D13', label: 'D13 (LED)', x: -0.121, y: 0.815, z: -1.578 },
      { id: 'D12', label: 'D12', x: 0.051, y: 0.815, z: -1.577 },
      { id: 'D11', label: 'D11 (PWM)', x: 0.222, y: 0.815, z: -1.576 },
      { id: 'D10', label: 'D10 (PWM)', x: 0.394, y: 0.815, z: -1.575 },
      { id: 'D9', label: 'D9 (PWM)', x: 0.565, y: 0.815, z: -1.574 },
      { id: 'D8', label: 'D8', x: 0.737, y: 0.815, z: -1.574 },
      { id: 'D7', label: 'D7', x: 0.908, y: 0.815, z: -1.573 },
      { id: 'D6', label: 'D6 (PWM)', x: 1.08, y: 0.815, z: -1.572 },
      { id: 'D5', label: 'D5 (PWM)', x: 1.251, y: 0.815, z: -1.571 },
      { id: 'D4', label: 'D4', x: 1.423, y: 0.815, z: -1.57 },
      { id: 'D3', label: 'D3 (PWM)', x: 1.594, y: 0.815, z: -1.569 },
      { id: 'D2', label: 'D2', x: 1.766, y: 0.815, z: -1.568 },
      { id: 'D1', label: 'D1 (TX)', x: 1.937, y: 0.815, z: -1.567 },
      { id: 'D0', label: 'D0 (RX)', x: 2.109, y: 0.815, z: -1.566 },
      { id: 'RESET', label: 'RESET', x: -0.208, y: 0.815, z: 1.576 },
      { id: '3V3', label: '3.3V', x: 0.006, y: 0.815, z: 1.578, voltage: 3.3 },
      { id: '5V', label: '5V', x: 0.219, y: 0.815, z: 1.58, voltage: 5 },
      { id: 'GND1', label: 'GND', x: 0.433, y: 0.815, z: 1.581, voltage: 0 },
      { id: 'GND2', label: 'GND', x: 0.647, y: 0.815, z: 1.583, voltage: 0 },
      { id: 'VIN', label: 'VIN', x: 0.86, y: 0.815, z: 1.585 },
      { id: 'A0', label: 'A0', x: 1.074, y: 0.815, z: 1.587 },
      { id: 'A1', label: 'A1', x: 1.287, y: 0.815, z: 1.589 },
      { id: 'A2', label: 'A2', x: 1.501, y: 0.815, z: 1.591 },
      { id: 'A3', label: 'A3', x: 1.715, y: 0.815, z: 1.592 },
      { id: 'A4', label: 'A4 (SDA)', x: 1.928, y: 0.815, z: 1.594 },
      { id: 'A5', label: 'A5 (SCL)', x: 2.142, y: 0.815, z: 1.596 }
    ]
  }),

  nano: makeGlbSpec({
    id: 'nano', file: 'nano', name: 'Arduino Nano',
    category: 'บอร์ดไมโครคอนโทรลเลอร์', desc: 'บอร์ดขนาดกะทัดรัด 30 ขา ATmega328P',
    span: 3.65, boxW: 3.6, boxD: 1.5, color: 0x0284c7,
    defaultProps: { powerOn: true },
    propSchema: [{ key: 'powerOn', label: 'เปิดจ่ายไฟบอร์ด (5V)', type: 'checkbox' }],
    decorate: function (group) {
      const ledMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0x000000 });
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.10), ledMat);
      led.position.set(0.35, 0.34, 0.22);
      group.add(led);
      group.userData.onboardLedMat = ledMat;
      group.userData._ledMesh = led;
    },
    onModelLoaded: function (model, group) {
      snapLedMeshToSurface(group, model, group.userData._ledMesh, 0.025);
    },
    pins: [
      { id: 'TX1', label: 'TX1 (D1)', x: -1.39, y: 0.56, z: -0.613 },
      { id: 'RX0', label: 'RX0 (D0)', x: -1.182, y: 0.56, z: -0.613 },
      { id: 'RST1', label: 'RST', x: -0.974, y: 0.56, z: -0.613 },
      { id: 'GND1', label: 'GND', x: -0.766, y: 0.56, z: -0.613, voltage: 0 },
      { id: 'D2', label: 'D2', x: -0.559, y: 0.56, z: -0.613 },
      { id: 'D3', label: 'D3 (PWM)', x: -0.351, y: 0.56, z: -0.613 },
      { id: 'D4', label: 'D4', x: -0.143, y: 0.56, z: -0.613 },
      { id: 'D5', label: 'D5 (PWM)', x: 0.065, y: 0.56, z: -0.613 },
      { id: 'D6', label: 'D6 (PWM)', x: 0.273, y: 0.56, z: -0.613 },
      { id: 'D7', label: 'D7', x: 0.481, y: 0.56, z: -0.613 },
      { id: 'D8', label: 'D8', x: 0.689, y: 0.56, z: -0.613 },
      { id: 'D9', label: 'D9 (PWM)', x: 0.896, y: 0.56, z: -0.613 },
      { id: 'D10', label: 'D10 (PWM)', x: 1.104, y: 0.56, z: -0.613 },
      { id: 'D11', label: 'D11 (MOSI)', x: 1.312, y: 0.56, z: -0.613 },
      { id: 'D12', label: 'D12 (MISO)', x: 1.52, y: 0.56, z: -0.613 },
      { id: 'VIN', label: 'VIN', x: -1.39, y: 0.56, z: 0.623, voltage: 5 },
      { id: 'GND2', label: 'GND', x: -1.182, y: 0.56, z: 0.623, voltage: 0 },
      { id: 'RST2', label: 'RST', x: -0.974, y: 0.56, z: 0.623 },
      { id: '5V', label: '5V', x: -0.766, y: 0.56, z: 0.623, voltage: 5 },
      { id: 'A7', label: 'A7 (ADC)', x: -0.559, y: 0.56, z: 0.623 },
      { id: 'A6', label: 'A6 (ADC)', x: -0.351, y: 0.56, z: 0.623 },
      { id: 'A5', label: 'A5 (SCL)', x: -0.143, y: 0.56, z: 0.623 },
      { id: 'A4', label: 'A4 (SDA)', x: 0.065, y: 0.56, z: 0.623 },
      { id: 'A3', label: 'A3', x: 0.273, y: 0.56, z: 0.623 },
      { id: 'A2', label: 'A2', x: 0.481, y: 0.56, z: 0.623 },
      { id: 'A1', label: 'A1', x: 0.689, y: 0.56, z: 0.623 },
      { id: 'A0', label: 'A0', x: 0.896, y: 0.56, z: 0.623 },
      { id: 'REF', label: 'AREF', x: 1.104, y: 0.56, z: 0.623 },
      { id: '3V3', label: '3V3', x: 1.312, y: 0.56, z: 0.623, voltage: 3.3 },
      { id: 'D13', label: 'D13 (LED)', x: 1.52, y: 0.56, z: 0.623 }
    ]
  }),

  mega: makeGlbSpec({
    id: 'mega', file: 'mega', name: 'Arduino Mega 2560 R3',
    category: 'บอร์ดไมโครคอนโทรลเลอร์', desc: 'บอร์ดรุ่นใหญ่ 54 ขา I/O สำหรับโปรเจกต์ขนาดใหญ่',
    span: 6.5, boxW: 6.5, boxD: 3.5, color: 0x0369a1,
    defaultProps: { powerOn: true },
    propSchema: [{ key: 'powerOn', label: 'เปิดจ่ายไฟบอร์ด (5V)', type: 'checkbox' }],
    decorate: function (group) {
      const ledMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0x000000 });
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.05, 0.12), ledMat);
      led.position.set(-0.92, 0.38, -0.78);
      group.add(led);
      group.userData.onboardLedMat = ledMat;
      group.userData._ledMesh = led;
    },
    onModelLoaded: function (model, group) {
      snapLedMeshToSurface(group, model, group.userData._ledMesh, 0.025);
    },
    pins: [
      { id: 'SCL', label: 'SCL', x: -1.759, y: 0.815, z: -1.473 },
      { id: 'SDA', label: 'SDA', x: -1.606, y: 0.815, z: -1.473 },
      { id: 'AREF', label: 'AREF', x: -1.454, y: 0.815, z: -1.473 },
      { id: 'GND_T', label: 'GND', x: -1.301, y: 0.815, z: -1.473, voltage: 0 },
      { id: 'D13', label: 'D13', x: -1.148, y: 0.815, z: -1.473 },
      { id: 'D12', label: 'D12', x: -0.996, y: 0.815, z: -1.473 },
      { id: 'D11', label: 'D11', x: -0.843, y: 0.815, z: -1.473 },
      { id: 'D10', label: 'D10', x: -0.69, y: 0.815, z: -1.473 },
      { id: 'D9', label: 'D9', x: -0.538, y: 0.815, z: -1.473 },
      { id: 'D8', label: 'D8', x: -0.385, y: 0.815, z: -1.473 },
      { id: 'D7', label: 'D7', x: -0.141, y: 0.815, z: -1.473 },
      { id: 'D6', label: 'D6', x: 0.012, y: 0.815, z: -1.473 },
      { id: 'D5', label: 'D5', x: 0.164, y: 0.815, z: -1.473 },
      { id: 'D4', label: 'D4', x: 0.317, y: 0.815, z: -1.473 },
      { id: 'D3', label: 'D3', x: 0.47, y: 0.815, z: -1.473 },
      { id: 'D2', label: 'D2', x: 0.622, y: 0.815, z: -1.473 },
      { id: 'D1', label: 'D1/TX0', x: 0.775, y: 0.815, z: -1.473 },
      { id: 'D0', label: 'D0/RX0', x: 0.928, y: 0.815, z: -1.473 },
      { id: 'D14', label: 'D14/TX3', x: 1.233, y: 0.815, z: -1.473 },
      { id: 'D15', label: 'D15/RX3', x: 1.385, y: 0.815, z: -1.473 },
      { id: 'D16', label: 'D16/TX2', x: 1.538, y: 0.815, z: -1.473 },
      { id: 'D17', label: 'D17/RX2', x: 1.691, y: 0.815, z: -1.473 },
      { id: 'D18', label: 'D18/TX1', x: 1.843, y: 0.815, z: -1.473 },
      { id: 'D19', label: 'D19/RX1', x: 1.996, y: 0.815, z: -1.473 },
      { id: 'D20', label: 'D20/SDA', x: 2.149, y: 0.815, z: -1.473 },
      { id: 'D21', label: 'D21/SCL', x: 2.301, y: 0.815, z: -1.473 },
      { id: 'IOREF', label: 'IOREF', x: -1.041, y: 0.815, z: 1.465 },
      { id: 'RESET', label: 'RESET', x: -0.884, y: 0.815, z: 1.465 },
      { id: '3V3', label: '3.3V', x: -0.728, y: 0.815, z: 1.465, voltage: 3.3 },
      { id: '5V_B', label: '5V', x: -0.571, y: 0.815, z: 1.465, voltage: 5 },
      { id: 'GND_B1', label: 'GND', x: -0.414, y: 0.815, z: 1.465, voltage: 0 },
      { id: 'GND_B2', label: 'GND', x: -0.258, y: 0.815, z: 1.465, voltage: 0 },
      { id: 'VIN', label: 'VIN', x: -0.101, y: 0.815, z: 1.465 },
      { id: 'A0', label: 'A0', x: 0.164, y: 0.815, z: 1.465 },
      { id: 'A1', label: 'A1', x: 0.323, y: 0.815, z: 1.465 },
      { id: 'A2', label: 'A2', x: 0.477, y: 0.815, z: 1.465 },
      { id: 'A3', label: 'A3', x: 0.64, y: 0.815, z: 1.465 },
      { id: 'A4', label: 'A4', x: 0.785, y: 0.815, z: 1.465 },
      { id: 'A5', label: 'A5', x: 0.949, y: 0.815, z: 1.465 },
      { id: 'A6', label: 'A6', x: 1.11, y: 0.815, z: 1.465 },
      { id: 'A7', label: 'A7', x: 1.276, y: 0.815, z: 1.465 },
      { id: 'A8', label: 'A8', x: 1.549, y: 0.815, z: 1.465 },
      { id: 'A9', label: 'A9', x: 1.716, y: 0.815, z: 1.465 },
      { id: 'A10', label: 'A10', x: 1.888, y: 0.815, z: 1.465 },
      { id: 'A11', label: 'A11', x: 2.032, y: 0.815, z: 1.465 },
      { id: 'A12', label: 'A12', x: 2.195, y: 0.815, z: 1.465 },
      { id: 'A13', label: 'A13', x: 2.348, y: 0.815, z: 1.465 },
      { id: 'A14', label: 'A14', x: 2.501, y: 0.815, z: 1.465 },
      { id: 'A15', label: 'A15', x: 2.654, y: 0.815, z: 1.465 },
      { id: '5V_R1', label: '5V', x: 2.82, y: 0.815, z: -1.181, voltage: 5 },
      { id: 'D22', label: 'D22', x: 2.82, y: 0.815, z: -1.035 },
      { id: 'D24', label: 'D24', x: 2.82, y: 0.815, z: -0.89 },
      { id: 'D26', label: 'D26', x: 2.82, y: 0.815, z: -0.744 },
      { id: 'D28', label: 'D28', x: 2.82, y: 0.815, z: -0.598 },
      { id: 'D30', label: 'D30', x: 2.82, y: 0.815, z: -0.452 },
      { id: 'D32', label: 'D32', x: 2.82, y: 0.815, z: -0.306 },
      { id: 'D34', label: 'D34', x: 2.82, y: 0.815, z: -0.16 },
      { id: 'D36', label: 'D36', x: 2.82, y: 0.815, z: -0.015 },
      { id: 'D38', label: 'D38', x: 2.82, y: 0.815, z: 0.131 },
      { id: 'D40', label: 'D40', x: 2.82, y: 0.815, z: 0.277 },
      { id: 'D42', label: 'D42', x: 2.82, y: 0.815, z: 0.423 },
      { id: 'D44', label: 'D44', x: 2.82, y: 0.815, z: 0.569 },
      { id: 'D46', label: 'D46', x: 2.82, y: 0.815, z: 0.715 },
      { id: 'D48', label: 'D48', x: 2.82, y: 0.815, z: 0.86 },
      { id: 'D50', label: 'D50', x: 2.82, y: 0.815, z: 1.006 },
      { id: 'D52', label: 'D52', x: 2.82, y: 0.815, z: 1.152 },
      { id: 'GND_R1', label: 'GND', x: 2.82, y: 0.815, z: 1.298, voltage: 0 },
      { id: '5V_R2', label: '5V', x: 2.973, y: 0.815, z: -1.181, voltage: 5 },
      { id: 'D23', label: 'D23', x: 2.973, y: 0.815, z: -1.035 },
      { id: 'D25', label: 'D25', x: 2.973, y: 0.815, z: -0.89 },
      { id: 'D27', label: 'D27', x: 2.973, y: 0.815, z: -0.744 },
      { id: 'D29', label: 'D29', x: 2.973, y: 0.815, z: -0.598 },
      { id: 'D31', label: 'D31', x: 2.973, y: 0.815, z: -0.452 },
      { id: 'D33', label: 'D33', x: 2.973, y: 0.815, z: -0.306 },
      { id: 'D35', label: 'D35', x: 2.973, y: 0.815, z: -0.16 },
      { id: 'D37', label: 'D37', x: 2.973, y: 0.815, z: -0.015 },
      { id: 'D39', label: 'D39', x: 2.973, y: 0.815, z: 0.131 },
      { id: 'D41', label: 'D41', x: 2.973, y: 0.815, z: 0.277 },
      { id: 'D43', label: 'D43', x: 2.973, y: 0.815, z: 0.423 },
      { id: 'D45', label: 'D45', x: 2.973, y: 0.815, z: 0.569 },
      { id: 'D47', label: 'D47', x: 2.973, y: 0.815, z: 0.715 },
      { id: 'D49', label: 'D49', x: 2.973, y: 0.815, z: 0.86 },
      { id: 'D51', label: 'D51', x: 2.973, y: 0.815, z: 1.006 },
      { id: 'D53', label: 'D53', x: 2.973, y: 0.815, z: 1.152 },
      { id: 'GND_R2', label: 'GND', x: 2.973, y: 0.815, z: 1.298, voltage: 0 }
    ]
  }),

  nodemcu: makeGlbSpec({
    id: 'nodemcu', file: 'nodemcu', name: 'NodeMCU (ESP8266)',
    category: 'บอร์ดไมโครคอนโทรลเลอร์', desc: 'บอร์ด Wi-Fi 30 ขา ระดับลอจิก 3.3V',
    span: 4.35, boxW: 4.2, boxD: 2.3, color: 0x0f172a,
    defaultProps: { powerOn: true },
    propSchema: [{ key: 'powerOn', label: 'เปิดจ่ายไฟบอร์ด (3.3V)', type: 'checkbox' }],
    decorate: function (group) {
      const ledMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, emissive: 0x000000 });
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, 0.11), ledMat);
      led.position.set(-0.95, 0.34, -0.42);
      group.add(led);
      group.userData.onboardLedMat = ledMat;
      group.userData._ledMesh = led;
    },
    onModelLoaded: function (model, group) {
      snapLedMeshToSurface(group, model, group.userData._ledMesh, 0.025);
    },
    pins: [
      { id: 'D0', label: 'D0 (GPIO16)', x: -1.61, y: 0.56, z: -1 },
      { id: 'D1', label: 'D1 (SCL)', x: -1.386, y: 0.56, z: -1 },
      { id: 'D2', label: 'D2 (SDA)', x: -1.163, y: 0.56, z: -1 },
      { id: 'D3', label: 'D3 (GPIO0)', x: -0.939, y: 0.56, z: -1 },
      { id: 'D4', label: 'D4 (LED)', x: -0.716, y: 0.56, z: -1 },
      { id: '3V3_2', label: '3V3 (3.3V)', x: -0.492, y: 0.56, z: -1, voltage: 3.3 },
      { id: 'GND3', label: 'GND', x: -0.269, y: 0.56, z: -1, voltage: 0 },
      { id: 'D5', label: 'D5 (SCK)', x: -0.045, y: 0.56, z: -1 },
      { id: 'D6', label: 'D6 (MISO)', x: 0.179, y: 0.56, z: -1 },
      { id: 'D7', label: 'D7 (MOSI)', x: 0.402, y: 0.56, z: -1 },
      { id: 'D8', label: 'D8 (CS)', x: 0.626, y: 0.56, z: -1 },
      { id: 'RX', label: 'RX (GPIO3)', x: 0.849, y: 0.56, z: -1 },
      { id: 'TX', label: 'TX (GPIO1)', x: 1.073, y: 0.56, z: -1 },
      { id: 'GND4', label: 'GND', x: 1.296, y: 0.56, z: -1, voltage: 0 },
      { id: '3V3_3', label: '3V3 (3.3V)', x: 1.52, y: 0.56, z: -1, voltage: 3.3 },
      { id: 'A0', label: 'A0 (ADC)', x: -1.6, y: 0.56, z: 1 },
      { id: 'RSV1', label: 'RSV', x: -1.378, y: 0.56, z: 1 },
      { id: 'RSV2', label: 'RSV', x: -1.156, y: 0.56, z: 1 },
      { id: 'SD3', label: 'SD3 (GPIO10)', x: -0.934, y: 0.56, z: 1 },
      { id: 'SD2', label: 'SD2 (GPIO9)', x: -0.711, y: 0.56, z: 1 },
      { id: 'SD1', label: 'SD1 (MOSI)', x: -0.489, y: 0.56, z: 1 },
      { id: 'CMD', label: 'CMD (CS)', x: -0.267, y: 0.56, z: 1 },
      { id: 'SD0', label: 'SD0 (MISO)', x: -0.045, y: 0.56, z: 1 },
      { id: 'CLK', label: 'CLK (SCLK)', x: 0.177, y: 0.56, z: 1 },
      { id: 'GND1', label: 'GND', x: 0.399, y: 0.56, z: 1, voltage: 0 },
      { id: '3V3_1', label: '3V3 (3.3V)', x: 0.621, y: 0.56, z: 1, voltage: 3.3 },
      { id: 'EN', label: 'EN', x: 0.844, y: 0.56, z: 1 },
      { id: 'RST', label: 'RST', x: 1.066, y: 0.56, z: 1 },
      { id: 'GND2', label: 'GND', x: 1.288, y: 0.56, z: 1, voltage: 0 },
      { id: 'VIN', label: 'VIN (5V)', x: 1.51, y: 0.56, z: 1, voltage: 5 }
    ]
  }),

  // ══════════════════════════════════════════════════════════
  // 2. อินพุต / ควบคุม (5 ชิ้น)
  // ══════════════════════════════════════════════════════════
  button: makeGlbSpec({
    id: 'button', file: 'button', name: 'โมดูลปุ่มกด (Push Button)',
    category: 'อินพุต / ควบคุม', desc: 'สวิตช์กดติดปล่อยดับ (ปรับสถานะกด/ปล่อยได้)',
    span: 1.7,
    defaultProps: { pressed: false },
    propSchema: [{ key: 'pressed', label: 'กดปุ่มค้างไว้ (Active LOW)', type: 'checkbox' }],
    pins: [
      { id: 'VCC', label: 'VCC', x: -0.141, y: 0.746, z: 0.582 },
      { id: 'SIG', label: 'OUT (Signal)', x: 0.019, y: 0.746, z: 0.579 },
      { id: 'GND', label: 'GND', x: 0.18, y: 0.746, z: 0.576 }
    ]
  }),

  pot: makeGlbSpec({
    id: 'pot', file: 'pot', name: 'โมดูลปรับค่า 10 kΩ',
    category: 'อินพุต / ควบคุม', desc: 'Potentiometer หมุนปรับค่าแรงดัน Analog 0 – 3.3V',
    span: 1.8,
    defaultProps: { value: 512 },
    propSchema: [{ key: 'value', label: 'ค่าสัญญาณ Analog (0–1023)', type: 'range', min: 0, max: 1023, step: 1, unit: '' }],
    pins: [
      { id: 'GND', label: 'GND', x: -0.14, y: 0.732, z: 0.617 },
      { id: 'SIG', label: 'OUT (Analog)', x: 0.008, y: 0.732, z: 0.624 },
      { id: 'VCC', label: 'VCC', x: 0.18, y: 0.732, z: 0.631 }
    ]
  }),

  joystick: makeGlbSpec({
    id: 'joystick', file: 'joystick', name: 'Analog Joystick',
    category: 'อินพุต / ควบคุม', desc: 'จอยสติ๊ก 2 แกน 10kΩ + ปุ่มกด (VRX, VRY, SW)',
    span: 2.1,
    defaultProps: { xVal: 512, yVal: 512, swPressed: false },
    propSchema: [
      { key: 'xVal', label: 'แกน X (VRX: 0–1023)', type: 'range', min: 0, max: 1023, step: 1, unit: '' },
      { key: 'yVal', label: 'แกน Y (VRY: 0–1023)', type: 'range', min: 0, max: 1023, step: 1, unit: '' },
      { key: 'swPressed', label: 'กดปุ่มตรงกลาง (SW)', type: 'checkbox' }
    ],
    pins: [
      { id: 'VCC', label: 'VCC', x: -0.294, y: 0.56, z: 0.874 },
      { id: 'VRY', label: 'VERT (VRY)', x: -0.138, y: 0.56, z: 0.867 },
      { id: 'VRX', label: 'HORZ (VRX)', x: 0.019, y: 0.56, z: 0.861 },
      { id: 'SW', label: 'SEL (SW)', x: 0.175, y: 0.56, z: 0.855 },
      { id: 'GND', label: 'GND', x: 0.331, y: 0.56, z: 0.848 }
    ]
  }),

  keypad: makeGlbSpec({
    id: 'keypad', file: 'keypad', name: 'Keypad 4×4',
    category: 'อินพุต / ควบคุม', desc: 'แป้นกดเมทริกซ์ 16 ปุ่ม (R1–R4, C1–C4)',
    span: 3.4,
    defaultProps: { lastKey: '1' },
    propSchema: [{ key: 'lastKey', label: 'จำลองการกดปุ่ม', type: 'select', options: ['1','2','3','A','4','5','6','B','7','8','9','C','*','0','#','D'] }],
    pins: [
      { id: 'R1', label: 'R1', x: -0.339, y: 0.3085, z: 1.583 },
      { id: 'R2', label: 'R2', x: -0.239, y: 0.3085, z: 1.582 },
      { id: 'R3', label: 'R3', x: -0.138, y: 0.3085, z: 1.582 },
      { id: 'R4', label: 'R4', x: -0.038, y: 0.3085, z: 1.581 },
      { id: 'C1', label: 'C1', x: 0.063, y: 0.3085, z: 1.58 },
      { id: 'C2', label: 'C2', x: 0.163, y: 0.3085, z: 1.579 },
      { id: 'C3', label: 'C3', x: 0.264, y: 0.3085, z: 1.579 },
      { id: 'C4', label: 'C4', x: 0.364, y: 0.3085, z: 1.578 }
    ]
  }),

  slidepot: makeGlbSpec({
    id: 'slidepot', file: 'slidepot', name: 'Slide Potentiometer',
    category: 'อินพุต / ควบคุม', desc: 'โพเทนชิโอมิเตอร์แบบเลื่อน 10kΩ ส่งสัญญาณ Analog',
    span: 3.1,
    defaultProps: { value: 512 },
    propSchema: [{ key: 'value', label: 'ตำแหน่งเลื่อน (0–1023)', type: 'range', min: 0, max: 1023, step: 1, unit: '' }],
    pins: [
      { id: 'VCC', label: 'VCC', x: -0.095, y: 0.356, z: 0.26 },
      { id: 'SIG', label: 'OUT', x: 0.008, y: 0.356, z: 0.26 },
      { id: 'GND', label: 'GND', x: 0.111, y: 0.356, z: 0.26 }
    ]
  }),

  // ══════════════════════════════════════════════════════════
  // 3. เซนเซอร์ (19 ชิ้น)
  // ══════════════════════════════════════════════════════════
  ultrasonic: makeGlbSpec({
    id: 'ultrasonic', file: 'ultrasonic', name: 'เซนเซอร์ HC-SR04',
    category: 'เซนเซอร์', desc: 'วัดระยะทางคลื่นอัลตราโซนิก 2 – 400 cm',
    span: 2.8,
    defaultProps: { distance: 45 },
    propSchema: [{ key: 'distance', label: 'ระยะวัตถุ (cm)', type: 'range', min: 2, max: 400, step: 1, unit: ' cm' }],
    pins: [
      { id: 'VCC', label: 'VCC', x: -0.223, y: 0.629, z: 0.499 },
      { id: 'TRIG', label: 'TRIG', x: -0.063, y: 0.629, z: 0.496 },
      { id: 'ECHO', label: 'ECHO', x: 0.097, y: 0.629, z: 0.492 },
      { id: 'GND', label: 'GND', x: 0.257, y: 0.629, z: 0.489 }
    ]
  }),

  dht11: makeGlbSpec({
    id: 'dht11', file: 'dht11', name: 'เซนเซอร์ DHT11',
    category: 'เซนเซอร์', desc: 'วัดอุณหภูมิ (0–50°C) และความชื้นสัมพัทธ์',
    span: 2.1,
    defaultProps: { temp: 28, hum: 62 },
    propSchema: [
      { key: 'temp', label: 'อุณหภูมิ (°C)', type: 'range', min: 0, max: 50, step: 1, unit: ' °C' },
      { key: 'hum', label: 'ความชื้น (%)', type: 'range', min: 20, max: 90, step: 1, unit: ' %' }
    ],
    pins: [
      { id: 'VCC', label: 'VCC (+)', x: -0.184, y: 0.719667, z: 0.916 },
      { id: 'DATA', label: 'DATA (OUT)', x: -0.002, y: 0.719667, z: 0.916 },
      { id: 'GND', label: 'GND (-)', x: 0.181, y: 0.719667, z: 0.916 }
    ]
  }),

  dht22: makeGlbSpec({
    id: 'dht22', file: 'dht22', name: 'DHT22 Module (AM2302)',
    category: 'เซนเซอร์', desc: 'เซนเซอร์อุณหภูมิและความชื้นความแม่นยำสูง',
    span: 2.2,
    defaultProps: { temp: 26.5, hum: 58.0 },
    propSchema: [
      { key: 'temp', label: 'อุณหภูมิ (°C)', type: 'range', min: -20, max: 80, step: 0.5, unit: ' °C' },
      { key: 'hum', label: 'ความชื้น (%)', type: 'range', min: 0, max: 100, step: 1, unit: ' %' }
    ],
    pins: [
      { id: 'DATA', label: 'DAT (DATA)', x: -0.132, y: 0.495667, z: 0.977 },
      { id: 'VCC', label: 'VCC (+)', x: 0.001, y: 0.495667, z: 0.977 },
      { id: 'GND', label: 'GND (-)', x: 0.133, y: 0.495667, z: 0.977 }
    ]
  }),

  ldr: makeGlbSpec({
    id: 'ldr', file: 'ldr', name: 'โมดูลวัดแสง LDR',
    category: 'เซนเซอร์', desc: 'ตรวจจับความเข้มแสง (AO / DO)',
    span: 2.0,
    defaultProps: { lux: 650 },
    propSchema: [{ key: 'lux', label: 'ความสว่างแสง (Lux)', type: 'range', min: 0, max: 1023, step: 1, unit: '' }],
    pins: [
      { id: 'VCC', label: 'VCC', x: -0.884, y: 0.599667, z: -0.138 },
      { id: 'GND', label: 'GND', x: -0.886, y: 0.599667, z: 0.008 },
      { id: 'DO', label: 'OUT (DO/AO)', x: -0.886, y: 0.599667, z: 0.166 }
    ]
  }),

  soil: makeGlbSpec({
    id: 'soil', file: 'soil', name: 'Soil Moisture Sensor',
    category: 'เซนเซอร์', desc: 'เซนเซอร์วัดความชื้นในดิน (AO / DO)',
    span: 3.2,
    defaultProps: { moisture: 45 },
    propSchema: [{ key: 'moisture', label: 'ความชื้นในดิน (%)', type: 'range', min: 0, max: 100, step: 1, unit: ' %' }],
    pins: [
      { id: 'VCC', label: 'VCC', x: -1.49, y: 0.378, z: 0.165 },
      { id: 'GND', label: 'GND', x: -1.489, y: 0.378, z: 0.06 },
      { id: 'DO', label: 'DO', x: -1.488, y: 0.378, z: -0.046 },
      { id: 'AO', label: 'AO', x: -1.487, y: 0.378, z: -0.151 }
    ]
  }),

  ds1307: makeGlbSpec({
    id: 'ds1307', file: 'ds1307', name: 'DS1307 RTC Module',
    category: 'เซนเซอร์', desc: 'โมดูลฐานเวลาจริง Real-Time Clock (I2C)',
    span: 1.9,
    pins: [
      { id: 'GND', label: 'GND', x: 0.833, y: 0.3065, z: -0.149 },
      { id: 'VCC', label: 'VCC', x: 0.826, y: 0.3065, z: -0.043 },
      { id: 'SDA', label: 'SDA', x: 0.82, y: 0.3065, z: 0.062 },
      { id: 'SCL', label: 'SCL', x: 0.813, y: 0.3065, z: 0.168 }
    ]
  }),

  pir: makeGlbSpec({
    id: 'pir', file: 'pir', name: 'Motion Sensor (HC-SR501 PIR)',
    category: 'เซนเซอร์', desc: 'เซนเซอร์ตรวจจับความเคลื่อนไหวอินฟราเรด',
    span: 2.0,
    defaultProps: { motion: false },
    propSchema: [{ key: 'motion', label: 'ตรวจพบการเคลื่อนไหว (OUT=HIGH)', type: 'checkbox' }],
    pins: [
      { id: 'VCC', label: 'VCC (5V)', x: -0.139, y: 0.741667, z: 0.565 },
      { id: 'OUT', label: 'OUT (Signal)', x: 0.019, y: 0.741667, z: 0.575 },
      { id: 'GND', label: 'GND', x: 0.177, y: 0.741667, z: 0.585 }
    ]
  }),

  gas: makeGlbSpec({
    id: 'gas', file: 'gas', name: 'Gas Sensor Module (MQ-2)',
    category: 'เซนเซอร์', desc: 'ตรวจจับแก๊สไวไฟและควันไฟ',
    span: 2.1,
    defaultProps: { ppm: 120 },
    propSchema: [{ key: 'ppm', label: 'ความเข้มข้นแก๊ส (PPM)', type: 'range', min: 0, max: 1000, step: 10, unit: ' ppm' }],
    pins: [
      { id: 'VCC', label: 'VCC (5V)', x: -0.229, y: 0.6185, z: 0.468 },
      { id: 'GND', label: 'GND', x: -0.062, y: 0.6185, z: 0.469 },
      { id: 'DO', label: 'DO', x: 0.104, y: 0.6185, z: 0.469 },
      { id: 'AO', label: 'AO', x: 0.271, y: 0.6185, z: 0.47 }
    ]
  }),

  loadcell: makeGlbSpec({
    id: 'loadcell', file: 'loadcell', name: 'Load Cell + HX711',
    category: 'เซนเซอร์', desc: 'เซนเซอร์ชั่งน้ำหนัก 5kg พร้อมโมดูลขยายสัญญาณ',
    span: 3.4,
    defaultProps: { weight: 250 },
    propSchema: [{ key: 'weight', label: 'น้ำหนักที่ชั่ง (กรัม)', type: 'range', min: 0, max: 5000, step: 10, unit: ' g' }],
    pins: [
      { id: 'GND', label: 'GND', x: -1.56, y: 0.406, z: 0.655 },
      { id: 'DT', label: 'DT (DOUT)', x: -1.56, y: 0.406, z: 0.545 },
      { id: 'SCK', label: 'SCK (PD_SCK)', x: -1.56, y: 0.406, z: 0.436 },
      { id: 'VCC', label: 'VCC', x: -1.56, y: 0.406, z: 0.326 }
    ]
  }),

  ir: makeGlbSpec({
    id: 'ir', file: 'ir', name: 'IR Obstacle Sensor',
    category: 'เซนเซอร์', desc: 'เซนเซอร์ตรวจจับสิ่งกีดขวางด้วยแสงอินฟราเรด',
    span: 2.0,
    defaultProps: { detected: false },
    propSchema: [{ key: 'detected', label: 'ตรวจพบสิ่งกีดขวาง (OUT=LOW)', type: 'checkbox' }],
    pins: [
      { id: 'VCC', label: 'VCC', x: 0.909, y: 0.428, z: -0.105 },
      { id: 'GND', label: 'GND', x: 0.908, y: 0.428, z: 0.015 },
      { id: 'OUT', label: 'OUT', x: 0.906, y: 0.428, z: 0.135 }
    ]
  }),

  linetrack: makeGlbSpec({
    id: 'linetrack', file: 'linetrack', name: 'Line Track Sensor (TCRT5000)',
    category: 'เซนเซอร์', desc: 'เซนเซอร์ตรวจจับเส้นขาว-ดำสำหรับหุ่นยนต์เดินตามเส้น',
    span: 2.0,
    defaultProps: { onBlackLine: true },
    propSchema: [{ key: 'onBlackLine', label: 'อยู่บนเส้นสีดำ', type: 'checkbox' }],
    pins: [
      { id: 'VCC', label: 'VCC', x: 0.914, y: 0.4045, z: -0.166 },
      { id: 'GND', label: 'GND', x: 0.913, y: 0.4045, z: -0.045 },
      { id: 'DO', label: 'DO', x: 0.911, y: 0.4045, z: 0.076 },
      { id: 'AO', label: 'AO', x: 0.91, y: 0.4045, z: 0.197 }
    ]
  }),

  'mic-i2s': makeGlbSpec({
    id: 'mic-i2s', file: 'mic-i2s', name: 'INMP441 MEMS I2S Mic',
    category: 'เซนเซอร์', desc: 'ไมโครโฟนดิจิทัล I2S ความละเอียดสูง 3.3V',
    span: 1.5,
    pins: [
      { id: 'GND', label: 'GND', x: 0.246, y: 0.815, z: -0.44 },
      { id: 'VDD', label: 'VDD (3.3V)', x: -0.23, y: 0.588, z: -0.44 },
      { id: 'SD', label: 'SD (DOUT)', x: 0.237, y: 0.485, z: 0.498 },
      { id: 'WS', label: 'WS (LRCK)', x: -0.009, y: 0.616, z: 0.498 },
      { id: 'SCK', label: 'SCK (BCLK)', x: -0.219, y: 0.558, z: 0.498 },
      { id: 'LR', label: 'L/R', x: 0.023, y: 0.657, z: -0.44 }
    ]
  }),

  gps: makeGlbSpec({
    id: 'gps', file: 'gps', name: 'GPS Module (u-blox NEO-6M)',
    category: 'เซนเซอร์', desc: 'โมดูลรับสัญญาณพิกัดดาวเทียม GPS (UART)',
    span: 2.4,
    defaultProps: { lat: '13.7563', lng: '100.5018' },
    propSchema: [
      { key: 'lat', label: 'ละติจูด (Latitude)', type: 'text' },
      { key: 'lng', label: 'ลองจิจูด (Longitude)', type: 'text' }
    ],
    pins: [
      { id: 'VCC', label: 'VCC', x: -0.794, y: 0.3285, z: 0.696 },
      { id: 'RX', label: 'RX', x: -0.686, y: 0.3285, z: 0.698 },
      { id: 'TX', label: 'TX', x: -0.578, y: 0.3285, z: 0.701 },
      { id: 'GND', label: 'GND', x: -0.47, y: 0.3285, z: 0.703 }
    ]
  }),

  camera: makeGlbSpec({
    id: 'camera', file: 'camera', name: 'กล้อง OV7670 VGA',
    category: 'เซนเซอร์', desc: 'โมดูลกล้องถ่ายภาพ VGA 640×480',
    span: 2.2,
    pins: [
      { id: 'RESET', label: 'RESET', x: -0.42, y: 0.60, z: -0.65 },
      { id: 'PWDN', label: 'PWDN', x: -0.27, y: 0.60, z: -0.65 },
      { id: 'D1', label: 'D1', x: -0.42, y: 0.60, z: -0.50 },
      { id: 'D0', label: 'D0', x: -0.27, y: 0.60, z: -0.50 },
      { id: 'D3', label: 'D3', x: -0.42, y: 0.60, z: -0.35 },
      { id: 'D2', label: 'D2', x: -0.27, y: 0.60, z: -0.35 },
      { id: 'D5', label: 'D5', x: -0.42, y: 0.60, z: -0.20 },
      { id: 'D4', label: 'D4', x: -0.27, y: 0.60, z: -0.20 },
      { id: 'D7', label: 'D7', x: -0.42, y: 0.60, z: -0.05 },
      { id: 'D6', label: 'D6', x: -0.27, y: 0.60, z: -0.05 },
      { id: 'PCLK', label: 'PCLK', x: -0.42, y: 0.60, z: 0.10 },
      { id: 'MCLK', label: 'MCLK', x: -0.27, y: 0.60, z: 0.10 },
      { id: 'VS', label: 'VS', x: -0.42, y: 0.60, z: 0.25 },
      { id: 'HS', label: 'HS', x: -0.27, y: 0.60, z: 0.25 },
      { id: 'SCL', label: 'SCL', x: -0.42, y: 0.60, z: 0.40 },
      { id: 'SDA', label: 'SDA', x: -0.27, y: 0.60, z: 0.40 },
      { id: 'VCC', label: '3.3V', x: -0.42, y: 0.60, z: 0.55 },
      { id: 'GND', label: 'GND', x: -0.27, y: 0.60, z: 0.55 }
    ]
  }),

  zmpt101b: makeGlbSpec({
    id: 'zmpt101b', file: 'zmpt101b', name: 'ZMPT101B AC Voltage Sensor',
    category: 'เซนเซอร์', desc: 'เซนเซอร์วัดแรงดันไฟกระแสสลับ AC 250V',
    span: 2.3,
    defaultProps: { acVolt: 220 },
    propSchema: [{ key: 'acVolt', label: 'แรงดันไฟบ้าน (VAC)', type: 'range', min: 0, max: 250, step: 1, unit: ' V' }],
    pins: [
      { id: 'VCC', label: 'VCC', x: -1.02, y: 0.34, z: -0.27 },
      { id: 'OUT', label: 'OUT', x: -1.02, y: 0.34, z: -0.09 },
      { id: 'GND1', label: 'GND', x: -1.02, y: 0.34, z: 0.09 },
      { id: 'GND2', label: 'GND', x: -1.02, y: 0.34, z: 0.27 },
      { id: 'AC_L', label: 'AC L (เข้า)', x: 0.88, y: 0.56, z: -0.18 },
      { id: 'AC_N', label: 'AC N (เข้า)', x: 0.88, y: 0.56, z: 0.18 }
    ]
  }),

  sound: makeGlbSpec({
    id: 'sound', file: 'sound', name: 'High Sensitive Sound Sensor',
    category: 'เซนเซอร์', desc: 'โมดูลไมโครโฟนตรวจจับเสียง',
    span: 2.0,
    defaultProps: { db: 55 },
    propSchema: [{ key: 'db', label: 'ระดับความดังเสียง (dB)', type: 'range', min: 30, max: 110, step: 1, unit: ' dB' }],
    pins: [
      { id: 'AO', label: 'AO', x: -0.773, y: 0.5325, z: -0.188 },
      { id: 'GND', label: 'GND', x: -0.773, y: 0.5325, z: -0.057 },
      { id: 'VCC', label: 'VCC (+)', x: -0.773, y: 0.5325, z: 0.075 },
      { id: 'DO', label: 'DO', x: -0.773, y: 0.5325, z: 0.206 }
    ]
  }),

  acs712: makeGlbSpec({
    id: 'acs712', file: 'acs712', name: 'ACS712-30A Current Sensor',
    category: 'เซนเซอร์', desc: 'เซนเซอร์วัดกระแสไฟฟ้า ±30A',
    span: 2.0,
    defaultProps: { amp: 1.5 },
    propSchema: [{ key: 'amp', label: 'กระแสไฟฟ้า (A)', type: 'range', min: 0, max: 30, step: 0.1, unit: ' A' }],
    pins: [
      { id: 'GND', label: 'GND', x: -0.88, y: 0.34, z: -0.22 },
      { id: 'OUT', label: 'OUT (Analog)', x: -0.88, y: 0.34, z: 0 },
      { id: 'VCC', label: 'VCC (5V)', x: -0.88, y: 0.34, z: 0.22 },
      { id: 'IP_PLUS', label: 'IP+ (กระแสเข้า)', x: 0.78, y: 0.56, z: -0.18 },
      { id: 'IP_MINUS', label: 'IP- (กระแสออก)', x: 0.78, y: 0.56, z: 0.18 }
    ]
  }),

  water: makeGlbSpec({
    id: 'water', file: 'water', name: 'Water Level Sensor',
    category: 'เซนเซอร์', desc: 'เซนเซอร์วัดระดับน้ำแบบ Analog',
    span: 2.4,
    defaultProps: { level: 30 },
    propSchema: [{ key: 'level', label: 'ระดับน้ำ (%)', type: 'range', min: 0, max: 100, step: 1, unit: ' %' }],
    pins: [
      { id: 'SIG', label: 'S (Signal)', x: -1.058, y: 0.34, z: 0.118 },
      { id: 'VCC', label: '+ (VCC)', x: -1.043, y: 0.34, z: 0.013 },
      { id: 'GND', label: '- (GND)', x: -1.028, y: 0.34, z: -0.092 }
    ]
  }),

  rain: makeGlbSpec({
    id: 'rain', file: 'rain', name: 'Rain Sensor Module',
    category: 'เซนเซอร์', desc: 'เซนเซอร์ตรวจจับน้ำฝน (AO / DO)',
    span: 2.5,
    defaultProps: { raining: false },
    propSchema: [{ key: 'raining', label: 'มีหยดน้ำฝน (DO=LOW)', type: 'checkbox' }],
    pins: [
      { id: 'VCC', label: 'VCC', x: -1.129, y: 0.323, z: 0.15 },
      { id: 'GND', label: 'GND', x: -1.116, y: 0.323, z: 0.056 },
      { id: 'DO', label: 'DO', x: -1.104, y: 0.323, z: -0.039 },
      { id: 'AO', label: 'AO', x: -1.091, y: 0.323, z: -0.133 }
    ]
  }),

  // ══════════════════════════════════════════════════════════
  // 4. เอาต์พุต / แสดงผล (14 ชิ้น)
  // ══════════════════════════════════════════════════════════
  led: makeGlbSpec({
    id: 'led', file: 'led', name: 'โมดูล LED 5 มม.',
    category: 'เอาต์พุต / แสดงผล', desc: 'หลอด LED พร้อมตัวต้านทานจำกัดกระแสในตัว (สว่างจริงเมื่อ HIGH)',
    span: 1.6,
    defaultProps: { colorName: 'แดง (Red)' },
    propSchema: [{ key: 'colorName', label: 'สีหลอด LED', type: 'select', options: ['แดง (Red)', 'เขียว (Green)', 'เหลือง (Yellow)', 'น้ำเงิน (Blue)', 'ขาว (White)'] }],
    onModelLoaded: function (model, group) {
      // ดึง Material ของตัวหัวหลอด LED จริงจากไฟล์ .glb ไม่สร้างบอลลอยซ้อน
      bindRealLedDomeMaterial(model, group, 0xef4444);
    },
    pins: [
      { id: 'ANODE', label: 'ขา + (VCC/SIG)', x: -0.098, y: 0.6, z: 0.448 },
      { id: 'CATHODE', label: 'ขา - (GND)', x: 0.134, y: 0.58, z: 0.414 }
    ]
  }),

  'led-rgb': makeGlbSpec({
    id: 'led-rgb', file: 'led-rgb', name: 'โมดูล LED RGB',
    category: 'เอาต์พุต / แสดงผล', desc: 'หลอดไฟผสมสีแดง เขียว น้ำเงิน (R, G, B, GND)',
    span: 1.7,
    pins: [
      { id: 'R', label: 'R (แดง)', x: -0.297, y: 0.848, z: 0.473 },
      { id: 'G', label: 'G (เขียว)', x: -0.081, y: 0.848, z: 0.473 },
      { id: 'B', label: 'B (น้ำเงิน)', x: 0.135, y: 0.848, z: 0.473 },
      { id: 'GND', label: 'GND (-)', x: 0.351, y: 0.848, z: 0.473 }
    ]
  }),

  buzzer: makeGlbSpec({
    id: 'buzzer', file: 'buzzer', name: 'โมดูลบัซเซอร์ (Active Buzzer)',
    category: 'เอาต์พุต / แสดงผล', desc: 'ลำโพงส่งเสียงแจ้งเตือนเมื่อป้อนสัญญาณ HIGH',
    span: 1.7,
    pins: [
      { id: 'SIG', label: 'I/O (Signal)', x: -0.073, y: 0.595, z: 0.578 },
      { id: 'GND', label: 'GND (-)', x: 0.1, y: 0.595, z: 0.578 }
    ]
  }),

  oled: makeGlbSpec({
    id: 'oled', file: 'oled', name: 'จอ OLED 0.96 นิ้ว (SSD1306)',
    category: 'เอาต์พุต / แสดงผล', desc: 'จอแสดงผลกราฟิก 128×64 พิกเซล เชื่อมต่อ I2C',
    span: 1.8,
    decorate: function (group) {
      const scr = createCanvasScreen(256, 128);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.65), new THREE.MeshBasicMaterial({ map: scr.texture }));
      pl.rotation.x = -Math.PI / 2;
      pl.position.set(0, 0.30, -0.05);
      group.add(pl);
      group.userData.updateScreen = function (l1, l2) {
        scr.ctx.fillStyle = '#020617';
        scr.ctx.fillRect(0, 0, 256, 128);
        scr.ctx.fillStyle = '#38bdf8';
        scr.ctx.font = 'bold 26px monospace';
        scr.ctx.fillText(l1 || 'OLED 128x64', 14, 52);
        scr.ctx.fillText(l2 || '', 14, 96);
        scr.texture.needsUpdate = true;
      };
      group.userData.updateScreen('OLED Ready', 'I2C 0x3C');
    },
    pins: [
      { id: 'GND', label: 'GND', x: -0.253, y: 0.558, z: -0.777 },
      { id: 'VCC', label: 'VCC', x: -0.092, y: 0.558, z: -0.777 },
      { id: 'SCL', label: 'SCL', x: 0.069, y: 0.558, z: -0.777 },
      { id: 'SDA', label: 'SDA', x: 0.23, y: 0.558, z: -0.777 }
    ]
  }),

  'lcd-i2c': makeGlbSpec({
    id: 'lcd-i2c', file: 'lcd-i2c', name: 'จอ LCD 1602 I2C Module',
    category: 'เอาต์พุต / แสดงผล', desc: 'จอตัวอักษร 16×2 บรรทัด พร้อมโมดูลแปลง I2C',
    span: 3.6,
    decorate: function (group) {
      const scr = createCanvasScreen(320, 110);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(2.45, 0.82), new THREE.MeshBasicMaterial({ map: scr.texture }));
      pl.rotation.x = -Math.PI / 2;
      pl.position.set(0.12, 0.46, 0);
      group.add(pl);
      group.userData.updateScreen = function (l1, l2) {
        scr.ctx.fillStyle = '#1d4ed8';
        scr.ctx.fillRect(0, 0, 320, 110);
        scr.ctx.fillStyle = '#ffffff';
        scr.ctx.font = 'bold 26px monospace';
        scr.ctx.fillText(l1 || 'IoT Lab 3D', 16, 44);
        scr.ctx.fillText(l2 || 'LCD 16x2 I2C', 16, 88);
        scr.texture.needsUpdate = true;
      };
      group.userData.updateScreen('IoT Lab 3D', 'LCD 16x2 I2C');
    },
    pins: [
      { id: 'GND', label: 'GND', x: -1.693, y: 0.603, z: -0.194 },
      { id: 'VCC', label: 'VCC (5V)', x: -1.693, y: 0.603, z: -0.077 },
      { id: 'SDA', label: 'SDA', x: -1.693, y: 0.603, z: 0.041 },
      { id: 'SCL', label: 'SCL', x: -1.693, y: 0.603, z: 0.158 }
    ]
  }),

  '7segment': makeGlbSpec({
    id: '7segment', file: '7segment', name: '7-Segment 1 หลัก',
    category: 'เอาต์พุต / แสดงผล', desc: 'จอแสดงตัวเลข LED 7 ส่วน (Common Cathode)',
    span: 1.5,
    pins: [
      { id: 'G', label: 'G', x: -0.444, y: 1.066, z: -0.69 },
      { id: 'F', label: 'F', x: -0.222, y: 1.066, z: -0.69 },
      { id: 'COM1', label: 'COM (GND)', x: 0, y: 1.066, z: -0.69 },
      { id: 'A', label: 'A', x: 0.222, y: 1.066, z: -0.69 },
      { id: 'B', label: 'B', x: 0.444, y: 1.066, z: -0.69 },
      { id: 'E', label: 'E', x: -0.444, y: 1.066, z: 0.69 },
      { id: 'D', label: 'D', x: -0.222, y: 1.066, z: 0.69 },
      { id: 'COM2', label: 'COM (GND)', x: 0, y: 1.066, z: 0.69 },
      { id: 'C', label: 'C', x: 0.222, y: 1.066, z: 0.69 },
      { id: 'DP', label: 'DP (จุด)', x: 0.444, y: 1.066, z: 0.69 }
    ]
  }),

  '7segment-8': makeGlbSpec({
    id: '7segment-8', file: '7segment-8', name: '8-Digit 7 Segment (MAX7219)',
    category: 'เอาต์พุต / แสดงผล', desc: 'จอตัวเลข 8 หลัก ควบคุมผ่าน SPI (DIN, CS, CLK)',
    span: 3.8,
    pins: [
      { id: 'VCC', label: 'VCC (5V)', x: -1.771, y: 0.465, z: -0.242 },
      { id: 'GND', label: 'GND', x: -1.771, y: 0.465, z: -0.119 },
      { id: 'DIN', label: 'DIN', x: -1.771, y: 0.465, z: 0.004 },
      { id: 'CS', label: 'CS (LOAD)', x: -1.771, y: 0.465, z: 0.127 },
      { id: 'CLK', label: 'CLK', x: -1.771, y: 0.465, z: 0.25 }
    ]
  }),

  'matrix-1': makeGlbSpec({
    id: 'matrix-1', file: 'matrix-1', name: 'MAX7219 1×1 Dot Matrix',
    category: 'เอาต์พุต / แสดงผล', desc: 'แผงไฟ LED 8×8 จุด (64 ดวง)',
    span: 2.0,
    pins: [
      { id: 'VCC', label: 'VCC (5V)', x: -0.841, y: 0.791, z: -0.3 },
      { id: 'GND', label: 'GND', x: -0.841, y: 0.791, z: -0.147 },
      { id: 'DIN', label: 'DIN', x: -0.841, y: 0.791, z: 0.005 },
      { id: 'CS', label: 'CS', x: -0.841, y: 0.791, z: 0.158 },
      { id: 'CLK', label: 'CLK', x: -0.841, y: 0.791, z: 0.31 }
    ]
  }),

  'matrix-4': makeGlbSpec({
    id: 'matrix-4', file: 'matrix-4', name: 'MAX7219 4×1 Dot Matrix',
    category: 'เอาต์พุต / แสดงผล', desc: 'แผงไฟ LED วิ่ง 32×8 จุด (4 ชุดต่อกัน)',
    span: 5.2,
    pins: [
      { id: 'VCC', label: 'VCC (5V)', x: -2.511, y: 0.484, z: -0.197 },
      { id: 'GND', label: 'GND', x: -2.511, y: 0.484, z: -0.096 },
      { id: 'DIN', label: 'DIN', x: -2.511, y: 0.484, z: 0.006 },
      { id: 'CS', label: 'CS', x: -2.511, y: 0.484, z: 0.107 },
      { id: 'CLK', label: 'CLK', x: -2.511, y: 0.484, z: 0.208 }
    ]
  }),

  'traffic-light': makeGlbSpec({
    id: 'traffic-light', file: 'traffic-light', name: 'โมดูลไฟจราจร 3 สี',
    category: 'เอาต์พุต / แสดงผล', desc: 'ไฟจราจร แดง เหลือง เขียว (R, Y, G, GND)',
    span: 2.6,
    pins: [
      { id: 'GND', label: 'GND', x: -0.142, y: 0.346, z: 1.204 },
      { id: 'R', label: 'R (แดง)', x: -0.039, y: 0.346, z: 1.204 },
      { id: 'Y', label: 'Y (เหลือง)', x: 0.065, y: 0.346, z: 1.204 },
      { id: 'G', label: 'G (เขียว)', x: 0.168, y: 0.346, z: 1.204 }
    ]
  }),

  'tft-lcd': makeGlbSpec({
    id: 'tft-lcd', file: 'tft-lcd', name: 'TFT LCD 1.3 นิ้ว (ST7789)',
    category: 'เอาต์พุต / แสดงผล', desc: 'จอสี IPS 240×240 พิกเซล เชื่อมต่อ SPI',
    span: 2.1,
    pins: [
      { id: 'GND', label: 'GND', x: -0.417, y: 0.451, z: -0.901 },
      { id: 'VCC', label: 'VCC (3.3V)', x: -0.274, y: 0.451, z: -0.901 },
      { id: 'SCL', label: 'SCL (SCK)', x: -0.132, y: 0.451, z: -0.901 },
      { id: 'SDA', label: 'SDA (MOSI)', x: 0.011, y: 0.451, z: -0.901 },
      { id: 'RES', label: 'RES (RST)', x: 0.154, y: 0.451, z: -0.901 },
      { id: 'DC', label: 'DC', x: 0.296, y: 0.451, z: -0.901 },
      { id: 'BLK', label: 'BLK', x: 0.439, y: 0.451, z: -0.901 }
    ]
  }),

  ws2812b: makeGlbSpec({
    id: 'ws2812b', file: 'ws2812b', name: 'แถบไฟ WS2812B (10 LED)',
    category: 'เอาต์พุต / แสดงผล', desc: 'แถบไฟ NeoPixel RGB ปรับสีอิสระทีละดวง',
    span: 4.8,
    pins: [
      { id: 'GND', label: 'GND', x: -2.365, y: 0.049, z: 0.128 },
      { id: 'DIN', label: 'DIN (Data)', x: -2.365, y: 0.049, z: 0 },
      { id: 'VCC', label: '5V', x: -2.365, y: 0.049, z: -0.128 }
    ]
  }),

  max98357: makeGlbSpec({
    id: 'max98357', file: 'max98357', name: 'MAX98357 I2S Amplifier',
    category: 'เอาต์พุต / แสดงผล', desc: 'โมดูลขยายเสียงดิจิทัล I2S Class D',
    span: 1.6,
    pins: [
      { id: 'VIN', label: 'VIN (5V)', x: -0.633, y: 0.649, z: -0.639 },
      { id: 'GND', label: 'GND', x: -0.418, y: 0.649, z: -0.639 },
      { id: 'SD', label: 'SD', x: -0.203, y: 0.649, z: -0.639 },
      { id: 'GAIN', label: 'GAIN', x: 0.012, y: 0.649, z: -0.639 },
      { id: 'DIN', label: 'DIN', x: 0.228, y: 0.649, z: -0.639 },
      { id: 'BCLK', label: 'BCLK', x: 0.443, y: 0.649, z: -0.639 },
      { id: 'LRC', label: 'LRC', x: 0.658, y: 0.649, z: -0.639 },
      { id: 'SPK+', label: 'SPK+', x: 0.585, y: 0.53, z: -0.16 },
      { id: 'SPK-', label: 'SPK-', x: 0.585, y: 0.53, z: 0.24 }
    ]
  }),

  speaker: makeGlbSpec({
    id: 'speaker', file: 'speaker', name: 'ลำโพง Passive Speaker',
    category: 'เอาต์พุต / แสดงผล', desc: 'ลำโพง 3W 4Ω สำหรับต่อกับแอมป์หรือบอร์ด',
    span: 2.5,
    pins: [
      { id: 'PLUS', label: 'ขั้ว +', x: 1.192, y: 0.338, z: 0.05 },
      { id: 'MINUS', label: 'ขั้ว -', x: 1.192, y: 0.338, z: -0.05 }
    ]
  }),

  // ══════════════════════════════════════════════════════════
  // 5. อุปกรณ์ขับเคลื่อน (12 ชิ้น)
  // ══════════════════════════════════════════════════════════
  servo: makeGlbSpec({
    id: 'servo', file: 'servo', name: 'เซอร์โว SG90',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'เซอร์โวมอเตอร์หมุนปรับองศา 0° – 180°',
    span: 2.6,
    defaultProps: { angle: 90 },
    propSchema: [{ key: 'angle', label: 'มุมหมุน (0–180°)', type: 'range', min: 0, max: 180, step: 1, unit: '°' }],
    pins: [
      { id: 'GND', label: 'GND (น้ำตาล)', x: -1.138, y: 0.169, z: 0.238 },
      { id: 'VCC', label: 'VCC 5V (แดง)', x: -1.138, y: 0.169, z: 0.13 },
      { id: 'PWM', label: 'PWM (ส้ม)', x: -1.138, y: 0.169, z: 0.022 }
    ]
  }),

  'motor-r': makeGlbSpec({
    id: 'motor-r', file: 'motor-r', name: 'มอเตอร์เกียร์ TT ล้อขวา (R)',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'มอเตอร์เกียร์ DC 3–6V พร้อมล้อยางด้านขวา',
    span: 3.4,
    pins: [
      { id: 'M_PLUS', label: 'M+ (ขั้วบวก)', x: 1.657, y: 0.359, z: 0.751 },
      { id: 'M_MINUS', label: 'M- (ขั้วลบ)', x: 1.657, y: 0.359, z: 0.331 }
    ]
  }),

  'motor-l': makeGlbSpec({
    id: 'motor-l', file: 'motor-l', name: 'มอเตอร์เกียร์ TT ล้อซ้าย (L)',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'มอเตอร์เกียร์ DC 3–6V พร้อมล้อยางด้านซ้าย',
    span: 3.4,
    pins: [
      { id: 'M_PLUS', label: 'M+ (ขั้วบวก)', x: 1.579, y: 0.395, z: -0.335 },
      { id: 'M_MINUS', label: 'M- (ขั้วลบ)', x: 1.579, y: 0.395, z: -0.776 }
    ]
  }),

  l298n: makeGlbSpec({
    id: 'l298n', file: 'l298n', name: 'โมดูลขับมอเตอร์ L298N',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'Dual H-Bridge ขับมอเตอร์ DC 2 ตัวหรือ Stepper',
    span: 3.0,
    pins: [
      { id: 'ENA', label: 'ENA', x: 0.131, y: 0.728, z: 1.309 },
      { id: 'IN1', label: 'IN1', x: 0.306, y: 0.728, z: 1.309 },
      { id: 'IN2', label: 'IN2', x: 0.481, y: 0.728, z: 1.309 },
      { id: 'IN3', label: 'IN3', x: 0.657, y: 0.728, z: 1.309 },
      { id: 'IN4', label: 'IN4', x: 0.832, y: 0.728, z: 1.309 },
      { id: 'ENB', label: 'ENB', x: 1.007, y: 0.728, z: 1.309 },
      { id: '12V', label: '+12V (VMS)', x: -0.938, y: 0.922, z: 1.147 },
      { id: 'GND', label: 'GND', x: -0.556, y: 0.922, z: 1.147 },
      { id: '5V', label: '+5V', x: -0.203, y: 0.922, z: 1.147 },
      { id: 'OUT1', label: 'OUT1 (Motor A+)', x: -1.114, y: 0.922, z: -0.1 },
      { id: 'OUT2', label: 'OUT2 (Motor A-)', x: -1.114, y: 0.922, z: 0.257 },
      { id: 'OUT3', label: 'OUT3 (Motor B+)', x: 1.136, y: 0.922, z: -0.101 },
      { id: 'OUT4', label: 'OUT4 (Motor B-)', x: 1.136, y: 0.922, z: 0.251 }
    ]
  }),

  solenoid: makeGlbSpec({
    id: 'solenoid', file: 'solenoid', name: 'Solenoid Valve 12VDC',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'วาล์วเปิด-ปิดน้ำไฟฟ้า 12V',
    span: 2.5,
    pins: [
      { id: 'VCC', label: '+12V (บวก)', x: -0.285, y: 1.798, z: -0.422 },
      { id: 'GND', label: 'GND (ลบ)', x: 0.274, y: 1.798, z: -0.422 }
    ]
  }),

  ssr: makeGlbSpec({
    id: 'ssr', file: 'ssr', name: 'Solid State Relay (SSR-10DA)',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'รีเลย์โซลิดสเตต ควบคุมไฟ AC 24–380V',
    span: 2.6,
    pins: [
      { id: 'DC_PLUS', label: '3+ (DC Input +)', x: -0.609, y: 0.778, z: 0.985 },
      { id: 'DC_MINUS', label: '4- (DC Input -)', x: 0.599, y: 0.778, z: 0.985 },
      { id: 'AC1', label: '1 (AC Load)', x: -0.594, y: 0.778, z: -0.988 },
      { id: 'AC2', label: '2 (AC Load)', x: 0.603, y: 0.778, z: -0.988 }
    ]
  }),

  stepper: makeGlbSpec({
    id: 'stepper', file: 'stepper', name: 'Stepper Motor 28BYJ-48 + ULN2003',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'สเต็ปเปอร์มอเตอร์ 5V พร้อมบอร์ดขับ ULN2003',
    span: 2.8,
    pins: [
      { id: 'IN1', label: 'IN1', x: -1.335, y: 0.21, z: 0.547 },
      { id: 'IN2', label: 'IN2', x: -1.335, y: 0.21, z: 0.657 },
      { id: 'IN3', label: 'IN3', x: -1.335, y: 0.21, z: 0.766 },
      { id: 'IN4', label: 'IN4', x: -1.335, y: 0.21, z: 0.876 },
      { id: 'VCC', label: '+ (5V)', x: -0.984, y: 0.176, z: 1.179 },
      { id: 'GND', label: '- (GND)', x: -1.102, y: 0.176, z: 1.179 }
    ]
  }),

  fan: makeGlbSpec({
    id: 'fan', file: 'fan', name: 'พัดลม DC 12V',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'พัดลมระบายความร้อน 12V DC',
    span: 2.5,
    pins: [
      { id: 'VCC', label: '+12V (แดง)', x: -0.241, y: 0.308, z: 1.211 },
      { id: 'GND', label: 'GND (ดำ)', x: 0.247, y: 0.308, z: 1.211 }
    ]
  }),

  relay: makeGlbSpec({
    id: 'relay', file: 'relay', name: 'โมดูลรีเลย์ 1 ช่อง (5V)',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'สวิตช์แม่เหล็กไฟฟ้า 1 ช่อง Active LOW',
    span: 2.3,
    pins: [
      { id: 'VCC', label: 'DC+', x: -0.976, y: 0.477, z: 0.146 },
      { id: 'GND', label: 'DC-', x: -0.976, y: 0.477, z: 0.009 },
      { id: 'IN', label: 'IN', x: -0.976, y: 0.477, z: -0.129 },
      { id: 'NO', label: 'NO (ปกติเปิด)', x: 0.904, y: 0.679, z: -0.275 },
      { id: 'COM', label: 'COM (ร่วม)', x: 0.904, y: 0.679, z: 0.023 },
      { id: 'NC', label: 'NC (ปกติปิด)', x: 0.904, y: 0.679, z: 0.303 }
    ]
  }),

  'relay-2ch': makeGlbSpec({
    id: 'relay-2ch', file: 'relay-2ch', name: 'โมดูลรีเลย์ 2 ช่อง (5V)',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'โมดูลรีเลย์ควบคุมโหลด 2 ช่องอิสระ',
    span: 2.7,
    pins: [
      { id: 'GND', label: 'GND', x: 1.207, y: 0.46, z: 0.204 },
      { id: 'IN1', label: 'IN1', x: 1.207, y: 0.46, z: 0.068 },
      { id: 'IN2', label: 'IN2', x: 1.207, y: 0.46, z: -0.068 },
      { id: 'VCC', label: 'VCC', x: 1.207, y: 0.46, z: -0.204 },
      { id: 'NO1', label: 'NO1 (ปกติเปิด 1)', x: -1.05, y: 0.68, z: -0.72 },
      { id: 'COM1', label: 'COM1 (ร่วม 1)', x: -1.05, y: 0.68, z: -0.5 },
      { id: 'NC1', label: 'NC1 (ปกติปิด 1)', x: -1.05, y: 0.68, z: -0.28 },
      { id: 'NO2', label: 'NO2 (ปกติเปิด 2)', x: -1.05, y: 0.68, z: 0.28 },
      { id: 'COM2', label: 'COM2 (ร่วม 2)', x: -1.05, y: 0.68, z: 0.5 },
      { id: 'NC2', label: 'NC2 (ปกติปิด 2)', x: -1.05, y: 0.68, z: 0.72 }
    ]
  }),

  'relay-4ch': makeGlbSpec({
    id: 'relay-4ch', file: 'relay-4ch', name: 'โมดูลรีเลย์ 4 ช่อง (5V)',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'โมดูลรีเลย์ควบคุมโหลด 4 ช่องอิสระ',
    span: 3.4,
    pins: [
      { id: 'GND', label: 'GND', x: -1.142, y: 0.331, z: -0.985 },
      { id: 'IN1', label: 'IN1', x: -1.027, y: 0.331, z: -0.985 },
      { id: 'IN2', label: 'IN2', x: -0.912, y: 0.331, z: -0.985 },
      { id: 'IN3', label: 'IN3', x: -0.797, y: 0.331, z: -0.985 },
      { id: 'IN4', label: 'IN4', x: -0.682, y: 0.331, z: -0.985 },
      { id: 'VCC', label: 'VCC', x: -0.567, y: 0.331, z: -0.985 },
      { id: 'NO1', label: 'NO1 (ปกติเปิด 1)', x: -1.25, y: 0.58, z: 0.92 },
      { id: 'COM1', label: 'COM1 (ร่วม 1)', x: -1.05, y: 0.58, z: 0.92 },
      { id: 'NC1', label: 'NC1 (ปกติปิด 1)', x: -0.85, y: 0.58, z: 0.92 },
      { id: 'NO2', label: 'NO2 (ปกติเปิด 2)', x: -0.55, y: 0.58, z: 0.92 },
      { id: 'COM2', label: 'COM2 (ร่วม 2)', x: -0.35, y: 0.58, z: 0.92 },
      { id: 'NC2', label: 'NC2 (ปกติปิด 2)', x: -0.15, y: 0.58, z: 0.92 },
      { id: 'NO3', label: 'NO3 (ปกติเปิด 3)', x: 0.15, y: 0.58, z: 0.92 },
      { id: 'COM3', label: 'COM3 (ร่วม 3)', x: 0.35, y: 0.58, z: 0.92 },
      { id: 'NC3', label: 'NC3 (ปกติปิด 3)', x: 0.55, y: 0.58, z: 0.92 },
      { id: 'NO4', label: 'NO4 (ปกติเปิด 4)', x: 0.85, y: 0.58, z: 0.92 },
      { id: 'COM4', label: 'COM4 (ร่วม 4)', x: 1.05, y: 0.58, z: 0.92 },
      { id: 'NC4', label: 'NC4 (ปกติปิด 4)', x: 1.25, y: 0.58, z: 0.92 }
    ]
  }),

  pump: makeGlbSpec({
    id: 'pump', file: 'pump', name: 'ปั๊มน้ำ DC 6–12V',
    category: 'อุปกรณ์ขับเคลื่อน', desc: 'ปั๊มน้ำขนาดเล็กสำหรับระบบรดน้ำอัตโนมัติ',
    span: 2.6,
    pins: [
      { id: 'VCC', label: '+ (บวก)', x: 1.159, y: 0.691, z: 0.284 },
      { id: 'GND', label: '- (ลบ)', x: 1.159, y: 0.691, z: -0.284 }
    ]
  }),

  // ══════════════════════════════════════════════════════════
  // 6. แหล่งจ่ายไฟ (6 ชิ้น)
  // ══════════════════════════════════════════════════════════
  'battery-aa': makeGlbSpec({
    id: 'battery-aa', file: 'battery-aa', name: 'กล่องถ่าน AA 4 ก้อน (6V)',
    category: 'แหล่งจ่ายไฟ', desc: 'แหล่งจ่ายไฟ DC 6V สำหรับบอร์ดและมอเตอร์',
    span: 2.8,
    pins: [
      { id: 'VPLUS', label: 'ขั้ว + (6V)', x: 1.151, y: 0.077, z: 0.162, voltage: 6 },
      { id: 'GND', label: 'ขั้ว - (GND)', x: 1.151, y: 0.077, z: -0.162, voltage: 0 }
    ]
  }),

  'battery-9v': makeGlbSpec({
    id: 'battery-9v', file: 'battery-9v', name: 'ถ่าน 9 โวลต์ (PP3 9V)',
    category: 'แหล่งจ่ายไฟ', desc: 'แบตเตอรี่ 9V DC พร้อมขั้วต่อ',
    span: 2.2,
    pins: [
      { id: 'VCC', label: 'ขั้ว + (9V)', x: -0.294, y: 0.388, z: -1.063, voltage: 9 },
      { id: 'GND', label: 'ขั้ว - (GND)', x: 0.294, y: 0.388, z: -1.063, voltage: 0 }
    ]
  }),

  'battery-aa1': makeGlbSpec({
    id: 'battery-aa1', file: 'battery-aa1', name: 'ถ่าน AA 1.5 โวลต์',
    category: 'แหล่งจ่ายไฟ', desc: 'ถ่านขนาด AA 1.5V พร้อมรางถ่าน',
    span: 2.1,
    pins: [
      { id: 'VCC', label: 'ขั้ว + (1.5V)', x: 0.214, y: 0.167, z: -1.024, voltage: 1.5 },
      { id: 'GND', label: 'ขั้ว - (GND)', x: -0.214, y: 0.167, z: -1.024, voltage: 0 }
    ]
  }),

  solar: makeGlbSpec({
    id: 'solar', file: 'solar', name: 'แผงโซลาร์เซลล์ (Solar Cell)',
    category: 'แหล่งจ่ายไฟ', desc: 'แผงโซลาร์เซลล์ 6V / 200mA',
    span: 3.2,
    defaultProps: { sunPercent: 80 },
    propSchema: [{ key: 'sunPercent', label: 'ความเข้มแสงอาทิตย์ (%)', type: 'range', min: 0, max: 100, step: 5, unit: ' %' }],
    pins: [
      { id: 'VCC', label: 'ขั้ว + (Solar+)', x: -0.155, y: 0.088, z: 1.479, voltage: 6 },
      { id: 'GND', label: 'ขั้ว - (Solar-)', x: 0.155, y: 0.088, z: 1.479, voltage: 0 }
    ]
  }),

  'psu-dc': makeGlbSpec({
    id: 'psu-dc', file: 'psu-dc', name: 'Power Supply 0–30 DCV',
    category: 'แหล่งจ่ายไฟ', desc: 'เครื่องจ่ายไฟตรงปรับค่าได้ 0–30V DC 5A',
    span: 3.4,
    defaultProps: { voltage: 12.0, powerOn: true },
    propSchema: [
      { key: 'powerOn', label: 'เปิดสวิตช์เครื่องจ่ายไฟ', type: 'checkbox' },
      { key: 'voltage', label: 'แรงดันขาออก (DCV)', type: 'range', min: 0, max: 30, step: 0.5, unit: ' V' }
    ],
    pins: [
      { id: 'VPLUS', label: 'DC+ (แดง)', x: -1.497, y: 0.589, z: -1.042 },
      { id: 'GND', label: 'DC- (ดำ)', x: 1.497, y: 0.589, z: -1.042 }
    ]
  }),

  'psu-ac': makeGlbSpec({
    id: 'psu-ac', file: 'psu-ac', name: 'แหล่งจ่ายไฟ AC 0–250V',
    category: 'แหล่งจ่ายไฟ', desc: 'แหล่งจ่ายไฟกระแสสลับ 0–250 Vrms 50Hz',
    span: 3.4,
    defaultProps: { voltage: 220, powerOn: true },
    propSchema: [
      { key: 'powerOn', label: 'เปิดสวิตช์ไฟ AC', type: 'checkbox' },
      { key: 'voltage', label: 'แรงดันไฟสลับ (ACV)', type: 'range', min: 0, max: 250, step: 5, unit: ' V' }
    ],
    pins: [
      { id: 'VCC', label: 'AC L (~)', x: -1.459, y: 0.653, z: -0.987 },
      { id: 'GND', label: 'AC N (~)', x: 1.459, y: 0.653, z: -0.987 }
    ]
  }),

  // ══════════════════════════════════════════════════════════
  // 7. ส่วนเชื่อมต่อ & เบรดบอร์ด (8 ชิ้น)
  // ══════════════════════════════════════════════════════════
  breadboard: makeGlbSpec({
    id: 'breadboard', file: 'breadboard', name: 'เบรดบอร์ด 400 จุด',
    category: 'ส่วนเชื่อมต่อ / สื่อสาร', desc: 'แผงต่อวงจรทดลอง 400 รู มาตรฐาน 2.54 มม.',
    span: 4.5,
    pins: [
      { id: 'VCC_TOP', label: 'รางไฟ + (บน)', x: -1.98, y: 0.404, z: -1.338 },
      { id: 'GND_TOP', label: 'รางไฟ - (บน)', x: -1.485, y: 0.404, z: -1.338 },
      { id: 'A1', label: 'แถว A1', x: -0.99, y: 0.404, z: -1.338 },
      { id: 'A5', label: 'แถว A5', x: -0.495, y: 0.404, z: -1.338 },
      { id: 'A10', label: 'แถว A10', x: 0, y: 0.404, z: -1.338 },
      { id: 'A15', label: 'แถว A15', x: 0.495, y: 0.404, z: -1.338 },
      { id: 'A20', label: 'แถว A20', x: 0.99, y: 0.404, z: -1.338 },
      { id: 'A25', label: 'แถว A25', x: 1.485, y: 0.404, z: -1.338 },
      { id: 'A30', label: 'แถว A30', x: 1.98, y: 0.404, z: -1.338 },
      { id: 'J1', label: 'แถว J1', x: -1.98, y: 0.404, z: 1.338 },
      { id: 'J5', label: 'แถว J5', x: -1.485, y: 0.404, z: 1.338 },
      { id: 'J10', label: 'แถว J10', x: -0.99, y: 0.404, z: 1.338 },
      { id: 'J15', label: 'แถว J15', x: -0.495, y: 0.404, z: 1.338 },
      { id: 'J20', label: 'แถว J20', x: 0, y: 0.404, z: 1.338 },
      { id: 'J25', label: 'แถว J25', x: 0.495, y: 0.404, z: 1.338 },
      { id: 'J30', label: 'แถว J30', x: 0.99, y: 0.404, z: 1.338 },
      { id: 'VCC_BOT', label: 'รางไฟ + (ล่าง)', x: 1.485, y: 0.404, z: 1.338 },
      { id: 'GND_BOT', label: 'รางไฟ - (ล่าง)', x: 1.98, y: 0.404, z: 1.338 }
    ]
  }),

  sdcard: makeGlbSpec({
    id: 'sdcard', file: 'sdcard', name: 'SD Card Module (microSD SPI)',
    category: 'ส่วนเชื่อมต่อ / สื่อสาร', desc: 'โมดูลบันทึกข้อมูลลงการ์ด microSD (SPI)',
    span: 2.0,
    pins: [
      { id: 'CS', label: 'CS', x: -0.797, y: 0.520, z: -0.280 },
      { id: 'SCK', label: 'SCK', x: -0.797, y: 0.520, z: -0.160 },
      { id: 'MOSI', label: 'MOSI', x: -0.797, y: 0.520, z: -0.040 },
      { id: 'MISO', label: 'MISO', x: -0.797, y: 0.520, z: 0.080 },
      { id: 'VCC', label: 'VCC (5V)', x: -0.797, y: 0.520, z: 0.200 },
      { id: 'GND', label: 'GND', x: -0.797, y: 0.520, z: 0.320 }
    ]
  }),

  phone: makeGlbSpec({
    id: 'phone', file: 'phone', name: 'โทรศัพท์มือถือ (IoT App)',
    category: 'ส่วนเชื่อมต่อ / สื่อสาร', desc: 'จำลองการเชื่อมต่อ Wi-Fi / Bluetooth กับแอปมือถือ',
    span: 2.8,
    pins: [
      { id: 'TX', label: 'BT/Wi-Fi TX', x: -0.62, y: 0.533, z: 1.288 },
      { id: 'RX', label: 'BT/Wi-Fi RX', x: 0, y: 0.533, z: 1.288 },
      { id: 'GND', label: 'GND', x: 0.62, y: 0.533, z: 1.288 }
    ]
  }),

  nrf24l01: makeGlbSpec({
    id: 'nrf24l01', file: 'nrf24l01', name: 'NRF24L01 Wireless 2.4GHz',
    category: 'ส่วนเชื่อมต่อ / สื่อสาร', desc: 'โมดูลรับ-ส่งสัญญาณไร้สาย 2.4GHz SPI (3.3V)',
    span: 2.6,
    pins: [
      { id: 'GND', label: 'GND', x: -1.185, y: 0.261, z: 0.576 },
      { id: 'CE', label: 'CE', x: -1.185, y: 0.261, z: 0.693 },
      { id: 'SCK', label: 'SCK', x: -1.185, y: 0.261, z: 0.810 },
      { id: 'MISO', label: 'MISO', x: -1.185, y: 0.261, z: 0.927 },
      { id: 'VCC', label: 'VCC (3.3V)', x: -1.059, y: 0.261, z: 0.576 },
      { id: 'CSN', label: 'CSN', x: -1.059, y: 0.261, z: 0.693 },
      { id: 'MOSI', label: 'MOSI', x: -1.059, y: 0.261, z: 0.810 },
      { id: 'IRQ', label: 'IRQ', x: -1.059, y: 0.261, z: 0.927 }
    ]
  }),

  'ir-remote': makeGlbSpec({
    id: 'ir-remote', file: 'ir-remote', name: 'IR Receiver + IR Remote',
    category: 'ส่วนเชื่อมต่อ / สื่อสาร', desc: 'ตัวรับสัญญาณอินฟราเรด 38kHz พร้อมรีโมทคอนโทรล',
    span: 2.8,
    pins: [
      { id: 'GND', label: 'GND', x: -0.917, y: 0.249, z: 1.294 },
      { id: 'VCC', label: 'VCC', x: -0.810, y: 0.249, z: 1.294 },
      { id: 'OUT', label: 'S (Signal)', x: -0.703, y: 0.249, z: 1.294 }
    ]
  }),

  rfid: makeGlbSpec({
    id: 'rfid', file: 'rfid', name: 'RFID Reader (MFRC522)',
    category: 'ส่วนเชื่อมต่อ / สื่อสาร', desc: 'เครื่องอ่านบัตรคีย์การ์ด RFID 13.56MHz SPI',
    span: 2.6,
    pins: [
      { id: 'SDA', label: 'SDA (SS)', x: -1.156, y: 0.347, z: 0.395 },
      { id: 'SCK', label: 'SCK', x: -1.156, y: 0.347, z: 0.285 },
      { id: 'MOSI', label: 'MOSI', x: -1.156, y: 0.347, z: 0.175 },
      { id: 'MISO', label: 'MISO', x: -1.156, y: 0.347, z: 0.065 },
      { id: 'IRQ', label: 'IRQ', x: -1.156, y: 0.347, z: -0.045 },
      { id: 'GND', label: 'GND', x: -1.156, y: 0.347, z: -0.155 },
      { id: 'RST', label: 'RST', x: -1.156, y: 0.347, z: -0.265 },
      { id: '3V3', label: '3.3V', x: -1.156, y: 0.347, z: -0.375 }
    ]
  }),

  hc05: makeGlbSpec({
    id: 'hc05', file: 'hc05', name: 'HC-05 Bluetooth Module',
    category: 'ส่วนเชื่อมต่อ / สื่อสาร', desc: 'โมดูลบลูทูธ Master/Slave (UART 9600/38400)',
    span: 2.1,
    pins: [
      { id: 'STATE', label: 'STATE', x: -0.338, y: 0.45, z: 0.966 },
      { id: 'RXD', label: 'RXD', x: -0.203, y: 0.45, z: 0.966 },
      { id: 'TXD', label: 'TXD', x: -0.068, y: 0.45, z: 0.966 },
      { id: 'GND', label: 'GND', x: 0.068, y: 0.45, z: 0.966 },
      { id: 'VCC', label: 'VCC (5V)', x: 0.203, y: 0.45, z: 0.966 },
      { id: 'EN', label: 'EN (KEY)', x: 0.338, y: 0.45, z: 0.966 }
    ]
  }),

  hc06: makeGlbSpec({
    id: 'hc06', file: 'hc06', name: 'HC-06 Bluetooth Module',
    category: 'ส่วนเชื่อมต่อ / สื่อสาร', desc: 'โมดูลบลูทูธ Slave (UART 9600)',
    span: 2.1,
    pins: [
      { id: 'RXD', label: 'RXD', x: -0.206, y: 0.297, z: 0.967 },
      { id: 'TXD', label: 'TXD', x: -0.077, y: 0.297, z: 0.967 },
      { id: 'GND', label: 'GND', x: 0.053, y: 0.297, z: 0.967 },
      { id: 'VCC', label: 'VCC (5V)', x: 0.182, y: 0.297, z: 0.967 }
    ]
  }),

  // ══════════════════════════════════════════════════════════
  // 8. ชิ้นส่วนขาเสียบ & ดิจิทัลมัลติมิเตอร์พร้อมสายโพรบ 3D (7 ชิ้น)
  // ══════════════════════════════════════════════════════════
  resistor: makeGlbSpec({
    id: 'resistor', file: 'resistor', name: 'ตัวต้านทานขาเสียบ (Resistor)',
    category: 'ชิ้นส่วนขาเสียบ', desc: 'ตัวต้านทานแกนตรง (เปลี่ยนแถบสีอัตโนมัติตามค่า Ω)',
    span: 1.6,
    defaultProps: { resistance: 220, bandCount: 5 },
    propSchema: [
      { key: 'resistance', label: 'ความต้านทาน (Ω)', type: 'number', min: 1, max: 10000000, step: 10 },
      { key: 'bandCount', label: 'จำนวนแถบสี', type: 'select', options: [
        { value: 5, label: '5 แถบ (±1%)' },
        { value: 4, label: '4 แถบ (±5%)' }
      ] }
    ],
    decorate: function (group) {
      const visual = {
        ohms: 220,
        bandCount: 5,
        bodyMesh: null,
        bodyBounds: null,
        bodySize: null,
        bodyMaterials: [],
        axisIndex: -1
      };
      group.userData._resistorVisual = visual;
      const setResistorColor = (material, hex) => {
        material.color.setHex(hex);
        if ((!THREE.ColorManagement || !THREE.ColorManagement.enabled) &&
            typeof material.color.convertSRGBToLinear === 'function') {
          material.color.convertSRGBToLinear();
        }
      };
      group.children.filter(child => child.isMesh && child.material).forEach(child => {
        const materials = Array.isArray(child.material) ? child.material : [child.material];
        visual.bodyMaterials.push.apply(visual.bodyMaterials, materials);
      });
      group.userData.updateResistorBands = function (ohms, bandCount) {
        visual.ohms = Number.isFinite(Number(ohms)) ? Number(ohms) : 220;
        visual.bandCount = Number(bandCount) === 4 ? 4 : 5;
        const colors = window.getResistorBandColors(visual.ohms, visual.bandCount);
        const bodyHex = visual.bandCount === 4 ? 0xc6935a : 0x2998e0;
        visual.bodyMaterials.forEach(material => {
          if (!material.color) return;
          material.map = null;
          material.emissiveMap = null;
          material.roughnessMap = null;
          material.metalnessMap = null;
          material.aoMap = null;
          material.normalMap = null;
          material.vertexColors = false;
          setResistorColor(material, bodyHex);
          material.emissive.setHex(0x000000);
          material.emissiveIntensity = 0;
          material.transparent = false;
          material.opacity = 1;
          material.roughness = 0.85;
          material.metalness = 0.0;
          material.envMapIntensity = 0.1;
          material.needsUpdate = true;
        });
        if (!visual.bodyMesh || !visual.bodyBounds || !visual.bodySize) return;

        visual.bodyMesh.children.slice().filter(child => child.userData.isDynamicResistorBand).forEach(mesh => {
          visual.bodyMesh.remove(mesh);
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) mesh.material.forEach(material => material.dispose());
          else mesh.material.dispose();
        });

        const dimensions = [visual.bodySize.x, visual.bodySize.y, visual.bodySize.z];
        const crossAxes = [0, 1, 2].filter(axis => axis !== visual.axisIndex);
        const length = dimensions[visual.axisIndex];
        const bodyR = Math.max(dimensions[crossAxes[0]], dimensions[crossAxes[1]]) / 2;
        const radius = bodyR * 1.04;
        const thickness = length * 0.08;
        const spacing = length * 0.14;
        const regularCount = colors.length - 1;
        const firstOffset = regularCount > 0 ? -((regularCount - 1) * spacing) / 2 : 0;
        const cylinderAxis = new THREE.Vector3(
          visual.axisIndex === 0 ? 1 : 0,
          visual.axisIndex === 1 ? 1 : 0,
          visual.axisIndex === 2 ? 1 : 0
        );
        const center = visual.bodyBounds.getCenter(new THREE.Vector3());

        colors.forEach((bandColor, index) => {
          const offset = colors.length === 1
            ? 0
            : index < regularCount
              ? firstOffset + index * spacing
              : firstOffset + (regularCount - 1) * spacing + spacing * 1.5;
          const position = center.clone();
          position.setComponent(visual.axisIndex, center.getComponent(visual.axisIndex) + offset);
          const bandMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.92,
            metalness: bandColor.name === 'ทอง' || bandColor.name === 'เงิน' ? 0.35 : 0.0,
            envMapIntensity: 0.0,
            emissive: 0x000000,
            emissiveIntensity: 0,
            transparent: false,
            opacity: 1,
            side: THREE.DoubleSide,
            polygonOffset: true,
            polygonOffsetFactor: -1,
            polygonOffsetUnits: -1
          });
          setResistorColor(bandMaterial, bandColor.hex);
          const bandMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(radius, radius, thickness, 32, 1, false),
            bandMaterial
          );
          bandMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), cylinderAxis);
          bandMesh.position.copy(position);
          bandMesh.visible = true;
          bandMesh.userData.isDynamicResistorBand = true;
          bandMesh.castShadow = true;
          bandMesh.receiveShadow = true;
          visual.bodyMesh.add(bandMesh);
        });
      };
      group.userData.updateResistorBands(220, 5);
    },
    onModelLoaded: function (model, group) {
      const visual = group.userData._resistorVisual;
      const meshes = [];
      model.traverse(child => {
        if (!child.isMesh || !child.geometry) return;
        if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();
        const bounds = child.geometry.boundingBox;
        const size = bounds.getSize(new THREE.Vector3());
        meshes.push({ mesh: child, bounds: bounds, size: size });
      });

      const body = meshes.find(entry => {
        const dimensions = [entry.size.x, entry.size.y, entry.size.z];
        const axisIndex = dimensions.indexOf(Math.max.apply(null, dimensions));
        const crossSizes = dimensions.filter((size, index) => index !== axisIndex);
        const crossRatio = Math.min(crossSizes[0], crossSizes[1]) / Math.max(crossSizes[0], crossSizes[1]);
        return dimensions[axisIndex] > Math.max(crossSizes[0], crossSizes[1]) * 2 &&
          crossRatio > 0.75 && crossRatio < 1.35;
      });
      if (!body) {
        console.warn('ไม่พบ Mesh ตัวถังของตัวต้านทานในโมเดล GLB');
        return;
      }

      const dimensions = [body.size.x, body.size.y, body.size.z];
      visual.axisIndex = dimensions.indexOf(Math.max.apply(null, dimensions));
      const embeddedBands = meshes.filter(entry => {
        if (entry === body) return false;
        const entryDimensions = [entry.size.x, entry.size.y, entry.size.z];
        const cross = [0, 1, 2].filter(axis => axis !== visual.axisIndex).map(axis => entryDimensions[axis]);
        return entryDimensions[visual.axisIndex] < Math.max(cross[0], cross[1]) * 0.5 &&
          Math.min(cross[0], cross[1]) / Math.max(cross[0], cross[1]) > 0.75;
      });
      embeddedBands.forEach(entry => { entry.mesh.visible = false; });

      visual.bodyMaterials = [];
      const materials = Array.isArray(body.mesh.material) ? body.mesh.material : [body.mesh.material];
      const clonedMaterials = materials.map(material => {
        const cloned = material.clone();
        cloned.map = null;
        cloned.vertexColors = false;
        visual.bodyMaterials.push(cloned);
        return cloned;
      });
      body.mesh.material = Array.isArray(body.mesh.material) ? clonedMaterials : clonedMaterials[0];
      visual.bodyMesh = body.mesh;
      visual.bodyBounds = body.bounds.clone();
      visual.bodySize = body.size.clone();
      group.userData.updateResistorBands(visual.ohms, visual.bandCount);
    },
    pins: [
      { id: 'R1', label: '1. R1', x: -0.736, y: 0.993, z: 0 },
      { id: 'R2', label: '2. R2', x: 0.736, y: 0.993, z: 0 }
    ]
  }),

  'led-5mm': makeGlbSpec({
    id: 'led-5mm', file: 'led-5mm', name: 'LED ขาเสียบ 5 มม.',
    category: 'ชิ้นส่วนขาเสียบ', desc: 'หลอด LED ขายาว A (+) / ขาสั้น K (-)',
    span: 1.4,
    defaultProps: { colorName: 'แดง (Red)' },
    propSchema: [{ key: 'colorName', label: 'สีหลอด LED', type: 'select', options: ['แดง (Red)', 'เขียว (Green)', 'เหลือง (Yellow)', 'น้ำเงิน (Blue)', 'ขาว (White)'] }],
    onModelLoaded: function (model, group) {
      bindRealLedDomeMaterial(model, group, 0xef4444);
    },
    pins: [
      { id: 'ANODE', label: 'A (Anode +)', x: -0.311, y: 0.154, z: -0.059 },
      { id: 'CATHODE', label: 'K (Cathode -)', x: 0.311, y: 0.154, z: -0.059 }
    ]
  }),

  'pushbutton-4p': makeGlbSpec({
    id: 'pushbutton-4p', file: 'pushbutton-4p', name: 'สวิตช์ปุ่มกด 4 ขา',
    category: 'ชิ้นส่วนขาเสียบ', desc: 'Tactile Switch 4 ขา (A1-A2 เชื่อมถึงกัน)',
    span: 1.4,
    defaultProps: { pressed: false },
    propSchema: [{ key: 'pressed', label: 'กดสวิตช์ค้างไว้', type: 'checkbox' }],
    pins: [
      { id: 'A1', label: 'A1', x: -0.567, y: 1.041, z: -0.569 },
      { id: 'A2', label: 'A2', x: 0.567, y: 1.041, z: -0.569 },
      { id: 'B1', label: 'B1', x: -0.567, y: 1.041, z: 0.569 },
      { id: 'B2', label: 'B2', x: 0.567, y: 1.041, z: 0.569 }
    ]
  }),

  diode: makeGlbSpec({
    id: 'diode', file: 'diode', name: 'ไดโอด 1N4007 (Diode)',
    category: 'ชิ้นส่วนขาเสียบ', desc: 'ไดโอดเรียงกระแส ยอมให้ไฟไหลทางเดียว (A → K)',
    span: 1.5,
    defaultProps: { model: '1N4007 (1A 1000V)' },
    propSchema: [{ key: 'model', label: 'เบอร์ไดโอด', type: 'select', options: ['1N4007 (1A 1000V)', '1N4148 (Switching)', '1N5819 (Schottky)'] }],
    pins: [
      { id: 'A', label: 'Anode (+)', x: -0.69, y: 0.646, z: 0 },
      { id: 'K', label: 'Cathode (-)', x: 0.69, y: 0.646, z: 0 }
    ]
  }),

  transistor: makeGlbSpec({
    id: 'transistor', file: 'transistor', name: 'ทรานซิสเตอร์ BC327',
    category: 'ชิ้นส่วนขาเสียบ', desc: 'ทรานซิสเตอร์ 3 ขา (C, B, E)',
    span: 1.4,
    defaultProps: { model: 'BC327 (PNP)' },
    propSchema: [{ key: 'model', label: 'เบอร์ทรานซิสเตอร์', type: 'select', options: ['BC327 (PNP)', 'BC547 (NPN)', '2N2222 (NPN)'] }],
    pins: [
      { id: 'C', label: 'Collector (C)', x: -0.345, y: 1.385, z: 0.644 },
      { id: 'B', label: 'Base (B)', x: 0, y: 1.385, z: 0.644 },
      { id: 'E', label: 'Emitter (E)', x: 0.345, y: 1.385, z: 0.644 }
    ]
  }),

  capacitor: makeGlbSpec({
    id: 'capacitor', file: 'capacitor', name: 'ตัวเก็บประจุ 10 µF 25V',
    category: 'ชิ้นส่วนขาเสียบ', desc: 'ตัวเก็บประจุอิเล็กโทรไลต์ (ปรับค่าความจุ µF ได้)',
    span: 1.4,
    defaultProps: { capacitance: 10 },
    propSchema: [{ key: 'capacitance', label: 'ค่าความจุ (µF)', type: 'number', min: 1, max: 10000, step: 1 }],
    pins: [
      { id: 'PLUS', label: 'ขั้ว + (Anode)', x: -0.343, y: 0.02, z: 0.071 },
      { id: 'MINUS', label: 'ขั้ว - (Cathode)', x: 0.343, y: 0.02, z: 0.071 }
    ]
  }),

  multimeter: makeGlbSpec({
    id: 'multimeter', file: 'multimeter', name: 'Digital Multimeter',
    category: 'เครื่องมือวัด', desc: 'มัลติมิเตอร์พร้อมสายโพรบแดง-ดำ 3D (คลิกลากสายไปแตะขาอุปกรณ์)',
    span: 3.8,
    defaultProps: { mode: 'DCV (แรงดันไฟตรง)', jack: 'VΩ (แรงดัน/โอห์ม)', currentJack: 'mA', connected: true },
    propSchema: [
      { key: 'mode', label: 'โหมดวัด (Selector)', type: 'select', options: ['OFF', 'DCV (แรงดันไฟตรง)', 'ACV (แรงดันไฟสลับ)', 'DCA (กระแสตรง)', 'ACA (กระแสสลับ)', 'Ω (ความต้านทาน)', 'µF (ความจุ)', 'continuity (ความต่อเนื่อง)'] },
      { key: 'jack', label: 'ช่องเสียบสายแดง', type: 'select', options: ['VΩ (แรงดัน/โอห์ม)', '10A', 'mA'] },
      { key: 'currentJack', label: 'ช่องวัดกระแส', type: 'select', options: ['10A', 'mA'] },
      { key: 'connected', label: 'เชื่อมต่อ Digital Multimeter', type: 'checkbox' }
    ],
    decorate: function (group) {
      group.userData.probes = [];
      group.userData.probeConnections = {};
      const scr = createCanvasScreen(256, 128);
      const lcdMat = new THREE.MeshBasicMaterial({
        map: scr.texture,
        color: 0xffffff,
        transparent: false,
        opacity: 1,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
        side: THREE.DoubleSide
      });
      const lcd = new THREE.Mesh(new THREE.PlaneGeometry(1.20, 0.58), lcdMat);
      lcd.rotation.x = -Math.PI / 2;
      lcd.position.set(0, 0.592, -1.06);
      lcd.renderOrder = 10;
      group.add(lcd);

      group.userData.updateLcd = function (valStr, modeStr) {
        const display = String(valStr || 'OL');
        const parsed = display.match(/^(-?(?:\d+(?:\.\d+)?|\.\d+))\s*(.*)$/);
        const reading = parsed ? parsed[1] : display;
        const unit = parsed ? parsed[2] : '';
        scr.ctx.textAlign = 'center';
        scr.ctx.textBaseline = 'middle';
        scr.ctx.fillStyle = '#c9d2bd';
        scr.ctx.fillRect(0, 0, 256, 128);
        scr.ctx.fillStyle = '#09090b';
        scr.ctx.font = 'bold 14px sans-serif';
        scr.ctx.fillText('Auto', 128, 16);
        const maxTextWidth = 224;
        scr.ctx.font = 'bold 48px monospace';
        const readingWidth = scr.ctx.measureText(reading).width;
        const readingFontSize = Math.min(48, Math.max(20, 48 * maxTextWidth / readingWidth));
        scr.ctx.font = 'bold ' + readingFontSize + 'px monospace';
        scr.ctx.fillText(reading, 128, 61);
        if (unit) {
          scr.ctx.font = 'bold 18px monospace';
          const unitWidth = scr.ctx.measureText(unit).width;
          if (unitWidth > maxTextWidth) {
            scr.ctx.font = 'bold ' + Math.max(12, 18 * maxTextWidth / unitWidth) + 'px monospace';
          }
          scr.ctx.fillText(unit, 128, 91);
        }
        scr.ctx.font = 'bold 12px sans-serif';
        scr.ctx.fillText(modeStr || 'DCV', 128, 116);
        scr.ctx.textAlign = 'left';
        scr.ctx.textBaseline = 'alphabetic';
        scr.texture.needsUpdate = true;
      };
      group.userData.updateLcd('0.00 V', 'DCV');

      function addProbe(startVec, endVec, hexColor) {
        const exit = startVec.clone();
        exit.z += 0.75;
        exit.y += 0.2;
        const mid = new THREE.Vector3().addVectors(exit, endVec).multiplyScalar(0.5);
        mid.z += 0.35;
        mid.y += 0.2;
        const leadMaterial = new THREE.MeshBasicMaterial({
          color: hexColor,
          transparent: false,
          opacity: 1,
          toneMapped: false
        });
        const cord = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3([startVec, exit, mid, endVec]), 24, 0.04, 8, false),
          leadMaterial
        );
        const handle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.07, 0.55, 12),
          leadMaterial
        );
        handle.rotation.x = Math.PI / 2;
        handle.position.set(endVec.x, 0.14, endVec.z + 0.25);

        const tip = new THREE.Mesh(
          new THREE.CylinderGeometry(0.01, 0.025, 0.28, 10),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
        );
        tip.rotation.x = Math.PI / 2;
        tip.position.set(endVec.x, 0.14, endVec.z + 0.65);
        const hitArea = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 12, 12),
          new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
        );
        hitArea.position.copy(tip.position);
        const probe = {
          id: hexColor === 0xdc2626 ? 'VPLUS' : 'COM',
          origin: startVec.clone(),
          cord: cord,
          handle: handle,
          tip: tip,
          tipContact: new THREE.Vector3(0, 0.14, 0),
          hitArea: hitArea
        };
        hitArea.userData.probeRef = probe;
        group.add(cord, handle, tip, hitArea);
        group.userData.probes.push(probe);
      }

      addProbe(new THREE.Vector3(-0.18, 0.32, 1.32), new THREE.Vector3(-0.75, 0.14, 1.95), 0x18181b);
      addProbe(new THREE.Vector3(0.32, 0.32, 1.32), new THREE.Vector3(0.75, 0.14, 1.95), 0xdc2626);
    },
    pins: [
      { id: 'COM', label: 'COM (ปลายสายดำ -)', x: -0.86, y: 0.461, z: 1.748 },
      { id: 'VPLUS', label: 'VΩmA (ปลายสายแดง +)', x: 0.86, y: 0.461, z: 1.748 }
    ]
  })
};
