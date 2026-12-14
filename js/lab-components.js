// คลังโมเดลอุปกรณ์ 3D สำหรับห้องทดลอง IoT (Three.js Procedural 3D)
window.LAB_COMPONENTS = {
  esp32: {
    id: 'esp32',
    name: 'ESP32 DevKit V1',
    category: 'บอร์ดไมโครคอนโทรลเลอร์',
    desc: 'บอร์ด Wi-Fi + Bluetooth 30 ขา ระดับลอจิก 3.3V',
    pins: [
      { id: '3V3', label: '3V3 (3.3V)', x: -1.15, y: 0.28, z: 1.55, voltage: 3.3 },
      { id: 'GND1', label: 'GND', x: -1.15, y: 0.28, z: 1.15, voltage: 0 },
      { id: 'D15', label: 'D15', x: -1.15, y: 0.28, z: 0.75 },
      { id: 'D2', label: 'D2 (LED)', x: -1.15, y: 0.28, z: 0.35 },
      { id: 'D4', label: 'D4', x: -1.15, y: 0.28, z: -0.05 },
      { id: 'D5', label: 'D5', x: -1.15, y: 0.28, z: -0.45 },
      { id: 'D18', label: 'D18', x: -1.15, y: 0.28, z: -0.85 },
      { id: 'D19', label: 'D19', x: -1.15, y: 0.28, z: -1.25 },
      { id: 'VIN', label: 'VIN (5V)', x: 1.15, y: 0.28, z: 1.55, voltage: 5.0 },
      { id: 'GND2', label: 'GND', x: 1.15, y: 0.28, z: 1.15, voltage: 0 },
      { id: 'D13', label: 'D13', x: 1.15, y: 0.28, z: 0.75 },
      { id: 'D12', label: 'D12', x: 1.15, y: 0.28, z: 0.35 },
      { id: 'D14', label: 'D14', x: 1.15, y: 0.28, z: -0.05 },
      { id: 'D27', label: 'D27', x: 1.15, y: 0.28, z: -0.45 },
      { id: 'D34', label: 'D34 (ADC)', x: 1.15, y: 0.28, z: -0.85 },
      { id: 'D35', label: 'D35 (ADC)', x: 1.15, y: 0.28, z: -1.25 }
    ],
    buildMesh: function () {
      const group = new THREE.Group();
      // แผ่น PCB สีดำด้าน
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.16, 4.2),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
      );
      pcb.position.y = 0.15;
      pcb.castShadow = true;
      group.add(pcb);

      // ชิปโมดูล ESP-WROOM-32 สีเงิน
      const shield = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 0.22, 1.8),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.7, roughness: 0.3 })
      );
      shield.position.set(0, 0.32, -0.75);
      group.add(shield);

      // สายอากาศ PCB ด้านบน
      const ant = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 0.05, 0.5),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
      );
      ant.position.set(0, 0.24, -1.85);
      group.add(ant);

      // พอร์ต Micro USB
      const usb = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.26, 0.55),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.2 })
      );
      usb.position.set(0, 0.3, 1.95);
      group.add(usb);

      // หลอด LED On-board (D2)
      const ledMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, emissive: 0x000000 });
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.22), ledMat);
      led.position.set(0.45, 0.28, 1.15);
      group.add(led);
      group.userData.onboardLed = ledMat;

      return group;
    }
  },

  uno: {
    id: 'uno',
    name: 'Arduino Uno R3',
    category: 'บอร์ดไมโครคอนโทรลเลอร์',
    desc: 'บอร์ดมาตรฐาน ATmega328P ระดับลอจิก 5V',
    pins: [
      { id: '5V', label: '5V', x: -1.65, y: 0.38, z: 0.3, voltage: 5.0 },
      { id: '3V3', label: '3.3V', x: -1.65, y: 0.38, z: -0.1, voltage: 3.3 },
      { id: 'GND', label: 'GND', x: -1.65, y: 0.38, z: 0.7, voltage: 0 },
      { id: 'A0', label: 'A0', x: -1.65, y: 0.38, z: 1.3 },
      { id: 'D2', label: 'D2', x: 1.65, y: 0.38, z: 1.3 },
      { id: 'D3', label: 'D3 (PWM)', x: 1.65, y: 0.38, z: 0.9 },
      { id: 'D9', label: 'D9 (PWM)', x: 1.65, y: 0.38, z: -0.3 },
      { id: 'D13', label: 'D13 (LED)', x: 1.65, y: 0.38, z: -1.3 }
    ],
    buildMesh: function () {
      const group = new THREE.Group();
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(3.8, 0.16, 4.8),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45 })
      );
      pcb.position.y = 0.15;
      pcb.castShadow = true;
      group.add(pcb);

      // USB Type-B
      const usb = new THREE.Mesh(
        new THREE.BoxGeometry(1.0, 0.75, 1.1),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.25 })
      );
      usb.position.set(-0.85, 0.55, -2.0);
      group.add(usb);

      // DC Jack
      const dc = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 0.7, 1.0),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
      );
      dc.position.set(1.05, 0.52, -2.0);
      group.add(dc);

      // ชิป DIP ATmega328P
      const ic = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.22, 2.2),
        new THREE.MeshStandardMaterial({ color: 0x1e293b })
      );
      ic.position.set(0.45, 0.3, 0.55);
      group.add(ic);

      // แถบ Header ดำ
      const hLeft = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.35, 3.2), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
      hLeft.position.set(-1.65, 0.35, 0.3);
      const hRight = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.35, 3.6), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
      hRight.position.set(1.65, 0.35, 0.1);
      group.add(hLeft, hRight);

      return group;
    }
  },

  led: {
    id: 'led',
    name: 'หลอดไฟ LED (สีแดง)',
    category: 'เอาต์พุต / แสดงผล',
    desc: 'หลอด LED 5mm พร้อมตัวต้านทานในตัว (ต่อขั้ว + เข้า GPIO)',
    pins: [
      { id: 'ANODE', label: 'ขา + (Anode)', x: -0.35, y: 0.22, z: 0.7 },
      { id: 'CATHODE', label: 'ขา - (GND)', x: 0.35, y: 0.22, z: 0.7 }
    ],
    buildMesh: function () {
      const group = new THREE.Group();
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 0.14, 1.6),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
      );
      base.position.y = 0.12;
      group.add(base);

      const bulbMat = new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0x000000,
        transparent: true,
        opacity: 0.9
      });
      const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.65, 20), bulbMat);
      bulb.position.set(0, 0.55, -0.15);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 16), bulbMat);
      dome.position.set(0, 0.87, -0.15);
      group.add(bulb, dome);
      group.userData.bulbMat = bulbMat;

      return group;
    }
  },

  button: {
    id: 'button',
    name: 'ปุ่มกด (Push Button)',
    category: 'เซนเซอร์ / อินพุต',
    desc: 'สวิตช์กดติดปล่อยดับ (คลิกปุ่มบนโต๊ะเพื่อจำลองการกด)',
    pins: [
      { id: 'SIG', label: 'ขา A (Signal)', x: -0.45, y: 0.22, z: 0.75 },
      { id: 'GND', label: 'ขา B (GND)', x: 0.45, y: 0.22, z: 0.75 }
    ],
    buildMesh: function () {
      const group = new THREE.Group();
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.16, 1.6),
        new THREE.MeshStandardMaterial({ color: 0x1e3a8a })
      );
      base.position.y = 0.12;
      group.add(base);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.25, 0.95),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.5 })
      );
      body.position.set(0, 0.3, -0.1);
      group.add(body);

      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.28, 20),
        new THREE.MeshStandardMaterial({ color: 0xf97316 })
      );
      cap.position.set(0, 0.5, -0.1);
      group.add(cap);
      group.userData.cap = cap;

      return group;
    }
  },

  pot: {
    id: 'pot',
    name: 'ตัวต้านทานปรับค่าได้ 10kΩ',
    category: 'เซนเซอร์ / อินพุต',
    desc: 'Potentiometer 3 ขา ส่งสัญญาณ Analog 0 – 3.3V',
    pins: [
      { id: 'VCC', label: 'VCC (3.3V)', x: -0.5, y: 0.22, z: 0.85 },
      { id: 'SIG', label: 'OUT (Analog)', x: 0, y: 0.22, z: 0.85 },
      { id: 'GND', label: 'GND', x: 0.5, y: 0.22, z: 0.85 }
    ],
    buildMesh: function () {
      const group = new THREE.Group();
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 0.16, 1.8),
        new THREE.MeshStandardMaterial({ color: 0x0284c7 })
      );
      base.position.y = 0.12;
      group.add(base);

      const knob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.5, 0.65, 24),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
      );
      knob.position.set(0, 0.52, -0.1);
      group.add(knob);
      group.userData.knob = knob;

      return group;
    }
  },

  ultrasonic: {
    id: 'ultrasonic',
    name: 'เซนเซอร์ HC-SR04',
    category: 'เซนเซอร์ / อินพุต',
    desc: 'เซนเซอร์วัดระยะทางคลื่นอัลตราโซนิก 2 – 400 cm',
    pins: [
      { id: 'VCC', label: 'VCC (5V/3.3V)', x: -0.6, y: 0.24, z: 0.75 },
      { id: 'TRIG', label: 'TRIG', x: -0.2, y: 0.24, z: 0.75 },
      { id: 'ECHO', label: 'ECHO', x: 0.2, y: 0.24, z: 0.75 },
      { id: 'GND', label: 'GND', x: 0.6, y: 0.24, z: 0.75 }
    ],
    buildMesh: function () {
      const group = new THREE.Group();
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(2.8, 0.16, 1.3),
        new THREE.MeshStandardMaterial({ color: 0x1d4ed8 })
      );
      pcb.position.y = 0.14;
      group.add(pcb);

      const eyeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });
      const innerMat = new THREE.MeshStandardMaterial({ color: 0x1e293b });

      [-0.72, 0.72].forEach(offsetX => {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.75, 24), eyeMat);
        cyl.position.set(offsetX, 0.55, -0.1);
        const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.77, 20), innerMat);
        hole.position.set(offsetX, 0.55, -0.1);
        group.add(cyl, hole);
      });

      return group;
    }
  },

  dht11: {
    id: 'dht11',
    name: 'เซนเซอร์ DHT11',
    category: 'เซนเซอร์ / อินพุต',
    desc: 'เซนเซอร์วัดอุณหภูมิ (0–50°C) และความชื้นสัมพัทธ์',
    pins: [
      { id: 'VCC', label: 'VCC (+)', x: -0.4, y: 0.22, z: 0.85 },
      { id: 'DATA', label: 'DATA (OUT)', x: 0, y: 0.22, z: 0.85 },
      { id: 'GND', label: 'GND (-)', x: 0.4, y: 0.22, z: 0.85 }
    ],
    buildMesh: function () {
      const group = new THREE.Group();
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.15, 1.8),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
      );
      pcb.position.y = 0.12;
      group.add(pcb);

      const box = new THREE.Mesh(
        new THREE.BoxGeometry(1.05, 0.45, 1.15),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.35 })
      );
      box.position.set(0, 0.42, -0.15);
      group.add(box);

      return group;
    }
  },

  relay: {
    id: 'relay',
    name: 'โมดูลรีเลย์ 1 ช่อง (5V)',
    category: 'เอาต์พุต / แสดงผล',
    desc: 'สวิตช์แม่เหล็กไฟฟ้าสำหรับควบคุมโหลดไฟฟ้ากำลังสูง',
    pins: [
      { id: 'VCC', label: 'DC+', x: -0.5, y: 0.24, z: 1.15 },
      { id: 'GND', label: 'DC-', x: 0, y: 0.24, z: 1.15 },
      { id: 'IN', label: 'IN (Signal)', x: 0.5, y: 0.24, z: 1.15 }
    ],
    buildMesh: function () {
      const group = new THREE.Group();
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.16, 2.5),
        new THREE.MeshStandardMaterial({ color: 0x991b1b })
      );
      pcb.position.y = 0.14;
      group.add(pcb);

      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(1.25, 0.95, 1.45),
        new THREE.MeshStandardMaterial({ color: 0x0284c7 })
      );
      cube.position.set(0, 0.65, -0.15);
      group.add(cube);

      return group;
    }
  },

  multimeter: {
    id: 'multimeter',
    name: 'ดิจิทัลมัลติมิเตอร์',
    category: 'เครื่องมือวัด',
    desc: 'วัดแรงดันไฟตรง DCV อัตโนมัติ (ต่อสายแดง V+ และสายดำ COM)',
    pins: [
      { id: 'COM', label: 'COM (สายดำ -)', x: -0.45, y: 0.32, z: 1.65 },
      { id: 'VPLUS', label: 'VΩmA (สายแดง +)', x: 0.45, y: 0.32, z: 1.65 }
    ],
    buildMesh: function () {
      const group = new THREE.Group();
      // ตัวเครื่องสีส้ม-เหลืองกันกระแทก
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.45, 3.8),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 })
      );
      body.position.y = 0.24;
      body.castShadow = true;
      group.add(body);

      const inner = new THREE.Mesh(
        new THREE.BoxGeometry(1.95, 0.48, 3.45),
        new THREE.MeshStandardMaterial({ color: 0x1e293b })
      );
      inner.position.y = 0.25;
      group.add(inner);

      // หน้าจอ LCD (วาดตัวเลขด้วย CanvasTexture)
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      const tex = new THREE.CanvasTexture(canvas);

      function updateLcd(text) {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(0, 0, 256, 128);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, 248, 120);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(text, 232, 82);
        tex.needsUpdate = true;
      }
      updateLcd('0.00 V');

      const lcd = new THREE.Mesh(
        new THREE.PlaneGeometry(1.55, 0.78),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      lcd.rotation.x = -Math.PI / 2;
      lcd.position.set(0, 0.51, -1.0);
      group.add(lcd);

      // ลูกบิดเลือกย่านวัด
      const dial = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.55, 0.16, 24),
        new THREE.MeshStandardMaterial({ color: 0x334155 })
      );
      dial.position.set(0, 0.52, 0.25);
      group.add(dial);

      group.userData.updateLcd = updateLcd;
      return group;
    }
  }
};
