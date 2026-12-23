function escapeSensorSvg(value) {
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

function buildSensorDiagram(model, wiring) {
  const colors = ['#1e3a8a', '#f97316', '#0891b2', '#16a34a', '#7c3aed', '#db2777'];
  const height = 110 + wiring.length * 36;
  const rows = wiring.map(function (wire, index) {
    const y = 82 + index * 36;
    const color = colors[index % colors.length];
    return '<text x="44" y="' + (y + 5) + '" fill="var(--text)" font-size="15">' + escapeSensorSvg(wire.sensorPin) + '</text>' +
      '<line x1="260" y1="' + y + '" x2="500" y2="' + y + '" stroke="' + color + '" stroke-width="3"/>' +
      '<circle cx="260" cy="' + y + '" r="4" fill="' + color + '"/><circle cx="500" cy="' + y + '" r="4" fill="' + color + '"/>' +
      '<text x="520" y="' + (y + 5) + '" fill="var(--text)" font-size="15">' + escapeSensorSvg(wire.esp32Pin) + '</text>';
  }).join('');

  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ' + height + '" role="img" aria-label="' + escapeSensorSvg(model + ' pin wiring to ESP32') + '">' +
    '<rect x="12" y="24" width="300" height="' + (height - 44) + '" rx="14" fill="var(--card)" stroke="var(--border)" stroke-width="2"/>' +
    '<rect x="448" y="24" width="300" height="' + (height - 44) + '" rx="14" fill="var(--card)" stroke="var(--border)" stroke-width="2"/>' +
    '<text x="32" y="55" fill="var(--primary-dark)" font-size="17" font-weight="700">' + escapeSensorSvg(model) + '</text>' +
    '<text x="472" y="55" fill="var(--primary-dark)" font-size="17" font-weight="700">ESP32 30-Pin</text>' +
    rows + '</svg>';
}

function createSensorRecord(sensor) {
  return Object.assign({}, sensor, {
    svgDiagram: buildSensorDiagram(sensor.model, sensor.wiring)
  });
}

window.SENSORS_DATA = [
  createSensorRecord({
    id: 'hc-sr04',
    modelIds: ['ultrasonic'],
    category: 'วัดระยะและตรวจจับวัตถุ',
    name: 'เซนเซอร์วัดระยะอัลตราโซนิค',
    model: 'HC-SR04',
    principle: 'ส่งคลื่นอัลตราโซนิคออกจาก Trig แล้ววัดเวลาที่สัญญาณสะท้อนกลับเข้าขา Echo เพื่อนำมาคำนวณระยะทาง',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: 'VIN / 5V', note: 'จ่ายไฟตามสเปกของโมดูล; HC-SR04 ทั่วไปใช้ 5V' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'Trig', esp32Pin: 'GPIO5', note: 'สัญญาณทริกเกอร์ 3.3V; GPIO5 เป็น strapping pin บางบอร์ด อย่าให้วงจรดึงระดับผิดช่วงบูต' },
      { sensorPin: 'Echo', esp32Pin: 'GPIO18', note: 'ถ้า Echo เป็น 5V ให้ใช้วงจรแบ่งแรงดัน/level shifter ก่อนเข้า GPIO18' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติม (ใช้ pulseIn จาก Arduino Core)',
    code: `const int TRIG_PIN = 5;
const int ECHO_PIN = 18;

void setup() {
  Serial.begin(115200);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  unsigned long duration = pulseIn(ECHO_PIN, HIGH, 30000UL);
  if (duration == 0) {
    Serial.println("No echo (timeout)");
  } else {
    float distanceCm = duration * 0.0343f / 2.0f;
    Serial.printf("Distance: %.1f cm\\n", distanceCm);
  }
  delay(300);
}`,
    serialOutput: '115200 baud\nDistance: 42.6 cm\nDistance: 42.4 cm\nNo echo (timeout)'
  }),
  createSensorRecord({
    id: 'ir-obstacle',
    modelIds: ['ir'],
    category: 'วัดระยะและตรวจจับวัตถุ',
    name: 'เซนเซอร์ตรวจจับสิ่งกีดขวางอินฟราเรด',
    model: 'IR Obstacle Sensor',
    principle: 'ส่งแสงอินฟราเรดและตรวจแสงสะท้อนจากวัตถุ โดยเอาต์พุตดิจิทัลเปลี่ยนสถานะเมื่อวัตถุอยู่ในระยะที่ปรับไว้',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3', note: 'จ่าย 3.3V เพื่อให้ระดับ OUT เหมาะกับ ESP32' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'OUT', esp32Pin: 'GPIO23', note: 'เอาต์พุตดิจิทัล; ตรวจ active LOW/HIGH ตามรุ่นโมดูล' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติม (ใช้ digitalRead จาก Arduino Core)',
    code: `const int IR_PIN = 23;

void setup() {
  Serial.begin(115200);
  pinMode(IR_PIN, INPUT);
}

void loop() {
  int state = digitalRead(IR_PIN);
  if (state == LOW) {
    Serial.println("Obstacle detected (active LOW)");
  } else {
    Serial.println("Path clear");
  }
  delay(250);
}`,
    serialOutput: '115200 baud\nPath clear\nObstacle detected (active LOW)\nPath clear'
  }),
  createSensorRecord({
    id: 'pir-hc-sr501',
    modelIds: ['pir'],
    category: 'วัดระยะและตรวจจับวัตถุ',
    name: 'เซนเซอร์ตรวจจับความเคลื่อนไหว',
    model: 'PIR HC-SR501',
    principle: 'ตรวจจับการเปลี่ยนแปลงรังสีอินฟราเรดจากวัตถุอุ่นที่เคลื่อนผ่านบริเวณตรวจจับ แล้วส่งสถานะดิจิทัล HIGH/LOW',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3 / VIN', note: 'ใช้ 3V3 เมื่อโมดูลรองรับ; หากจ่าย VIN ให้ตรวจว่า OUT ไม่เกิน 3.3V' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'OUT', esp32Pin: 'GPIO13', note: 'เอาต์พุตต้องไม่เกินระดับลอจิก 3.3V ของ ESP32' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติม (ใช้ digitalRead จาก Arduino Core)',
    code: `const int PIR_PIN = 13;

void setup() {
  Serial.begin(115200);
  pinMode(PIR_PIN, INPUT);
  Serial.println("PIR warming up...");
  delay(30000);
  Serial.println("PIR ready");
}

void loop() {
  if (digitalRead(PIR_PIN) == HIGH) {
    Serial.println("Motion detected");
  } else {
    Serial.println("No motion");
  }
  delay(500);
}`,
    serialOutput: '115200 baud\nPIR warming up...\nPIR ready\nNo motion\nMotion detected'
  }),
  createSensorRecord({
    id: 'dht22-dht11',
    modelIds: ['dht11', 'dht22'],
    category: 'สภาพอากาศ แก๊ส และแสง',
    name: 'เซนเซอร์วัดอุณหภูมิและความชื้น',
    model: 'DHT22 / DHT11',
    principle: 'วัดอุณหภูมิและความชื้นสัมพัทธ์ แล้วส่งข้อมูลแบบดิจิทัลผ่านสาย DATA โดยต้องเว้นช่วงการอ่านตามข้อกำหนดของรุ่น',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3', note: 'ใช้แรงดัน 3.3V; โมดูลสำเร็จรูปอาจมี pull-up ในตัว' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'DATA', esp32Pin: 'GPIO4', note: 'หากเป็นตัวเซนเซอร์เปล่า ให้เพิ่ม pull-up 4.7–10kΩ จาก DATA ไป 3V3' }
    ],
    library: 'DHT sensor library by Adafruit และ Adafruit Unified Sensor',
    code: `#include <DHT.h>

const int DHT_PIN = 4;
#define DHT_TYPE DHT22  // เปลี่ยนเป็น DHT11 ให้ตรงกับรุ่นจริง
DHT dht(DHT_PIN, DHT_TYPE);

void setup() {
  Serial.begin(115200);
  dht.begin();
}

void loop() {
  float humidity = dht.readHumidity();
  float temperature = dht.readTemperature();

  if (isnan(humidity) || isnan(temperature)) {
    Serial.println("DHT read failed");
  } else {
    Serial.printf("Temperature: %.1f C, Humidity: %.1f %%\\n",
                  temperature, humidity);
  }
  delay(2000);
}`,
    serialOutput: '115200 baud\nTemperature: 28.4 C, Humidity: 67.2 %\nTemperature: 28.5 C, Humidity: 67.0 %'
  }),
  createSensorRecord({
    id: 'mq-2',
    modelIds: ['gas'],
    category: 'สภาพอากาศ แก๊ส และแสง',
    name: 'เซนเซอร์ตรวจจับควันและแก๊ส',
    model: 'MQ-2 Gas Sensor',
    principle: 'ชั้นตรวจจับก๊าซเปลี่ยนความต้านทานเมื่อสัมผัสควันหรือก๊าซไวไฟ โมดูลให้ค่า Analog และอาจมีเอาต์พุต Digital จากตัวเปรียบเทียบ',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: 'VIN / 5V', note: 'ฮีตเตอร์ของ MQ-2 หลายรุ่นต้องใช้ 5V; ตรวจสเปกโมดูล' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'AO', esp32Pin: 'GPIO34 (ADC1)', note: 'ถ้า AO อาจเกิน 3.3V ต้องแบ่งแรงดันก่อนเข้า ADC' },
      { sensorPin: 'DO', esp32Pin: 'GPIO27', note: 'ตรวจแรงดัน HIGH; ใช้ level shifter/แบ่งแรงดันหากเกิน 3.3V' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติม (ใช้ analogRead และ digitalRead); ต้องอุ่นและปรับเทียบตามคู่มือ',
    code: `const int MQ2_AO_PIN = 34;
const int MQ2_DO_PIN = 27;

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
  pinMode(MQ2_DO_PIN, INPUT);
  Serial.println("MQ-2 warming up; readings are not calibrated");
}

void loop() {
  int raw = analogRead(MQ2_AO_PIN);
  int alarm = digitalRead(MQ2_DO_PIN);
  Serial.printf("AO raw: %d, DO: %s\\n",
                raw, alarm == LOW ? "LOW" : "HIGH");
  delay(1000);
}`,
    serialOutput: '115200 baud\nMQ-2 warming up; readings are not calibrated\nAO raw: 812, DO: HIGH\nAO raw: 790, DO: HIGH'
  }),
  createSensorRecord({
    id: 'ldr-module',
    modelIds: ['ldr'],
    category: 'สภาพอากาศ แก๊ส และแสง',
    name: 'เซนเซอร์วัดความเข้มแสง',
    model: 'LDR Module',
    principle: 'ความต้านทานของ LDR เปลี่ยนตามปริมาณแสง โมดูลแปลงเป็นแรงดัน Analog และอาจมีเอาต์พุต Digital ที่ตั้ง threshold ได้',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3', note: 'จ่าย 3.3V เพื่อจำกัดระดับเอาต์พุตให้ปลอดภัย' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'AO', esp32Pin: 'GPIO35 (ADC1)', note: 'ขา input-only; ตรวจให้ AO อยู่ในช่วง 0–3.3V' },
      { sensorPin: 'DO', esp32Pin: 'GPIO26', note: 'เอาต์พุตดิจิทัลจาก threshold ของโมดูล' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติม (ใช้ analogRead และ digitalRead จาก Arduino Core)',
    code: `const int LDR_AO_PIN = 35;
const int LDR_DO_PIN = 26;

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
  pinMode(LDR_DO_PIN, INPUT);
}

void loop() {
  int lightRaw = analogRead(LDR_AO_PIN);
  int thresholdState = digitalRead(LDR_DO_PIN);
  Serial.printf("Light ADC: %d, DO: %s\\n",
                lightRaw, thresholdState == LOW ? "LOW" : "HIGH");
  delay(500);
}`,
    serialOutput: '115200 baud\nLight ADC: 2870, DO: HIGH\nLight ADC: 934, DO: LOW'
  }),
  createSensorRecord({
    id: 'soil-moisture',
    modelIds: ['soil'],
    category: 'น้ำ ความชื้นดิน และเกษตรอัจฉริยะ',
    name: 'เซนเซอร์วัดความชื้นในดิน',
    model: 'Soil Moisture Sensor',
    principle: 'อ่านการเปลี่ยนแปลงแรงดันจากหัววัดในดินผ่านเอาต์พุต Analog และเปรียบเทียบสถานะเปียก/แห้งผ่านเอาต์พุต Digital',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3', note: 'ใช้ 3.3V เพื่อให้ AO/DO ไม่เกินระดับ GPIO' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'AO', esp32Pin: 'GPIO32 (ADC1)', note: 'คาลิเบรตค่าแห้ง/เปียกกับหัววัดและดินจริง' },
      { sensorPin: 'DO', esp32Pin: 'GPIO25', note: 'สถานะ HIGH/LOW ขึ้นกับการตั้ง potentiometer และรุ่นโมดูล' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติม (ใช้ analogRead และ digitalRead จาก Arduino Core)',
    code: `const int SOIL_AO_PIN = 32;
const int SOIL_DO_PIN = 25;

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
  pinMode(SOIL_DO_PIN, INPUT);
}

void loop() {
  int raw = analogRead(SOIL_AO_PIN);
  int thresholdState = digitalRead(SOIL_DO_PIN);
  Serial.printf("Soil ADC: %d, DO: %s\\n",
                raw, thresholdState == LOW ? "LOW" : "HIGH");
  delay(1000);
}`,
    serialOutput: '115200 baud\nSoil ADC: 3012, DO: HIGH\nSoil ADC: 1420, DO: LOW'
  }),
  createSensorRecord({
    id: 'raindrop-module',
    modelIds: ['rain'],
    category: 'น้ำ ความชื้นดิน และเกษตรอัจฉริยะ',
    name: 'เซนเซอร์ตรวจจับน้ำฝน',
    model: 'Raindrop Sensor Module',
    principle: 'แผ่นตรวจจับเปลี่ยนค่าการนำไฟฟ้าเมื่อมีหยดน้ำ โมดูลส่งค่า Analog ตามระดับสัญญาณและค่า Digital ตาม threshold ที่ตั้งไว้',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3', note: 'ใช้ 3.3V เพื่อให้ระดับเอาต์พุตเหมาะกับ ESP32' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'AO', esp32Pin: 'GPIO33 (ADC1)', note: 'ตรวจให้แรงดัน AO อยู่ในช่วง 0–3.3V' },
      { sensorPin: 'DO', esp32Pin: 'GPIO14', note: 'สถานะขึ้นกับ threshold และรุ่นโมดูล' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติม (ใช้ analogRead และ digitalRead จาก Arduino Core)',
    code: `const int RAIN_AO_PIN = 33;
const int RAIN_DO_PIN = 14;

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
  pinMode(RAIN_DO_PIN, INPUT);
}

void loop() {
  int raw = analogRead(RAIN_AO_PIN);
  int thresholdState = digitalRead(RAIN_DO_PIN);
  Serial.printf("Rain ADC: %d, DO: %s\\n",
                raw, thresholdState == LOW ? "LOW" : "HIGH");
  delay(500);
}`,
    serialOutput: '115200 baud\nRain ADC: 3580, DO: HIGH\nRain ADC: 640, DO: LOW'
  }),
  createSensorRecord({
    id: 'tds-module',
    modelIds: [],
    category: 'น้ำ ความชื้นดิน และเกษตรอัจฉริยะ',
    name: 'เซนเซอร์วัดค่าความนำไฟฟ้า/ปุ๋ยในน้ำ',
    model: 'TDS Sensor Module',
    principle: 'วัดการนำไฟฟ้าของสารละลายแล้วประเมินปริมาณของแข็งที่ละลายอยู่ (TDS) ค่าจริงต้องชดเชยอุณหภูมิและคาลิเบรตตามหัววัด',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3', note: 'ใช้ 3.3V หากโมดูลรองรับ; ตรวจสเปกและช่วงแรงดัน AO' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'AO', esp32Pin: 'GPIO36 (VP / ADC1)', note: 'อินพุตเท่านั้น; ห้ามให้แรงดันเกิน 3.3V' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติมสำหรับการอ่าน ADC; สูตรแปลงเป็น ppm ต้องอิงรุ่นและการคาลิเบรต',
    code: `const int TDS_AO_PIN = 36;  // VP / ADC1

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
}

void loop() {
  int raw = analogRead(TDS_AO_PIN);
  float voltage = raw * (3.3f / 4095.0f);
  Serial.printf("TDS ADC: %d, voltage: %.3f V\\n", raw, voltage);
  delay(1000);
}`,
    serialOutput: '115200 baud\nTDS ADC: 1480, voltage: 1.192 V\nTDS ADC: 1492, voltage: 1.202 V'
  }),
  createSensorRecord({
    id: 'rc522-rfid',
    modelIds: ['rfid'],
    category: 'ระบุตัวตนและเสียง',
    name: 'โมดูลอ่านบัตร RFID',
    model: 'RC522 SPI',
    principle: 'สื่อสารกับแท็ก RFID ความถี่ 13.56 MHz ผ่าน SPI เพื่ออ่าน UID ของบัตรหรือแท็กที่รองรับ โดยไม่ควรใช้ UID เป็นระบบยืนยันตัวตนที่ปลอดภัยเพียงอย่างเดียว',
    wiring: [
      { sensorPin: 'SDA / SS', esp32Pin: 'GPIO5', note: 'ขาเลือกอุปกรณ์ SPI; GPIO5 เป็น strapping pin บางบอร์ด' },
      { sensorPin: 'SCK', esp32Pin: 'GPIO18', note: 'นาฬิกา SPI' },
      { sensorPin: 'MOSI', esp32Pin: 'GPIO23', note: 'ข้อมูลจาก ESP32 ไป RC522' },
      { sensorPin: 'MISO', esp32Pin: 'GPIO19', note: 'ข้อมูลจาก RC522 ไป ESP32' },
      { sensorPin: 'RST', esp32Pin: 'GPIO22', note: 'ขารีเซ็ตโมดูล' },
      { sensorPin: '3.3V / GND', esp32Pin: '3V3 / GND', note: 'RC522 ใช้ไฟ 3.3V เท่านั้น; ห้ามต่อ 5V' }
    ],
    library: 'MFRC522 by GithubCommunity (ติดตั้งผ่าน Library Manager ของ Arduino IDE)',
    code: `#include <SPI.h>
#include <MFRC522.h>

const int RFID_SS_PIN = 5;
const int RFID_RST_PIN = 22;
MFRC522 rfid(RFID_SS_PIN, RFID_RST_PIN);

void setup() {
  Serial.begin(115200);
  SPI.begin(18, 19, 23, RFID_SS_PIN);  // SCK, MISO, MOSI, SS
  rfid.PCD_Init();
  Serial.println("RC522 ready; scan a card");
}

void loop() {
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) {
    delay(50);
    return;
  }

  Serial.print("UID:");
  for (byte i = 0; i < rfid.uid.size; i++) {
    Serial.printf(" %02X", rfid.uid.uidByte[i]);
  }
  Serial.println();
  rfid.PICC_HaltA();
  rfid.PCD_StopCrypto1();
}`,
    serialOutput: '115200 baud\nRC522 ready; scan a card\nUID: 04 A1 7C 2B 91 6F 80'
  })
];

window.COMPONENT_EXAMPLES = {
  ds1307: {
    principle: 'อ่านวันและเวลาจาก RTC DS1307 ผ่านบัส I²C; โมดูล DS1307 ทั่วไปใช้ไฟ 5V และอาจมี pull-up I²C ไป 5V',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: 'VIN / 5V ตามโมดูล', note: 'DS1307 ทั่วไปต้องใช้ไฟ 5V; ตรวจรุ่นบอร์ด' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'SDA', esp32Pin: 'GPIO21 (I²C SDA)', note: 'ใช้ level shifter หาก pull-up ของโมดูลเป็น 5V' },
      { sensorPin: 'SCL', esp32Pin: 'GPIO22 (I²C SCL)', note: 'ใช้ level shifter หาก pull-up ของโมดูลเป็น 5V' }
    ],
    library: 'RTClib by Adafruit',
    code: `#include <Wire.h>
#include <RTClib.h>

RTC_DS1307 rtc;

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);
  if (!rtc.begin()) {
    Serial.println("RTC not found");
    while (true) delay(100);
  }
  if (!rtc.isrunning()) {
    rtc.adjust(DateTime(F(__DATE__), F(__TIME__)));
  }
}

void loop() {
  DateTime now = rtc.now();
  Serial.printf("%04d-%02d-%02d %02d:%02d:%02d\\n",
                now.year(), now.month(), now.day(),
                now.hour(), now.minute(), now.second());
  delay(1000);
}`,
    serialOutput: `115200 baud
2026-12-23 11:57:08
2026-12-23 11:57:09`
  },
  loadcell: {
    principle: 'โหลดเซลล์สร้างสัญญาณระดับมิลลิโวลต์ตามน้ำหนัก แล้ว HX711 ขยายและแปลงเป็นข้อมูลดิจิทัล; ต้อง tare และคาลิเบรตด้วยน้ำหนักอ้างอิง',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3', note: 'จ่าย 3.3V ให้ HX711 เพื่อให้ระดับลอจิกเข้ากับ ESP32' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'DT / DOUT', esp32Pin: 'GPIO32', note: 'ข้อมูลจาก HX711' },
      { sensorPin: 'SCK / PD_SCK', esp32Pin: 'GPIO33', note: 'สัญญาณนาฬิกา HX711' },
      { sensorPin: 'Load Cell E+/E-/A+/A-', esp32Pin: 'ขั้ว HX711 ตามสีสาย/คู่มือ', note: 'ห้ามเดาสีสาย; ตรวจ pinout ของ load cell' }
    ],
    library: 'HX711 library by bogde',
    code: `#include "HX711.h"

const int HX_DOUT = 32;
const int HX_SCK = 33;
HX711 scale;

void setup() {
  Serial.begin(115200);
  scale.begin(HX_DOUT, HX_SCK);
  if (!scale.is_ready()) {
    Serial.println("HX711 not ready");
    return;
  }
  scale.set_scale(1.0f);  // แทนด้วย calibration factor ที่คำนวณจริง
  scale.tare();
}

void loop() {
  if (scale.is_ready()) {
    Serial.printf("Weight (uncalibrated): %.2f\\n", scale.get_units(5));
  } else {
    Serial.println("HX711 not ready");
  }
  delay(500);
}`,
    serialOutput: `115200 baud
Weight (uncalibrated): 248.60
Weight (uncalibrated): 251.20`
  },
  linetrack: {
    principle: 'ตัวรับแสงอินฟราเรดแยกความต่างแสงสะท้อนจากพื้นผิวเส้นขาว/ดำ โดยอ่านค่า Analog หรือสถานะ Digital ตามรุ่นโมดูล',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3', note: 'ใช้ 3.3V เพื่อจำกัดระดับเอาต์พุต' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'DO', esp32Pin: 'GPIO27', note: 'ระดับ active HIGH/LOW ขึ้นกับโมดูลและการปรับ potentiometer' },
      { sensorPin: 'AO', esp32Pin: 'GPIO34 (ADC1)', note: 'ขา input-only; ตรวจไม่ให้แรงดันเกิน 3.3V' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติม (ใช้ analogRead และ digitalRead)',
    code: `const int LINE_DO = 27;
const int LINE_AO = 34;

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
  pinMode(LINE_DO, INPUT);
}

void loop() {
  Serial.printf("Line AO: %d, DO: %d\\n",
                analogRead(LINE_AO), digitalRead(LINE_DO));
  delay(200);
}`,
    serialOutput: `115200 baud
Line AO: 1250, DO: 0
Line AO: 2960, DO: 1`
  },
  'mic-i2s': {
    principle: 'ไมโครโฟน MEMS ส่งตัวอย่างเสียงดิจิทัลผ่านบัส I²S; ต้องกำหนด BCLK, WS และ data ให้ตรงกับซอฟต์แวร์ และจ่ายไฟ 3.3V',
    wiring: [
      { sensorPin: 'VDD', esp32Pin: '3V3', note: 'INMP441 ใช้ไฟ 3.3V เท่านั้น' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'SCK / BCLK', esp32Pin: 'GPIO26', note: 'สัญญาณนาฬิกา I²S' },
      { sensorPin: 'WS / LRCK', esp32Pin: 'GPIO25', note: 'word select I²S' },
      { sensorPin: 'SD / DOUT', esp32Pin: 'GPIO33', note: 'ข้อมูลเสียงจากไมโครโฟน' },
      { sensorPin: 'L/R', esp32Pin: 'GND หรือ 3V3', note: 'เลือกช่องซ้าย/ขวาตาม datasheet' }
    ],
    library: 'I²S API ใน ESP32 Arduino Core (driver/i2s.h; ตรวจเวอร์ชัน core)',
    code: `#include <driver/i2s.h>

const i2s_port_t MIC_PORT = I2S_NUM_0;
const int MIC_BCLK = 26;
const int MIC_WS = 25;
const int MIC_DATA = 33;

void setup() {
  Serial.begin(115200);
  i2s_config_t config = {};
  config.mode = (i2s_mode_t)(I2S_MODE_MASTER | I2S_MODE_RX);
  config.sample_rate = 16000;
  config.bits_per_sample = I2S_BITS_PER_SAMPLE_32BIT;
  config.channel_format = I2S_CHANNEL_FMT_ONLY_LEFT;
  config.communication_format = I2S_COMM_FORMAT_STAND_I2S;
  config.intr_alloc_flags = ESP_INTR_FLAG_LEVEL1;
  config.dma_buf_count = 4;
  config.dma_buf_len = 256;
  config.use_apll = false;
  i2s_driver_install(MIC_PORT, &config, 0, nullptr);

  i2s_pin_config_t pins = {};
  pins.bck_io_num = MIC_BCLK;
  pins.ws_io_num = MIC_WS;
  pins.data_out_num = I2S_PIN_NO_CHANGE;
  pins.data_in_num = MIC_DATA;
  i2s_set_pin(MIC_PORT, &pins);
}

void loop() {
  int32_t sample = 0;
  size_t bytesRead = 0;
  i2s_read(MIC_PORT, &sample, sizeof(sample), &bytesRead, portMAX_DELAY);
  if (bytesRead == sizeof(sample)) {
    Serial.printf("I2S sample: %ld\\n", (long)(sample >> 14));
  }
}`,
    serialOutput: `115200 baud
I2S sample: 1536
I2S sample: -2410`
  },
  gps: {
    principle: 'รับประโยค NMEA จากโมดูล GPS ผ่าน UART แล้วไลบรารี TinyGPSPlus แยกพิกัดและสถานะการ fix',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3 หรือ VIN ตามบอร์ด GPS', note: 'โมดูล breakout บางรุ่นมี regulator; ตรวจสเปกก่อนจ่าย 5V' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'TX', esp32Pin: 'GPIO16 (ESP32 RX2)', note: 'ต่อข้าม TX→RX' },
      { sensorPin: 'RX', esp32Pin: 'GPIO17 (ESP32 TX2)', note: 'ต่อข้าม RX→TX; ตรวจระดับลอจิกของบอร์ด GPS' }
    ],
    library: 'TinyGPSPlus by Mikal Hart',
    code: `#include <TinyGPSPlus.h>

TinyGPSPlus gps;
HardwareSerial gpsSerial(2);

void setup() {
  Serial.begin(115200);
  gpsSerial.begin(9600, SERIAL_8N1, 16, 17);
}

void loop() {
  while (gpsSerial.available()) gps.encode(gpsSerial.read());
  if (gps.location.isUpdated()) {
    Serial.printf("Lat: %.6f, Lng: %.6f, sats: %lu\\n",
                  gps.location.lat(), gps.location.lng(),
                  (unsigned long)gps.satellites.value());
  }
}`,
    serialOutput: `115200 baud
Lat: 13.756300, Lng: 100.501800, sats: 8`
  },
  zmpt101b: {
    principle: 'หม้อแปลงวัดแรงดันแยกสัญญาณ AC แล้วโมดูลส่งสัญญาณ Analog ที่มี offset; ตัวอย่างอ่าน ADC ดิบเท่านั้น ต้องคาลิเบรตและจัดการความปลอดภัยแรงดันสูง',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: 'VIN / 5V ตามโมดูล', note: 'ตรวจพิกัดไฟเลี้ยงและ output ก่อนต่อ' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมเฉพาะฝั่ง low-voltage ตามแบบวงจร' },
      { sensorPin: 'OUT', esp32Pin: 'GPIO34 (ADC1)', note: 'ตรวจด้วยมิเตอร์ว่า OUT ไม่เกิน 3.3V; ใช้ divider/protection หากจำเป็น' },
      { sensorPin: 'AC L / AC N', esp32Pin: 'วงจรทดสอบแยกและมีฉนวน', note: 'แรงดัน AC อันตราย; ห้ามต่อไฟบ้านหรือสัมผัสวงจรโดยไม่มีผู้ชำนาญ' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติมสำหรับการอ่าน ADC; สูตร RMS ต้องคาลิเบรตเฉพาะโมดูล',
    code: `const int AC_SENSOR_PIN = 34;

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
}

void loop() {
  int raw = analogRead(AC_SENSOR_PIN);
  Serial.printf("ZMPT101B ADC raw: %d\\n", raw);
  delay(100);
}`,
    serialOutput: `115200 baud
ZMPT101B ADC raw: 2054
ZMPT101B ADC raw: 2071`
  },
  sound: {
    principle: 'ไมโครโฟนและวงจรขยายสัญญาณแปลงเสียงเป็นค่า Analog และอาจมีเอาต์พุต Digital จาก threshold ที่ปรับบนโมดูล',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: '3V3', note: 'ใช้ 3.3V เพื่อให้ logic output ปลอดภัย' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'AO', esp32Pin: 'GPIO34 (ADC1)', note: 'ตรวจแรงดัน AO ให้อยู่ในช่วง 0–3.3V' },
      { sensorPin: 'DO', esp32Pin: 'GPIO27', note: 'สถานะ HIGH/LOW ขึ้นกับการปรับ threshold' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติม (ใช้ analogRead และ digitalRead)',
    code: `const int SOUND_AO = 34;
const int SOUND_DO = 27;

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
  pinMode(SOUND_DO, INPUT);
}

void loop() {
  Serial.printf("Sound ADC: %d, threshold: %d\\n",
                analogRead(SOUND_AO), digitalRead(SOUND_DO));
  delay(100);
}`,
    serialOutput: `115200 baud
Sound ADC: 1870, threshold: 1
Sound ADC: 2440, threshold: 0`
  },
  acs712: {
    principle: 'กระแสที่ไหลผ่าน IP+ และ IP− ทำให้แรงดันเอาต์พุตเปลี่ยนตามสนามแม่เหล็ก; ค่า ADC ดิบยังไม่ใช่หน่วยแอมป์จนกว่าจะชดเชย offset และคาลิเบรต',
    wiring: [
      { sensorPin: 'VCC', esp32Pin: 'VIN / 5V ตามโมดูล', note: 'โมดูล ACS712 ทั่วไปเลี้ยง 5V' },
      { sensorPin: 'GND', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมฝั่งวงจร low-voltage' },
      { sensorPin: 'OUT', esp32Pin: 'GPIO35 (ADC1) ผ่านตัวแบ่งแรงดันถ้าจำเป็น', note: 'เอาต์พุตอาจเกิน 3.3V; วัดก่อนต่อ ESP32' },
      { sensorPin: 'IP+ / IP-', esp32Pin: 'อนุกรมกับวงจรที่ต้องการวัด', note: 'ขากระแสไม่ใช่ GPIO; ใช้ฟิวส์และอุปกรณ์ตามพิกัดกระแส' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติมสำหรับการอ่าน ADC; คำนวณกระแสจาก datasheet และคาลิเบรต',
    code: `const int CURRENT_SENSOR_PIN = 35;

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
}

void loop() {
  int raw = analogRead(CURRENT_SENSOR_PIN);
  Serial.printf("ACS712 ADC raw: %d\\n", raw);
  delay(200);
}`,
    serialOutput: `115200 baud
ACS712 ADC raw: 2050
ACS712 ADC raw: 2118`
  },
  water: {
    principle: 'แถบตัวนำบนแผ่นตรวจจับเปลี่ยนแรงดันตามระดับน้ำ แล้วส่งสัญญาณ Analog; ค่า ADC ขึ้นกับรูปแบบติดตั้งและต้องคาลิเบรต',
    wiring: [
      { sensorPin: '+ (VCC)', esp32Pin: '3V3', note: 'ใช้ 3.3V เพื่อจำกัดแรงดันเอาต์พุต' },
      { sensorPin: '- (GND)', esp32Pin: 'GND', note: 'ต่อกราวด์ร่วมกัน' },
      { sensorPin: 'S (Signal)', esp32Pin: 'GPIO34 (ADC1)', note: 'สัญญาณต้องไม่เกิน 3.3V; กันน้ำเฉพาะส่วนหัววัดตามรุ่น' }
    ],
    library: 'ไม่ต้องติดตั้งไลบรารีเพิ่มเติม (ใช้ analogRead จาก Arduino Core)',
    code: `const int WATER_LEVEL_PIN = 34;

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
}

void loop() {
  int raw = analogRead(WATER_LEVEL_PIN);
  Serial.printf("Water level ADC: %d\\n", raw);
  delay(500);
}`,
    serialOutput: `115200 baud
Water level ADC: 680
Water level ADC: 2210`
  }
};
