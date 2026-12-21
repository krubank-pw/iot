window.C_LESSONS_DATA = [
  {
    category: 'หมวดที่ 1: พื้นฐานภาษา C',
    title: 'แนะนำภาษา C',
    summary: 'ภาษา C เป็นภาษาสำหรับสร้างโปรแกรมทั่วไป จุดเริ่มทำงานคือ main() และ printf() ใช้แสดงข้อความออกทางหน้าจอ',
    principlesHtml: `<p>ภาษา C เป็นภาษาคอมไพล์ (compiled language) ผู้เขียนบันทึกคำสั่งเป็นไฟล์ต้นฉบับ จากนั้นคอมไพเลอร์ตรวจไวยากรณ์และแปลงเป็นโปรแกรมที่เครื่องทำงานได้ โปรแกรมเริ่มทำงานที่ฟังก์ชัน <code>main()</code> และจบเมื่อคำสั่งในฟังก์ชันนี้ทำงานครบ</p>
<p>ตัวอย่างแรกใช้ <code>printf()</code> ส่งข้อความไปยัง standard output (โดยทั่วไปคือหน้าจอ) อักขระขึ้นบรรทัดใหม่เขียนเป็น <code>\\n</code> ส่วน <code>return 0</code> สื่อว่าโปรแกรมจบโดยไม่มีข้อผิดพลาด</p>
<ol><li>เขียนโค้ดในฟังก์ชัน <code>main</code></li><li>เรียก <code>printf</code> เพื่อแสดงผล</li><li>คอมไพล์ แล้วรันโปรแกรมเพื่อดูผลลัพธ์</li></ol>`,
    syntaxHtml: `<pre class="c-syntax">#include &lt;stdio.h&gt;

int main(void) {
    printf("ข้อความที่ต้องการแสดง\\n");
    return 0;
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>ส่วนประกอบ</th><th>หน้าที่</th></tr></thead><tbody>
<tr><td><code>#include &lt;stdio.h&gt;</code></td><td>เรียกใช้คำประกาศของ <code>printf</code> และฟังก์ชันรับ/ส่งข้อมูลมาตรฐาน</td></tr>
<tr><td><code>int main(void)</code></td><td>ประกาศจุดเริ่มทำงานของโปรแกรม ซึ่งคืนค่าจำนวนเต็มและไม่รับอาร์กิวเมนต์</td></tr>
<tr><td><code>printf("ข้อความ\\n");</code></td><td>แสดงข้อความ โดย <code>\\n</code> ขึ้นบรรทัดใหม่</td></tr>
<tr><td><code>return 0;</code></td><td>จบโปรแกรมและส่งสถานะสำเร็จกลับไปยังระบบ</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    printf("Hello, C!\\n");
    printf("เริ่มต้นเรียนภาษา C\\n");
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>#include &lt;stdio.h&gt;</code> นำเข้าคำประกาศของฟังก์ชันมาตรฐาน เช่น <code>printf</code></li>
<li><code>int main(void) {</code> เริ่มฟังก์ชันหลักของโปรแกรม</li>
<li><code>printf("Hello, C!\\n");</code> แสดงข้อความ แล้วขึ้นบรรทัดใหม่</li>
<li><code>printf("เริ่มต้นเรียนภาษา C\\n");</code> แสดงข้อความภาษาไทยเป็นบรรทัดถัดไป</li>
<li><code>return 0;</code> ส่งสถานะว่าสิ้นสุดโปรแกรมอย่างสำเร็จ</li>
<li><code>}</code> ปิดขอบเขตของฟังก์ชัน <code>main</code></li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ลืมใส่ <code>#include &lt;stdio.h&gt;</code> แล้วเรียกใช้ <code>printf</code></li>
<li>ลืมเครื่องหมาย <code>;</code> ปิดท้ายคำสั่ง C</li>
<li>ใช้ <code>/n</code> แทน <code>\\n</code> สำหรับขึ้นบรรทัดใหม่</li>
<li>วงเล็บปีกกา <code>{ }</code> ไม่ครบคู่ หรือพิมพ์ชื่อ <code>main</code> ผิด</li>
</ul></div>`,
    challenge: 'แก้โปรแกรมให้แสดงชื่อของคุณและข้อความต้อนรับคนละบรรทัด',
    solutionCode: `#include <stdio.h>

int main(void) {
    printf("ชื่อ: สมชาย\\n");
    printf("ยินดีต้อนรับสู่ภาษา C!\\n");
    return 0;
}`
  },
  {
    category: 'หมวดที่ 1: พื้นฐานภาษา C',
    title: 'โครงสร้างของโปรแกรม',
    summary: 'โปรแกรมประกอบด้วยส่วนเรียกใช้ไลบรารี ฟังก์ชัน main() คำสั่งที่ลงท้ายด้วย ; และค่าที่ส่งกลับเมื่อจบโปรแกรม',
    principlesHtml: `<p>ไฟล์ C เรียงจากส่วนเตรียมใช้งานไปยังส่วนทำงาน: <code>#include</code> นำไลบรารีเข้ามา, การประกาศฟังก์ชันบอกคอมไพเลอร์ว่ามีฟังก์ชันใดบ้าง, และ <code>main</code> เป็นจุดเริ่มของโปรแกรม</p>
<p>ฟังก์ชันย่อยช่วยแบ่งงานให้ชัดและนำกลับมาใช้ซ้ำได้ บรรทัดประกาศล่วงหน้า (prototype) ต้องมีชนิดค่าที่คืน ชื่อ และชนิดพารามิเตอร์ให้ตรงกับนิยามจริง ส่วนคำสั่งในบล็อกอยู่ระหว่าง <code>{</code> และ <code>}</code></p>`,
    syntaxHtml: `<pre class="c-syntax">#include &lt;stdio.h&gt;

void showMessage(void);

int main(void) {
    showMessage();
    return 0;
}

void showMessage(void) {
    /* คำสั่งของฟังก์ชัน */
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>รูปแบบ</th><th>ความหมาย</th></tr></thead><tbody>
<tr><td><code>ชนิด ชื่อฟังก์ชัน(ชนิดพารามิเตอร์);</code></td><td>ประกาศ prototype ก่อนเรียกใช้ฟังก์ชัน</td></tr>
<tr><td><code>ชื่อฟังก์ชัน(ค่า);</code></td><td>เรียกฟังก์ชันให้ทำงาน</td></tr>
<tr><td><code>void</code></td><td>ระบุว่าฟังก์ชันไม่รับค่า หรือไม่คืนค่า (ตามตำแหน่งที่ใช้)</td></tr>
<tr><td><code>return 0;</code></td><td>คืนสถานะสำเร็จจาก <code>main</code></td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

void showGreeting(void);

int main(void) {
    showGreeting();
    return 0;
}

void showGreeting(void) {
    printf("โปรแกรม C เริ่มจาก main()\\n");
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>#include &lt;stdio.h&gt;</code> ทำให้ใช้ <code>printf</code> ได้</li>
<li><code>void showGreeting(void);</code> ประกาศฟังก์ชันที่ไม่รับค่าและไม่คืนค่า</li>
<li><code>int main(void) {</code> เริ่มจุดทำงานหลัก</li>
<li><code>showGreeting();</code> เรียกฟังก์ชันย่อยให้แสดงข้อความ</li>
<li><code>return 0;</code> ระบุว่าโปรแกรมจบสำเร็จ</li>
<li><code>}</code> ปิดฟังก์ชัน <code>main</code></li>
<li><code>void showGreeting(void) {</code> เริ่มนิยามคำสั่งภายในฟังก์ชันย่อย</li>
<li><code>printf(...);</code> แสดงข้อความและขึ้นบรรทัดใหม่</li>
<li><code>}</code> ปิดฟังก์ชัน <code>showGreeting</code></li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ประกาศ prototype แล้วสะกดชื่อหรือชนิดพารามิเตอร์ไม่ตรงกับนิยาม</li>
<li>ลืมวงเล็บ <code>()</code> ตอนเรียกฟังก์ชัน</li>
<li>สับสนระหว่าง <code>void function(void)</code> ซึ่งไม่คืนค่า กับฟังก์ชันที่คืนค่า เช่น <code>int</code></li>
<li>ลืมปิดบล็อกด้วย <code>}</code> หรือปิดคำสั่งด้วย <code>;</code></li>
</ul></div>`,
    challenge: 'เพิ่มฟังก์ชัน showMessage() เพื่อแสดงข้อความอีกหนึ่งบรรทัด แล้วเรียกใช้จาก main()',
    solutionCode: `#include <stdio.h>

void showGreeting(void);
void showMessage(void);

int main(void) {
    showGreeting();
    showMessage();
    return 0;
}

void showGreeting(void) {
    printf("สวัสดี\\n");
}

void showMessage(void) {
    printf("กำลังฝึกเขียนภาษา C\\n");
}`
  },
  {
    category: 'หมวดที่ 1: พื้นฐานภาษา C',
    title: 'ตัวแปรและประเภทข้อมูล',
    summary: 'ตัวแปรเก็บข้อมูลที่นำไปใช้ภายหลัง เช่น int เก็บจำนวนเต็ม, float เก็บทศนิยม และ char เก็บอักขระหนึ่งตัว',
    principlesHtml: `<p>ตัวแปรคือชื่อที่อ้างถึงพื้นที่เก็บข้อมูลในหน่วยความจำ การประกาศระบุชนิดข้อมูลก่อนชื่อ เช่น <code>int age;</code> จากนั้นจึงกำหนดค่าเริ่มต้นด้วย <code>=</code> ได้ ชนิดข้อมูลกำหนดช่วงค่าที่เก็บได้ วิธีคำนวณ และรูปแบบที่ใช้แสดงผล</p>
<p>ตัวอย่างประกาศและกำหนดค่าในคำสั่งเดียวช่วยลดความเสี่ยงจากการใช้ตัวแปรที่ยังไม่มีค่า เมื่อต้องแสดงค่าด้วย <code>printf</code> ให้เลือก format specifier ให้ตรงกับชนิดข้อมูล</p>`,
    syntaxHtml: `<pre class="c-syntax">ชนิดข้อมูล ชื่อตัวแปร = ค่าเริ่มต้น;
printf("format", ตัวแปร);</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>ชนิดข้อมูล</th><th>เก็บข้อมูล</th><th>printf</th><th>scanf</th></tr></thead><tbody>
<tr><td><code>int</code></td><td>จำนวนเต็ม</td><td><code>%d</code></td><td><code>%d</code></td></tr>
<tr><td><code>float</code></td><td>ทศนิยม ความแม่นยำทั่วไป</td><td><code>%f</code></td><td><code>%f</code></td></tr>
<tr><td><code>double</code></td><td>ทศนิยม ความแม่นยำสูงกว่า float</td><td><code>%f</code></td><td><code>%lf</code></td></tr>
<tr><td><code>char</code></td><td>อักขระหนึ่งตัว</td><td><code>%c</code></td><td><code>%c</code></td></tr>
</tbody></table></div>
<p>ขนาดจริงของชนิดข้อมูลอาจต่างตามระบบ ใช้ <code>sizeof</code> ตรวจได้ ใน <code>printf</code> ค่า <code>float</code> ถูกส่งเสริมเป็น <code>double</code> จึงใช้ <code>%f</code> ได้เช่นเดียวกับ <code>double</code></p>`,
    code: `#include <stdio.h>

int main(void) {
    int age = 18;
    float height = 165.5f;
    char initial = 'A';
    double weight = 52.75;

    printf("Age: %d\\n", age);
    printf("Height: %.1f cm\\n", height);
    printf("Initial: %c\\n", initial);
    printf("Weight: %.2f kg\\n", weight);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>#include &lt;stdio.h&gt;</code> เรียกใช้ฟังก์ชันแสดงผล</li>
<li><code>int age = 18;</code> ประกาศจำนวนเต็มและกำหนดค่าเริ่มต้น</li>
<li><code>float height = 165.5f;</code> เก็บทศนิยมชนิด <code>float</code>; ตัวอักษร <code>f</code> ระบุ literal แบบ float</li>
<li><code>char initial = 'A';</code> เก็บอักขระหนึ่งตัวด้วย single quote</li>
<li><code>double weight = 52.75;</code> เก็บทศนิยมที่มีความละเอียดสูงขึ้น</li>
<li><code>printf("Age: %d...", age);</code> ใช้ <code>%d</code> แทนจำนวนเต็ม</li>
<li><code>printf("Height: %.1f...", height);</code> แสดงทศนิยมหนึ่งตำแหน่ง</li>
<li><code>printf("Initial: %c...", initial);</code> ใช้ <code>%c</code> แทนอักขระ</li>
<li><code>printf("Weight: %.2f...", weight);</code> แสดง double สองตำแหน่งด้วย <code>%f</code></li>
<li><code>return 0;</code> จบโปรแกรมโดยแจ้งสถานะสำเร็จ</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ใช้ format specifier ไม่ตรงชนิด เช่น ส่ง <code>double</code> แต่ใช้ <code>%d</code></li>
<li>ใช้ <code>%f</code> กับ <code>double</code> ใน <code>scanf</code>; ต้องใช้ <code>%lf</code></li>
<li>ลืมกำหนดค่าเริ่มต้นก่อนอ่านค่าตัวแปร</li>
<li>ใช้อัญประกาศคู่กับ char หนึ่งตัว เช่น <code>"A"</code> แทน single quote <code>'A'</code></li>
</ul></div>`,
    challenge: 'ประกาศตัวแปรเก็บจำนวนหนังสือ ราคา และอักษรย่อ จากนั้นแสดงค่าพร้อมข้อความกำกับ',
    solutionCode: `#include <stdio.h>

int main(void) {
    int bookCount = 4;
    double price = 125.50;
    char category = 'F';

    printf("Books: %d\\n", bookCount);
    printf("Price: %.2f baht\\n", price);
    printf("Category: %c\\n", category);
    return 0;
}`
  },
  {
    category: 'หมวดที่ 1: พื้นฐานภาษา C',
    title: 'ค่าคงที่',
    summary: 'ค่าคงที่ใช้เก็บค่าที่ไม่ต้องการให้เปลี่ยนระหว่างโปรแกรม ใช้ const กับตัวแปร หรือ #define กับค่าที่แทนด้วยชื่อ',
    principlesHtml: `<p>ค่าคงที่ทำให้ค่าที่มีความหมายชัดเจน เช่น อัตราภาษีหรือจำนวนวัน ไม่ถูกแก้โดยไม่ตั้งใจ C มีวิธีที่พบบ่อยสองแบบ: <code>const</code> ประกาศออบเจ็กต์ที่ห้ามแก้ผ่านชื่อนั้นและมีชนิดข้อมูล ส่วน <code>#define</code> ให้ preprocessor แทนข้อความก่อนคอมไพล์</p>
<p>เลือกชื่อที่สื่อความหมาย และใช้ตัวพิมพ์ใหญ่ตามธรรมเนียมเพื่อแยกค่าคงที่ออกจากตัวแปรทั่วไป</p>`,
    syntaxHtml: `<pre class="c-syntax">#define ชื่อค่าคงที่ ค่า
const ชนิดข้อมูล ชื่อค่าคงที่ = ค่า;</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>รูปแบบ</th><th>ตัวอย่าง</th><th>ข้อสังเกต</th></tr></thead><tbody>
<tr><td>Macro constant</td><td><code>#define TAX_RATE 0.07</code></td><td>ไม่มี <code>;</code> ปิดท้าย และแทนข้อความก่อนคอมไพล์</td></tr>
<tr><td>ค่าคงที่แบบมีชนิด</td><td><code>const int DAYS = 7;</code></td><td>ต้องกำหนดค่า และไม่ควรกำหนดใหม่ภายหลัง</td></tr>
<tr><td>ใช้ค่าคงที่คำนวณ</td><td><code>price * TAX_RATE</code></td><td>อ่านง่ายกว่าการใส่เลขซ้ำหลายจุด</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

#define TAX_RATE 0.07

int main(void) {
    const int DAYS_IN_WEEK = 7;
    double price = 250.0;
    double total = price + (price * TAX_RATE);

    printf("Days in a week: %d\\n", DAYS_IN_WEEK);
    printf("Price with tax: %.2f\\n", total);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>#include &lt;stdio.h&gt;</code> เรียกใช้ <code>printf</code></li>
<li><code>#define TAX_RATE 0.07</code> สร้างชื่อแทนค่าอัตราภาษีก่อนคอมไพล์</li>
<li><code>const int DAYS_IN_WEEK = 7;</code> ประกาศจำนวนวันเป็นค่าคงที่ชนิด int</li>
<li><code>double price = 250.0;</code> กำหนดราคาตั้งต้นเป็นทศนิยม</li>
<li><code>double total = price + (price * TAX_RATE);</code> คำนวณราคารวมภาษี</li>
<li><code>printf(..., DAYS_IN_WEEK);</code> แสดงค่าคงที่จำนวนวัน</li>
<li><code>printf(..., total);</code> แสดงผลรวมโดยกำหนดทศนิยมสองตำแหน่ง</li>
<li><code>return 0;</code> จบโปรแกรมอย่างสำเร็จ</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ใส่ <code>;</code> ท้ายบรรทัด <code>#define</code> ทำให้เครื่องหมายดังกล่าวกลายเป็นส่วนหนึ่งของ macro</li>
<li>ใช้ macro โดยไม่ครอบค่าด้วยวงเล็บเมื่อเป็นนิพจน์ เช่น macro ที่คูณหรือบวก</li>
<li>พยายามกำหนดค่าใหม่ให้ตัวแปรที่ประกาศเป็น <code>const</code></li>
<li>ตั้งชื่อค่าคงที่กำกวมจนอ่านสูตรไม่รู้เรื่อง</li>
</ul></div>`,
    challenge: 'กำหนดค่าคงที่สำหรับจำนวนวันในหนึ่งปีและอัตราส่วนลด แล้วคำนวณราคาหลังหักส่วนลด',
    solutionCode: `#include <stdio.h>

#define DAYS_PER_YEAR 365
#define DISCOUNT_RATE 0.15

int main(void) {
    const double originalPrice = 800.0;
    double finalPrice = originalPrice * (1.0 - DISCOUNT_RATE);

    printf("Days per year: %d\\n", DAYS_PER_YEAR);
    printf("Price after discount: %.2f baht\\n", finalPrice);
    return 0;
}`
  },
  {
    category: 'หมวดที่ 1: พื้นฐานภาษา C',
    title: 'ตัวดำเนินการ',
    summary: 'ตัวดำเนินการคำนวณได้ เช่น +, -, *, /, % และใช้เปรียบเทียบหรือเชื่อมเงื่อนไขได้ เช่น ==, >, &&',
    principlesHtml: `<p>ตัวดำเนินการใช้คำนวณ เปรียบเทียบ และกำหนดค่าให้ตัวแปร นิพจน์จะประเมินค่าตามลำดับความสำคัญของตัวดำเนินการ หากไม่แน่ใจให้ใส่วงเล็บเพื่อระบุลำดับให้ชัด</p>
<p>ตัวอย่างกำหนด <code>a = 17</code> และ <code>b = 5</code> เพื่อดูทั้งผลหารจำนวนเต็มและเศษจากการหาร พร้อมเปรียบเทียบค่าด้วยเงื่อนไขตรรกะ</p>`,
    syntaxHtml: `<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>กลุ่ม</th><th>ตัวดำเนินการ</th><th>ตัวอย่าง</th><th>ผล</th></tr></thead><tbody>
<tr><td>คณิตศาสตร์</td><td><code>+ - * / %</code></td><td><code>17 % 5</code></td><td>เศษ 2</td></tr>
<tr><td>เปรียบเทียบ</td><td><code>== != &lt; &gt; &lt;= &gt;=</code></td><td><code>a &gt; b</code></td><td>จริงหรือเท็จ</td></tr>
<tr><td>ตรรกะ</td><td><code>&amp;&amp; || !</code></td><td><code>a &gt; 0 &amp;&amp; b &gt; 0</code></td><td>ตรวจหลายเงื่อนไข</td></tr>
<tr><td>กำหนดค่า</td><td><code>= += -= *=</code></td><td><code>total += a</code></td><td>กำหนด/ปรับค่า</td></tr>
</tbody></table></div>
<pre class="c-syntax">ผลลัพธ์ = นิพจน์;
if (เงื่อนไขหนึ่ง &amp;&amp; เงื่อนไขสอง) {
    /* ทำงานเมื่อทั้งสองเงื่อนไขจริง */
}</pre>`,
    code: `#include <stdio.h>

int main(void) {
    int a = 17;
    int b = 5;

    printf("Sum: %d\\n", a + b);
    printf("Product: %d\\n", a * b);
    printf("Quotient: %d\\n", a / b);
    printf("Remainder: %d\\n", a % b);
    printf("a is larger: %d\\n", a > b);
    printf("Both positive: %d\\n", a > 0 && b > 0);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>int a = 17;</code> และ <code>int b = 5;</code> เตรียมจำนวนเต็มสองค่า</li>
<li><code>a + b</code> บวกค่าแล้วแสดงผลด้วย <code>%d</code></li>
<li><code>a * b</code> คูณค่าทั้งสอง</li>
<li><code>a / b</code> หารจำนวนเต็ม ผลทศนิยมจะถูกตัดทิ้ง</li>
<li><code>a % b</code> หาเศษจากการหารจำนวนเต็ม</li>
<li><code>a &gt; b</code> เปรียบเทียบว่า a มากกว่า b หรือไม่</li>
<li><code>a &gt; 0 &amp;&amp; b &gt; 0</code> ตรวจว่าทั้งสองค่าเป็นบวก</li>
<li><code>return 0;</code> จบโปรแกรม</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li><code>=</code> ใช้กำหนดค่า แต่ <code>==</code> ใช้เปรียบเทียบความเท่ากัน</li>
<li>การหาร int ด้วย int ตัดเศษทศนิยม เช่น <code>17 / 5</code> ได้ 3</li>
<li>อย่าหารด้วยศูนย์ และตัวดำเนินการ <code>%</code> ใช้กับจำนวนเต็ม</li>
<li>ระวังลำดับความสำคัญ; ใช้วงเล็บเมื่อสูตรซับซ้อน</li>
</ul></div>`,
    challenge: 'รับจำนวนเต็มสองจำนวน แล้วแสดงผลบวก ผลต่าง ผลคูณ และเศษจากการหาร',
    solutionCode: `#include <stdio.h>

int main(void) {
    int first;
    int second;

    printf("Enter two integers: ");
    if (scanf("%d %d", &first, &second) != 2) {
        printf("Invalid input\\n");
        return 1;
    }

    printf("Sum: %d\\n", first + second);
    printf("Difference: %d\\n", first - second);
    printf("Product: %d\\n", first * second);
    if (second != 0) {
        printf("Remainder: %d\\n", first % second);
    } else {
        printf("Cannot calculate remainder by zero\\n");
    }
    return 0;
}`
  },
  {
    category: 'หมวดที่ 1: พื้นฐานภาษา C',
    title: 'อินพุต เอาต์พุตพื้นฐาน (printf / scanf)',
    summary: 'printf() แสดงข้อความและค่าตัวแปร ส่วน scanf() รับค่าจากผู้ใช้ โดยใส่ & หน้าตัวแปรที่ต้องการรับค่า',
    principlesHtml: `<p><code>printf</code> รับข้อความรูปแบบและค่าที่จะแสดง ส่วน <code>scanf</code> อ่านข้อมูลจาก standard input ตาม format specifier ที่กำหนด การรับข้อมูลต้องส่ง <em>ที่อยู่</em> ของตัวแปร เช่น <code>&amp;age</code> เพื่อให้ scanf เขียนค่าลงตัวแปรได้ (กรณี array ของ char เช่นชื่อ ไม่ต้องใส่ <code>&amp;</code>)</p>
<p>ค่าที่ scanf คืนกลับคือจำนวนข้อมูลที่อ่านสำเร็จ จึงควรตรวจจำนวนนี้ก่อนนำตัวแปรไปใช้ สำหรับข้อความที่รับด้วย <code>%s</code> ให้กำหนดความกว้างไม่เกินขนาด buffer เพื่อป้องกันข้อมูลล้น</p>`,
    syntaxHtml: `<pre class="c-syntax">printf("ข้อความ format", ค่า1, ค่า2);
if (scanf("format", &amp;ตัวแปร) == จำนวนค่าที่คาดหวัง) {
    /* ใช้ค่าที่รับได้ */
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>ชนิดข้อมูล</th><th>printf</th><th>scanf</th><th>หมายเหตุ</th></tr></thead><tbody>
<tr><td><code>int</code></td><td><code>%d</code></td><td><code>%d</code></td><td>รับ/แสดงจำนวนเต็ม</td></tr>
<tr><td><code>float</code></td><td><code>%f</code></td><td><code>%f</code></td><td>scanf ต้องรับ <code>float *</code></td></tr>
<tr><td><code>double</code></td><td><code>%f</code></td><td><code>%lf</code></td><td>printf ใช้ <code>%f</code>; scanf ใช้ <code>%lf</code></td></tr>
<tr><td><code>char</code></td><td><code>%c</code></td><td><code>%c</code></td><td>ใช้ <code>" %c"</code> ใน scanf เพื่อข้าม whitespace ก่อนหน้า</td></tr>
<tr><td>char array</td><td><code>%s</code></td><td><code>%19s</code></td><td>ไม่ใส่ <code>&amp;</code>; จำกัดความกว้างตาม buffer</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    char name[20];
    int age;

    printf("Enter your name and age: ");
    if (scanf("%19s %d", name, &age) != 2) {
        printf("Invalid input\\n");
        return 1;
    }

    printf("Hello, %s. You are %d years old.\\n", name, age);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>#include &lt;stdio.h&gt;</code> นำเข้าฟังก์ชันรับและแสดงข้อมูลมาตรฐาน</li>
<li><code>char name[20];</code> จองพื้นที่ชื่อได้สูงสุด 19 ตัวอักษรและ null terminator</li>
<li><code>int age;</code> เตรียมตัวแปรจำนวนเต็มสำหรับเก็บอายุ</li>
<li><code>printf(...);</code> แสดงข้อความให้ผู้ใช้ทราบรูปแบบข้อมูลที่ต้องป้อน</li>
<li><code>scanf("%19s %d", name, &amp;age)</code> รับชื่อไม่เกิน 19 ตัวและอายุ โดยส่งที่อยู่ของ age</li>
<li><code>!= 2</code> ตรวจว่าอ่านค่าครบทั้งชื่อและอายุหรือไม่</li>
<li><code>return 1;</code> ออกจากโปรแกรมพร้อมสถานะผิดพลาดเมื่อรับข้อมูลไม่ครบ</li>
<li><code>printf("Hello, %s...", name, age);</code> แทน <code>%s</code> ด้วยชื่อและ <code>%d</code> ด้วยอายุ</li>
<li><code>return 0;</code> จบโปรแกรมเมื่อทำงานสำเร็จ</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ลืมใส่ <code>&amp;</code> ให้ตัวแปร scalar ใน <code>scanf</code> เช่น <code>&amp;age</code></li>
<li>ใช้ <code>%f</code> รับ <code>double</code>; ต้องใช้ <code>%lf</code> ใน scanf</li>
<li>รับ <code>char</code> ด้วย <code>%c</code> ต่อจากตัวเลขโดยไม่เว้น whitespace; ใช้ <code>" %c"</code></li>
<li>ใช้ <code>%s</code> โดยไม่กำหนดความกว้าง อาจเขียนเกินขนาดอาเรย์</li>
<li>ไม่ตรวจค่าที่ scanf คืนกลับก่อนใช้ตัวแปร</li>
</ul></div>`,
    challenge: 'รับจำนวนเต็มสองจำนวน แล้วแสดงผลบวกและผลคูณ โดยตรวจสอบว่ารับข้อมูลครบ',
    solutionCode: `#include <stdio.h>

int main(void) {
    int first;
    int second;

    printf("Enter two integers: ");
    if (scanf("%d %d", &first, &second) != 2) {
        printf("Invalid input\\n");
        return 1;
    }

    printf("Sum: %d\\n", first + second);
    printf("Product: %d\\n", first * second);
    return 0;
}`
  },
  {
    category: 'หมวดที่ 2: คำสั่งควบคุมและลูป',
    title: 'คำสั่งควบคุม',
    summary: 'คำสั่งควบคุมกำหนดลำดับการทำงานของโปรแกรม ทั้งการทำตามลำดับ การเลือกทำงาน และการทำซ้ำ',
    principlesHtml: `<p>คำสั่งควบคุมกำหนดว่าคอมพิวเตอร์จะทำคำสั่งใดก่อนหรือทำซ้ำกี่ครั้ง โปรแกรม C เริ่มจากทำคำสั่งในบล็อกตามลำดับจากบนลงล่าง จากนั้นอาจเลือกเส้นทางด้วยคำสั่งเงื่อนไข หรือวนทำงานซ้ำด้วยลูป</p>
<p>การเลือกใช้โครงสร้างให้ตรงงานช่วยให้โค้ดอ่านง่าย: ใช้ <code>if</code> เมื่อต้องประเมินเงื่อนไข, <code>switch</code> เมื่อต้องเลือกจากค่าหลายกรณี และใช้ <code>for</code>/<code>while</code>/<code>do-while</code> เมื่อต้องทำซ้ำ</p>`,
    syntaxHtml: `<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>รูปแบบการควบคุม</th><th>คำสั่ง</th><th>เหมาะกับ</th></tr></thead><tbody>
<tr><td>ลำดับ (Sequence)</td><td>คำสั่งเรียงกันตามปกติ</td><td>ขั้นตอนที่ทำทุกครั้งตามลำดับ</td></tr>
<tr><td>เลือก (Selection)</td><td><code>if</code>, <code>if-else</code>, <code>switch</code></td><td>เลือกทำงานตามเงื่อนไขหรือค่าที่เลือก</td></tr>
<tr><td>ทำซ้ำ (Iteration)</td><td><code>while</code>, <code>for</code>, <code>do-while</code></td><td>ทำงานเดิมหลายรอบตามเงื่อนไข</td></tr>
</tbody></table></div>
<pre class="c-syntax">คำสั่งลำดับ;
if (เงื่อนไข) { คำสั่งเลือก; }
for (เริ่มต้น; เงื่อนไข; เปลี่ยนค่า) { คำสั่งวนซ้ำ; }</pre>`,
    code: `#include <stdio.h>

int main(void) {
    int score = 72;

    printf("1. เริ่มทำงานตามลำดับ\\n");
    if (score >= 50) {
        printf("2. เงื่อนไขเป็นจริง: ผ่าน\\n");
    }
    for (int step = 1; step <= 3; step++) {
        printf("3. ทำซ้ำรอบที่ %d\\n", step);
    }
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>#include &lt;stdio.h&gt;</code> เรียกใช้ฟังก์ชันแสดงผล</li>
<li><code>int score = 72;</code> เตรียมคะแนนสำหรับทดสอบเงื่อนไข</li>
<li><code>printf(...);</code> แสดงขั้นตอนแบบลำดับ ซึ่งทำงานทุกครั้ง</li>
<li><code>if (score &gt;= 50)</code> ตรวจเงื่อนไขก่อนเข้า block</li>
<li><code>printf(...);</code> ใน block ทำงานเฉพาะเมื่อคะแนนผ่านเกณฑ์</li>
<li><code>for (int step = 1; step &lt;= 3; step++)</code> เริ่มนับที่ 1 ทำซ้ำถึง 3 และเพิ่มค่าทีละหนึ่ง</li>
<li><code>printf(..., step);</code> แสดงหมายเลขรอบของลูปแต่ละครั้ง</li>
<li><code>return 0;</code> จบโปรแกรมสำเร็จ</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ใส่เครื่องหมาย <code>;</code> ทันทีหลัง <code>if (เงื่อนไข)</code> ทำให้ block ไม่ได้ถูกควบคุมอย่างที่ตั้งใจ</li>
<li>ลืมวงเล็บปีกกาเมื่อมีหลายคำสั่ง ทำให้บางคำสั่งหลุดออกจากเงื่อนไขหรือลูป</li>
<li>กำหนดขอบเขตลูปผิด เช่น ใช้ <code>&lt;</code> แทน <code>&lt;=</code> โดยไม่ตั้งใจ</li>
</ul></div>`,
    challenge: 'เขียนโปรแกรมที่แสดงขั้นตอน 1–3 และใช้เงื่อนไขตรวจว่าคะแนนผ่านเกณฑ์หรือไม่',
    solutionCode: `#include <stdio.h>

int main(void) {
    int score = 72;

    printf("เริ่มต้นโปรแกรม\\n");
    if (score >= 50) {
        printf("ผ่านเกณฑ์\\n");
    } else {
        printf("ไม่ผ่านเกณฑ์\\n");
    }

    for (int step = 1; step <= 3; step++) {
        printf("ขั้นตอนที่ %d\\n", step);
    }
    return 0;
}`
  },
  {
    category: 'หมวดที่ 2: คำสั่งควบคุมและลูป',
    title: 'คำสั่ง if else',
    summary: 'if ใช้ตรวจเงื่อนไข และ else ใช้ทำงานเมื่อเงื่อนไขไม่เป็นจริง สามารถต่อเงื่อนไขหลายกรณีด้วย else if',
    principlesHtml: `<p><code>if</code> ประเมินนิพจน์เงื่อนไข: ค่าที่ไม่เป็นศูนย์ถือว่าจริง และศูนย์ถือว่าเท็จ หากเงื่อนไขจริงจึงทำคำสั่งใน block ส่วน <code>else</code> เป็นทางเลือกเมื่อเงื่อนไขก่อนหน้าไม่จริง</p>
<p>ใช้ <code>else if</code> เรียงตรวจหลายช่วงจากกรณีเฉพาะไปหากรณีทั่วไป ส่วน nested if คือการวาง if ภายใน if เพื่อทดสอบเงื่อนไขย่อย แต่ควรจัดย่อหน้าและใส่วงเล็บปีกกาให้ชัด</p>`,
    syntaxHtml: `<pre class="c-syntax">if (เงื่อนไข) {
    /* กรณีจริง */
} else if (เงื่อนไขอื่น) {
    /* กรณีถัดไป */
} else {
    /* กรณีอื่นทั้งหมด */
}

if (เงื่อนไขหลัก) {
    if (เงื่อนไขย่อย) { /* nested if */ }
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>รูปแบบ</th><th>การทำงาน</th><th>ตัวอย่างใช้</th></tr></thead><tbody>
<tr><td><code>if</code></td><td>ทำเมื่อเงื่อนไขเป็นจริง</td><td>ตรวจว่าคะแนนถึงเกณฑ์หรือไม่</td></tr>
<tr><td><code>if-else</code></td><td>เลือกทำหนึ่งในสองทาง</td><td>ผ่าน / ไม่ผ่าน</td></tr>
<tr><td><code>else-if</code></td><td>ตรวจหลายเงื่อนไขตามลำดับ</td><td>จัดระดับคะแนน</td></tr>
<tr><td>nested <code>if</code></td><td>ตรวจเงื่อนไขย่อยภายในกรณีหลัก</td><td>ตรวจคะแนนก่อน แล้วตรวจเวลาเข้าเรียน</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    int score = 82;
    int attendance = 90;

    if (score < 0 || score > 100) {
        printf("Invalid score\\n");
    } else if (score >= 80) {
        printf("Grade: A\\n");
        if (attendance >= 80) {
            printf("Eligible for award\\n");
        } else {
            printf("Award requires attendance of 80 or more\\n");
        }
    } else if (score >= 50) {
        printf("Grade: Pass\\n");
    } else {
        printf("Grade: Try again\\n");
    }
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>score</code> เก็บคะแนน และ <code>attendance</code> เก็บเปอร์เซ็นต์การเข้าเรียน</li>
<li><code>if (score &lt; 0 || score &gt; 100)</code> ตรวจข้อมูลที่อยู่นอกช่วงก่อนจัดระดับ</li>
<li><code>else if (score &gt;= 80)</code> เลือกกรณีคะแนนระดับสูง</li>
<li><code>printf("Grade: A...");</code> แสดงระดับคะแนนเมื่อเงื่อนไขเป็นจริง</li>
<li><code>if (attendance &gt;= 80)</code> เป็น nested if ตรวจเงื่อนไขย่อยภายในกรณีคะแนนสูง</li>
<li><code>else</code> ของ nested if แสดงข้อความเมื่อการเข้าเรียนไม่ถึงเกณฑ์</li>
<li><code>else if (score &gt;= 50)</code> ตรวจระดับผ่านหลังจากกรณีคะแนนสูงไม่ตรง</li>
<li><code>else</code> สุดท้ายรองรับคะแนนต่ำกว่าทุกช่วงก่อนหน้า</li>
<li><code>return 0;</code> จบโปรแกรม</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>เรียงช่วง <code>else if</code> จากค่าสูงไปต่ำ หากตรวจช่วงกว้างก่อน ช่วงถัดไปอาจไม่มีโอกาสทำงาน</li>
<li>ใช้ <code>=</code> แทน <code>==</code> ในเงื่อนไขเปรียบเทียบ</li>
<li>ลืมวงเล็บปีกกาของ nested if จน <code>else</code> จับคู่กับ if คนละตัว</li>
<li>ปล่อยข้อมูลผิดช่วงผ่านไปโดยไม่ตรวจสอบค่าขอบเขต</li>
</ul></div>`,
    challenge: 'รับคะแนนและเปอร์เซ็นต์การเข้าเรียน ตรวจว่าคะแนนผ่านตั้งแต่ 50 หรือไม่ และถ้าคะแนนตั้งแต่ 80 ให้ตรวจการเข้าเรียนซ้ำด้วย nested if',
    solutionCode: `#include <stdio.h>

int main(void) {
    int score;
    int attendance;

    printf("Enter score and attendance: ");
    if (scanf("%d %d", &score, &attendance) != 2) {
        printf("Invalid input\\n");
        return 1;
    }
    if (score < 0 || score > 100 || attendance < 0 || attendance > 100) {
        printf("Values must be from 0 to 100\\n");
    } else if (score >= 50) {
        printf("Pass\\n");
        if (score >= 80) {
            if (attendance >= 80) {
                printf("Award eligible\\n");
            } else {
                printf("Attendance is too low for award\\n");
            }
        }
    } else {
        printf("Not passed\\n");
    }
    return 0;
}`
  },
  {
    category: 'หมวดที่ 2: คำสั่งควบคุมและลูป',
    title: 'คำสั่ง switch case',
    summary: 'switch เลือกทำงานตามค่าของตัวแปร เหมาะกับเมนูหรือค่าที่มีกรณีชัดเจน และใช้ break เพื่อจบแต่ละ case',
    principlesHtml: `<p><code>switch</code> เปรียบเทียบค่าของนิพจน์หนึ่งค่ากับรายการ <code>case</code> แล้วเริ่มทำงานจากกรณีที่ตรงกัน เหมาะกับเมนูหรือค่าตัวเลือกจำนวนเต็ม/อักขระที่มีทางเลือกชัดเจน</p>
<p>คำสั่ง <code>break</code> ออกจาก switch เมื่อจบกรณี ส่วน <code>default</code> รองรับค่าที่ไม่ตรงกับ case ใด หากตั้งใจให้หลาย case ใช้คำสั่งร่วมกัน สามารถเรียง case ติดกันโดยไม่ใส่คำสั่งระหว่างกลางได้</p>`,
    syntaxHtml: `<pre class="c-syntax">switch (นิพจน์) {
    case ค่าคงที่1:
        คำสั่ง;
        break;
    case ค่าคงที่2:
        คำสั่ง;
        break;
    default:
        คำสั่งเมื่อไม่ตรง case;
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>ส่วนประกอบ</th><th>หน้าที่</th></tr></thead><tbody>
<tr><td><code>switch</code></td><td>เลือกจุดเริ่มทำงานจากค่าที่ตรวจสอบ</td></tr>
<tr><td><code>case</code></td><td>ระบุค่าคงที่หนึ่งกรณีที่ต้องการจับคู่</td></tr>
<tr><td><code>break</code></td><td>หยุดการทำงานใน switch เพื่อไม่ไหลต่อไป case ถัดไป</td></tr>
<tr><td><code>default</code></td><td>ทางเลือกสำรองเมื่อไม่มี case ตรงกัน</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    int choice = 2;

    switch (choice) {
        case 1:
            printf("Start\\n");
            break;
        case 2:
            printf("Settings\\n");
            break;
        case 3:
            printf("Exit\\n");
            break;
        default:
            printf("Unknown menu\\n");
    }
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>int choice = 2;</code> กำหนดตัวเลือกที่ต้องการตรวจ</li>
<li><code>switch (choice)</code> เริ่มเลือกกรณีจากค่าของ choice</li>
<li><code>case 1:</code> เป็นจุดเริ่มเมื่อ choice มีค่า 1</li>
<li><code>printf("Start...");</code> แสดงข้อความของเมนู 1</li>
<li><code>break;</code> ออกจาก switch ไม่ไหลไป case 2</li>
<li><code>case 2:</code> กรณีนี้ตรงกับค่าเริ่มต้น จึงแสดง Settings แล้ว break</li>
<li><code>case 3:</code> แสดง Exit เมื่อเลือก 3</li>
<li><code>default:</code> แสดงข้อความสำหรับตัวเลือกที่ไม่รู้จัก</li>
<li><code>return 0;</code> จบโปรแกรม</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ลืมใส่ <code>break</code> ทำให้การทำงานไหล (fall through) ไปยัง case ถัดไป</li>
<li>ใส่นิพจน์ที่ไม่ใช่ค่าคงที่หลัง <code>case</code></li>
<li>ลืม <code>default</code> จึงไม่จัดการค่าที่อยู่นอกตัวเลือก</li>
<li>ใช้ switch กับช่วงค่าหรือเงื่อนไขซับซ้อน ซึ่งควรใช้ if-else แทน</li>
</ul></div>`,
    challenge: 'รับเลข 1–7 แล้วใช้ switch แสดงชื่อวันในสัปดาห์ พร้อมจัดการค่าที่อยู่นอกช่วง',
    solutionCode: `#include <stdio.h>

int main(void) {
    int day;

    printf("Enter day number (1-7): ");
    if (scanf("%d", &day) != 1) {
        printf("Invalid input\\n");
        return 1;
    }
    switch (day) {
        case 1: printf("Monday\\n"); break;
        case 2: printf("Tuesday\\n"); break;
        case 3: printf("Wednesday\\n"); break;
        case 4: printf("Thursday\\n"); break;
        case 5: printf("Friday\\n"); break;
        case 6: printf("Saturday\\n"); break;
        case 7: printf("Sunday\\n"); break;
        default: printf("Enter a number from 1 to 7\\n");
    }
    return 0;
}`
  },
  {
    category: 'หมวดที่ 2: คำสั่งควบคุมและลูป',
    title: 'คำสั่งวนซ้ำ while loop',
    summary: 'while ตรวจเงื่อนไขก่อนเริ่มแต่ละรอบ จึงอาจไม่ทำงานเลยถ้าเงื่อนไขเริ่มต้นเป็นเท็จ',
    principlesHtml: `<p><code>while</code> เป็นลูปแบบตรวจเงื่อนไขก่อน (pre-test loop) โปรแกรมตรวจเงื่อนไขก่อนเริ่มแต่ละรอบ ถ้าเป็นจริงจึงทำ block แล้วกลับไปตรวจใหม่ เมื่อเป็นเท็จจึงออกจากลูป</p>
<p>เหมาะกับงานที่ยังไม่ทราบจำนวนรอบล่วงหน้า เช่น อ่านข้อมูลจนพบค่าหยุด ตัวแปรที่เกี่ยวข้องกับเงื่อนไขต้องถูกปรับในลูปเพื่อให้มีโอกาสหยุดได้</p>`,
    syntaxHtml: `<pre class="c-syntax">while (เงื่อนไข) {
    คำสั่ง;
    ปรับค่าที่เกี่ยวข้องกับเงื่อนไข;
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>จังหวะ</th><th>สิ่งที่เกิดขึ้น</th><th>ข้อสังเกต</th></tr></thead><tbody>
<tr><td>ก่อนรอบ</td><td>ตรวจเงื่อนไข</td><td>ถ้าเท็จตั้งแต่แรก อาจไม่ทำงานเลย</td></tr>
<tr><td>ในรอบ</td><td>ทำคำสั่งใน block</td><td>ใส่การเปลี่ยนค่าหรือเงื่อนไขหยุดให้ถูกต้อง</td></tr>
<tr><td>ท้ายรอบ</td><td>ย้อนกลับไปตรวจเงื่อนไข</td><td>วนต่อเมื่อผลยังเป็นจริง</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    int count = 1;
    int total = 0;

    while (count <= 5) {
        total += count;
        count++;
    }

    printf("Sum from 1 to 5: %d\\n", total);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>count = 1</code> กำหนดค่าตัวนับเริ่มต้น</li>
<li><code>total = 0</code> ตั้งผลรวมก่อนสะสมค่า</li>
<li><code>while (count &lt;= 5)</code> ตรวจว่ายังมีค่าที่ต้องบวกหรือไม่</li>
<li><code>total += count;</code> เพิ่มค่าปัจจุบันเข้าในผลรวม</li>
<li><code>count++;</code> เลื่อนไปจำนวนถัดไป ทำให้ลูปเข้าใกล้เงื่อนไขหยุด</li>
<li>เมื่อ count เป็น 6 เงื่อนไขเป็นเท็จ จึงออกจาก while</li>
<li><code>printf</code> แสดงผลรวมหลังลูปจบ</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ไม่เปลี่ยนค่าตัวแปรในเงื่อนไข ทำให้เกิด infinite loop</li>
<li>เปลี่ยนค่าผิดทิศ เช่น เพิ่มตัวนับทั้งที่เงื่อนไขต้องลดลง</li>
<li>ใช้ <code>;</code> ต่อท้าย <code>while (เงื่อนไข)</code> โดยไม่ตั้งใจ ทำให้เกิดลูปว่าง</li>
<li>ตรวจช่วงผิดจนรอบแรกหรือรอบสุดท้ายหายไป</li>
</ul></div>`,
    challenge: 'ใช้ while แสดงเลขนับถอยหลังจาก 10 ถึง 1 แล้วแสดงคำว่า “เริ่ม!”',
    solutionCode: `#include <stdio.h>

int main(void) {
    int count = 10;

    while (count > 0) {
        printf("%d\\n", count);
        count--;
    }
    printf("เริ่ม!\\n");
    return 0;
}`
  },
  {
    category: 'หมวดที่ 2: คำสั่งควบคุมและลูป',
    title: 'คำสั่งวนซ้ำ for loop',
    summary: 'for รวมค่าเริ่มต้น เงื่อนไข และการเปลี่ยนค่าตัวนับไว้ในบรรทัดเดียว เหมาะกับลูปที่ทราบจำนวนรอบ',
    principlesHtml: `<p><code>for</code> รวมสามส่วนไว้ในวงเล็บ: ค่าเริ่มต้นทำครั้งเดียวก่อนเริ่มลูป, เงื่อนไขตรวจทุกครั้งก่อนเข้ารอบ, และ expression ปรับค่าทำหลังจบแต่ละรอบ</p>
<p>จึงเหมาะกับงานที่รู้จำนวนรอบหรือช่วงตัวนับ เช่น รวมค่าตั้งแต่ 1 ถึง n ขอบเขตมักเขียนเป็น <code>i &lt; n</code> เมื่อ index เริ่มที่ 0 หรือ <code>i &lt;= n</code> เมื่อต้องรวม n ด้วย</p>`,
    syntaxHtml: `<pre class="c-syntax">for (ค่าเริ่มต้น; เงื่อนไข; ปรับค่า) {
    คำสั่งที่ทำซ้ำ;
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>ส่วน</th><th>ตัวอย่าง</th><th>ทำงานเมื่อใด</th></tr></thead><tbody>
<tr><td>ค่าเริ่มต้น</td><td><code>int i = 1</code></td><td>ครั้งเดียวก่อนเริ่มลูป</td></tr>
<tr><td>เงื่อนไข</td><td><code>i &lt;= 10</code></td><td>ก่อนเข้าทุกรอบ</td></tr>
<tr><td>ปรับค่า</td><td><code>i++</code></td><td>หลังคำสั่งในรอบทำงานเสร็จ</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    int total = 0;

    for (int number = 1; number <= 10; number++) {
        total += number;
    }

    printf("Sum from 1 to 10: %d\\n", total);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>int total = 0;</code> เตรียมตัวแปรสะสมผลรวม</li>
<li><code>int number = 1</code> กำหนดค่าเริ่มต้นของตัวนับเพียงครั้งเดียว</li>
<li><code>number &lt;= 10</code> อนุญาตให้ลูปทำงานเมื่อ number ยังไม่เกิน 10</li>
<li><code>number++</code> เพิ่มค่าตัวนับหลังจบแต่ละรอบ</li>
<li><code>total += number;</code> รวมค่าปัจจุบันเข้า total</li>
<li>เมื่อ number เพิ่มเป็น 11 เงื่อนไขเป็นเท็จและลูปจบ</li>
<li><code>printf</code> แสดงผลรวมที่คำนวณเสร็จแล้ว</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>สลับลำดับส่วนของ for หรือเผลอใส่ <code>;</code> ปิดท้าย ทำให้ลูปทำงานผิด</li>
<li>ใช้เงื่อนไข <code>number &lt; 10</code> ทั้งที่ต้องการรวม 10 ด้วย</li>
<li>เพิ่มค่าตัวนับผิดทิศหรือไม่เพิ่มเลยจนลูปไม่จบ</li>
<li>แก้ค่า index ภายใน body และในส่วนปรับค่าพร้อมกันจนข้ามข้อมูล</li>
</ul></div>`,
    challenge: 'ใช้ for แสดงสูตรคูณแม่ 7 ตั้งแต่ 7 × 1 ถึง 7 × 12',
    solutionCode: `#include <stdio.h>

int main(void) {
    const int multiplier = 7;

    for (int number = 1; number <= 12; number++) {
        printf("%d x %d = %d\\n", multiplier, number, multiplier * number);
    }
    return 0;
}`
  },
  {
    category: 'หมวดที่ 2: คำสั่งควบคุมและลูป',
    title: 'คำสั่งวนซ้ำ do-while loop',
    summary: 'do-while ตรวจเงื่อนไขหลังทำงาน จึงทำอย่างน้อยหนึ่งรอบ ต่างจาก while ที่ตรวจเงื่อนไขก่อนเริ่ม',
    principlesHtml: `<p><code>do-while</code> ทำคำสั่งใน block ก่อน แล้วจึงตรวจเงื่อนไขท้ายลูป จึงรับประกันว่าทำอย่างน้อยหนึ่งรอบ เหมาะกับเมนูที่ต้องแสดงก่อนรับตัวเลือก</p>
<p>ต่างจาก <code>while</code> ซึ่งเป็น pre-test และอาจไม่ทำงานเลยเมื่อเงื่อนไขเริ่มต้นเป็นเท็จ ส่วน do-while เป็น post-test และต้องมี <code>;</code> หลังวงเล็บเงื่อนไข</p>`,
    syntaxHtml: `<pre class="c-syntax">while (เงื่อนไข) {
    คำสั่ง; /* ตรวจเงื่อนไขก่อน */
}

do {
    คำสั่ง; /* ทำก่อนอย่างน้อยหนึ่งครั้ง */
} while (เงื่อนไข);</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>เปรียบเทียบ</th><th>while</th><th>do-while</th></tr></thead><tbody>
<tr><td>ตรวจเงื่อนไข</td><td>ก่อนทำ block</td><td>หลังทำ block</td></tr>
<tr><td>จำนวนรอบขั้นต่ำ</td><td>0 รอบ</td><td>1 รอบ</td></tr>
<tr><td>เครื่องหมายท้าย</td><td>ไม่ใส่ ; หลังวงเล็บ</td><td>ใส่ ; หลัง <code>while (เงื่อนไข);</code></td></tr>
<tr><td>ตัวอย่างงาน</td><td>ทำซ้ำเมื่อมีข้อมูล</td><td>แสดงเมนูหรือถามข้อมูลอย่างน้อยหนึ่งครั้ง</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    int whileCount = 4;
    int doCount = 4;

    printf("while loop:\\n");
    while (whileCount <= 3) {
        printf("รอบที่ %d\\n", whileCount);
        whileCount++;
    }

    printf("do-while loop:\\n");
    do {
        printf("รอบที่ %d\\n", doCount);
        doCount++;
    } while (doCount <= 3);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>whileCount = 4</code> ตั้งค่าให้เงื่อนไข <code>&lt;= 3</code> เป็นเท็จตั้งแต่แรก</li>
<li><code>while (whileCount &lt;= 3)</code> ตรวจเงื่อนไขก่อน จึงข้าม block นี้ทั้งหมด</li>
<li><code>doCount = 4</code> ใช้ค่าเริ่มต้นเดียวกันเพื่อเปรียบเทียบอย่างยุติธรรม</li>
<li><code>do { ... }</code> เข้าทำงานก่อน แม้ doCount จะเกิน 3</li>
<li><code>doCount++;</code> ปรับตัวนับภายใน block</li>
<li><code>while (doCount &lt;= 3);</code> ตรวจหลังทำงาน แล้วจบเมื่อเงื่อนไขเป็นเท็จ</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ลืมเครื่องหมาย <code>;</code> หลัง <code>while (เงื่อนไข)</code> ของ do-while</li>
<li>คาดว่า do-while จะข้ามรอบแรกเมื่อเงื่อนไขเป็นเท็จ แต่จริง ๆ ทำหนึ่งรอบเสมอ</li>
<li>ไม่ปรับตัวแปรเงื่อนไขจนวนไม่จบ</li>
<li>ใช้ do-while กับกรณีที่ไม่ควรทำงานเลยเมื่อข้อมูลไม่ผ่านการตรวจสอบ</li>
</ul></div>`,
    challenge: 'ใช้ do-while แสดงเมนูอย่างน้อยหนึ่งครั้ง และวนซ้ำจนผู้ใช้เลือก 0 เพื่อออก',
    solutionCode: `#include <stdio.h>

int main(void) {
    int choice;

    do {
        printf("1. Say hello  0. Exit: ");
        if (scanf("%d", &choice) != 1) {
            printf("Invalid input\\n");
            return 1;
        }
        if (choice == 1) {
            printf("Hello!\\n");
        } else if (choice != 0) {
            printf("Unknown menu\\n");
        }
    } while (choice != 0);

    printf("Goodbye\\n");
    return 0;
}`
  },
  {
    category: 'หมวดที่ 2: คำสั่งควบคุมและลูป',
    title: 'คำสั่ง break และ continue',
    summary: 'break ออกจากลูปทันที ส่วน continue ข้ามส่วนที่เหลือของรอบปัจจุบันแล้วเริ่มรอบถัดไป',
    principlesHtml: `<p><code>break</code> หยุดลูปหรือ switch ที่ครอบคำสั่งอยู่ใกล้ที่สุดทันที ส่วน <code>continue</code> ข้ามคำสั่งที่เหลือในรอบปัจจุบัน แล้วไปเริ่มรอบถัดไปของลูป</p>
<p>ใช้ break เมื่อพบเงื่อนไขที่ไม่ต้องค้นหาต่อ และใช้ continue เมื่อต้องการข้ามข้อมูลบางรายการแต่ยังทำรอบอื่นต่อ ควรเขียนเงื่อนไขให้ตรงจุดประสงค์เพื่อไม่ให้ข้ามหรือหยุดก่อนเวลา</p>`,
    syntaxHtml: `<pre class="c-syntax">for (...) {
    if (เงื่อนไขหยุด) {
        break;
    }
    if (เงื่อนไขข้ามรอบ) {
        continue;
    }
    คำสั่งที่เหลือ;
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>คำสั่ง</th><th>ผลทันที</th><th>การทำงานต่อ</th></tr></thead><tbody>
<tr><td><code>break</code></td><td>ออกจากลูปปัจจุบัน</td><td>ทำคำสั่งหลังลูป</td></tr>
<tr><td><code>continue</code></td><td>ข้ามส่วนที่เหลือของรอบ</td><td>เริ่มรอบถัดไป</td></tr>
<tr><td>ไม่มีคำสั่ง</td><td>ทำคำสั่งในรอบต่อ</td><td>ตรวจเงื่อนไขลูปตามปกติ</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    for (int number = 1; number <= 10; number++) {
        if (number == 8) {
            break;
        }
        if (number % 2 == 0) {
            continue;
        }
        printf("%d ", number);
    }
    printf("\\n");
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>for</code> วนค่าตั้งแต่ 1 ถึง 10</li>
<li><code>if (number == 8)</code> ตรวจจุดหยุดที่กำหนด</li>
<li><code>break;</code> ออกจาก for ทันทีเมื่อถึง 8</li>
<li><code>if (number % 2 == 0)</code> ตรวจเลขคู่</li>
<li><code>continue;</code> ข้ามการแสดงผลของเลขคู่และไปยังรอบถัดไป</li>
<li><code>printf("%d ", number);</code> จึงแสดงเฉพาะเลขคี่ก่อนถึง 8</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li><code>break</code> หยุดเฉพาะลูปหรือ switch ชั้นในสุด ไม่ได้ออกจากทุกลูปซ้อน</li>
<li>วาง <code>continue</code> ก่อนการเพิ่มตัวนับใน while อาจทำให้เกิด infinite loop</li>
<li>จัดลำดับเงื่อนไข break/continue ผิดจนค่าที่ควรหยุดถูกข้ามไปก่อน</li>
<li>ใช้ break ในลูปซ้อนโดยคิดว่าจะหยุดลูปชั้นนอกด้วย</li>
</ul></div>`,
    challenge: 'วนเลข 1–20 ข้ามเลขที่หาร 3 ลงตัวด้วย continue และหยุดเมื่อถึง 17 ด้วย break',
    solutionCode: `#include <stdio.h>

int main(void) {
    for (int number = 1; number <= 20; number++) {
        if (number == 17) {
            break;
        }
        if (number % 3 == 0) {
            continue;
        }
        printf("%d ", number);
    }
    printf("\\n");
    return 0;
}`
  },
  {
    category: 'หมวดที่ 3: ฟังก์ชันและอาเรย์',
    title: 'ฟังก์ชัน',
    summary: 'ฟังก์ชันแบ่งงานเป็นส่วนย่อย รับพารามิเตอร์ คืนค่าด้วย return และประกาศ Function Prototype ไว้ก่อนเรียกใช้ได้',
    principlesHtml: `<p>ฟังก์ชันตั้งชื่อให้ชุดคำสั่งที่ทำงานเฉพาะอย่าง ช่วยแบ่งโปรแกรมให้เข้าใจง่ายและนำกลับมาใช้ซ้ำได้ ส่วนประกอบสำคัญคือชนิดค่าที่คืน ชื่อฟังก์ชัน พารามิเตอร์ และ body</p>
<p><strong>Function prototype</strong> ประกาศรูปแบบฟังก์ชันก่อน <code>main</code> เพื่อให้คอมไพเลอร์รู้จักชนิดและจำนวนพารามิเตอร์ จากนั้นเรียกฟังก์ชันด้วย argument และใช้ <code>return</code> ส่งค่ากลับ ฟังก์ชันที่ไม่คืนค่าใช้ชนิด <code>void</code></p>`,
    syntaxHtml: `<pre class="c-syntax">ชนิดค่าที่คืน ชื่อฟังก์ชัน(ชนิดพารามิเตอร์);

int main(void) {
    ชนิดตัวแปร = ชื่อฟังก์ชัน(อาร์กิวเมนต์);
}

ชนิดค่าที่คืน ชื่อฟังก์ชัน(ชนิดพารามิเตอร์ ชื่อพารามิเตอร์) {
    return ค่าที่ต้องการส่งกลับ;
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>ส่วนประกอบ</th><th>ความหมาย</th><th>ตัวอย่าง</th></tr></thead><tbody>
<tr><td>Prototype</td><td>ประกาศรูปแบบไว้ก่อนเรียกใช้</td><td><code>int add(int a, int b);</code></td></tr>
<tr><td>Parameter</td><td>ตัวแปรรับค่าภายในฟังก์ชัน</td><td><code>int a</code>, <code>int b</code></td></tr>
<tr><td>Argument</td><td>ค่าที่ส่งตอนเรียกฟังก์ชัน</td><td><code>add(2, 3)</code></td></tr>
<tr><td>Return type</td><td>ชนิดของค่าที่ส่งกลับ</td><td><code>int</code> หรือ <code>void</code></td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int add(int first, int second);

int main(void) {
    int result = add(12, 8);
    printf("Sum: %d\\n", result);
    return 0;
}

int add(int first, int second) {
    return first + second;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>int add(int first, int second);</code> เป็น prototype ระบุชนิดคืนค่า ชื่อ และพารามิเตอร์</li>
<li><code>int main(void)</code> เริ่มโปรแกรมหลัก</li>
<li><code>add(12, 8)</code> เรียกฟังก์ชันพร้อมส่ง argument สองค่า</li>
<li><code>int result</code> รับค่าจำนวนเต็มที่ฟังก์ชันคืนกลับ</li>
<li><code>printf</code> แสดงผลรวม</li>
<li><code>return 0;</code> จบ main</li>
<li><code>int add(...)</code> เป็นนิยามจริงของฟังก์ชันหลัง main</li>
<li><code>return first + second;</code> คำนวณแล้วส่งผลกลับไปยังจุดเรียก</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>prototype, นิยาม และจุดเรียกใช้มีชนิดหรือจำนวนพารามิเตอร์ไม่ตรงกัน</li>
<li>ฟังก์ชันคืนชนิดไม่ใช่ void แต่ลืมคืนค่าด้วย <code>return</code></li>
<li>สับสนระหว่าง parameter (ตัวแปรในนิยาม) กับ argument (ค่าที่ส่งตอนเรียก)</li>
<li>คาดว่าการแก้ parameter ชนิดค่าปกติจะเปลี่ยนตัวแปรต้นทาง เพราะ C ส่งค่าพารามิเตอร์แบบ pass-by-value</li>
</ul></div>`,
    challenge: 'สร้างฟังก์ชัน square() รับจำนวนเต็มหนึ่งค่าและคืนค่ากำลังสอง โดยประกาศ prototype ก่อน main',
    solutionCode: `#include <stdio.h>

int square(int number);

int main(void) {
    int value = 6;
    printf("%d squared is %d\\n", value, square(value));
    return 0;
}

int square(int number) {
    return number * number;
}`
  },
  {
    category: 'หมวดที่ 3: ฟังก์ชันและอาเรย์',
    title: 'อาเรย์',
    summary: 'อาเรย์เก็บข้อมูลชนิดเดียวกันหลายค่า Index เริ่มที่ 0 และใช้ลูปอ่านข้อมูลทั้งอาเรย์ 1 มิติหรือ 2 มิติได้',
    principlesHtml: `<p>อาเรย์เก็บสมาชิกชนิดเดียวกันไว้ต่อเนื่องกัน จำนวนสมาชิกกำหนดตอนประกาศ ส่วน index ใช้เลือกตำแหน่งและเริ่มที่ <code>0</code> ดังนั้นอาเรย์ขนาด n มีตำแหน่งตั้งแต่ <code>0</code> ถึง <code>n - 1</code></p>
<p>อาเรย์ 1 มิติเหมือนรายการข้อมูลหนึ่งแถว เข้าถึงด้วย <code>scores[i]</code> ส่วนอาเรย์ 2 มิติเหมือนตาราง เข้าถึงด้วยแถวและคอลัมน์ <code>matrix[row][column]</code> มักใช้ for หนึ่งลูปกับ 1 มิติ และ for ซ้อนสองชั้นกับ 2 มิติ</p>`,
    syntaxHtml: `<pre class="c-syntax">ชนิด ชื่ออาเรย์[จำนวนสมาชิก];
ชื่ออาเรย์[index] = ค่า;

ชนิด ตาราง[จำนวนแถว][จำนวนคอลัมน์];
ตาราง[row][column] = ค่า;</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>รูปแบบ</th><th>ตัวอย่าง</th><th>การเข้าถึง</th></tr></thead><tbody>
<tr><td>ประกาศ 1 มิติ</td><td><code>int scores[5];</code></td><td>5 ช่อง index 0 ถึง 4</td></tr>
<tr><td>อ่าน/เขียนสมาชิก</td><td><code>scores[i]</code></td><td>ใช้ index ที่มีค่า 0 ถึง 4</td></tr>
<tr><td>ประกาศ 2 มิติ</td><td><code>int grid[2][3];</code></td><td>2 แถว 3 คอลัมน์</td></tr>
<tr><td>เข้าถึงตาราง</td><td><code>grid[row][column]</code></td><td>แถว 0–1 และคอลัมน์ 0–2</td></tr>
<tr><td>วนอ่านข้อมูล</td><td><code>for (i = 0; i &lt; length; i++)</code></td><td>วนจาก index แรกจนถึงก่อน length</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    int scores[] = {80, 75, 90, 85};
    int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int length = (int)(sizeof(scores) / sizeof(scores[0]));
    int total = 0;

    for (int i = 0; i < length; i++) {
        total += scores[i];
    }

    printf("Count: %d\\n", length);
    printf("Average: %.1f\\n", (double)total / length);
    printf("Matrix:\\n");
    for (int row = 0; row < 2; row++) {
        for (int column = 0; column < 3; column++) {
            printf("%d ", matrix[row][column]);
        }
        printf("\\n");
    }
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>scores[] = { ... }</code> สร้างอาเรย์ 1 มิติและให้คอมไพเลอร์นับสมาชิก</li>
<li><code>matrix[2][3]</code> สร้างตาราง 2 แถว 3 คอลัมน์</li>
<li><code>sizeof(scores) / sizeof(scores[0])</code> หาจำนวนสมาชิกของอาเรย์ 1 มิติ</li>
<li><code>for (i = 0; i &lt; length; i++)</code> วนผ่าน index ที่ถูกต้องทุกตำแหน่ง</li>
<li><code>total += scores[i];</code> อ่านสมาชิกตำแหน่ง i แล้วสะสมผลรวม</li>
<li><code>(double)total / length</code> แปลงเป็นทศนิยมก่อนหารเพื่อคำนวณค่าเฉลี่ย</li>
<li>ลูป <code>row</code> เลือกแถว และลูป <code>column</code> ภายในเลือกคอลัมน์</li>
<li><code>matrix[row][column]</code> แสดงสมาชิกตามตำแหน่งแถวและคอลัมน์</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>อาเรย์ 5 ช่องใช้ index <code>0</code> ถึง <code>4</code>; การอ่าน <code>scores[5]</code> คือ out of bounds</li>
<li>เงื่อนไขลูปใช้ <code>i &lt;= length</code> ทำให้เข้าถึงตำแหน่งเกินท้ายอาเรย์</li>
<li>สลับ index แถว/คอลัมน์ หรือกำหนดขนาด 2 มิติไม่ตรงกับลูป</li>
<li><code>sizeof(array)</code> ใช้หาจำนวนสมาชิกได้เมื่อ array ยังเป็นอาเรย์ใน scope นั้น ไม่ใช่ pointer ที่ส่งเข้าฟังก์ชัน</li>
</ul></div>`,
    challenge: 'รับจำนวนเต็ม 5 ค่าเก็บในอาเรย์ แล้วแสดงค่ามากที่สุดและค่าเฉลี่ย จากนั้นแสดงตาราง 2 มิติขนาด 2 × 3 ด้วยลูปซ้อน',
    solutionCode: `#include <stdio.h>

int main(void) {
    int scores[5];
    int total = 0;
    int maximum;

    printf("Enter 5 scores: ");
    for (int i = 0; i < 5; i++) {
        if (scanf("%d", &scores[i]) != 1) {
            printf("Invalid input\\n");
            return 1;
        }
        total += scores[i];
    }

    maximum = scores[0];
    for (int i = 1; i < 5; i++) {
        if (scores[i] > maximum) {
            maximum = scores[i];
        }
    }
    printf("Maximum: %d\\n", maximum);
    printf("Average: %.1f\\n", (double)total / 5);

    int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};
    for (int row = 0; row < 2; row++) {
        for (int column = 0; column < 3; column++) {
            printf("%d ", matrix[row][column]);
        }
        printf("\\n");
    }
    return 0;
}`
  },
  {
    category: 'หมวดที่ 3: ฟังก์ชันและอาเรย์',
    title: 'พอยน์เตอร์',
    summary: 'พอยน์เตอร์เก็บตำแหน่งหน่วยความจำของตัวแปร ใช้ & เพื่ออ่านที่อยู่ และ * เพื่อเข้าถึงค่าที่อยู่ตำแหน่งนั้น',
    principlesHtml: `<p>พอยน์เตอร์เป็นตัวแปรที่เก็บ address ของวัตถุอีกตัวหนึ่ง ใช้ <code>&amp;variable</code> ขอที่อยู่ของตัวแปร และประกาศพอยน์เตอร์ด้วย <code>*</code> เช่น <code>int *pointer</code> ซึ่งหมายถึง pointer ที่ชี้ไปยัง int</p>
<p>เมื่อกำหนดให้ชี้ไปยังตัวแปรที่มีอายุการใช้งานอยู่แล้ว การใช้ <code>*pointer</code> (dereference) จะอ่านหรือแก้ค่าที่ปลายทางได้ ฟังก์ชันจึงรับ pointer เพื่อแก้ค่าของตัวแปรต้นทางได้ ส่วนชื่ออาเรย์มักแปลงเป็น pointer ไปยังสมาชิกตัวแรก และ pointer arithmetic เลื่อนไปตามขนาดชนิดข้อมูล</p>`,
    syntaxHtml: `<pre class="c-syntax">ชนิดข้อมูล ตัวแปร = ค่า;
ชนิดข้อมูล *pointer = &amp;ตัวแปร;
printf("%d", *pointer);

int values[3] = {10, 20, 30};
int *item = values;
printf("%d", *(item + 1));</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>รูปแบบ</th><th>ความหมาย</th><th>ตัวอย่าง</th></tr></thead><tbody>
<tr><td><code>&amp;value</code></td><td>ขอ address ของตัวแปร</td><td><code>pointer = &amp;value</code></td></tr>
<tr><td><code>int *pointer</code></td><td>ประกาศ pointer ที่ชี้ไปยัง int</td><td><code>int *p = &amp;number;</code></td></tr>
<tr><td><code>*pointer</code></td><td>อ่าน/แก้ค่าที่ pointer ชี้อยู่</td><td><code>*p = 10;</code></td></tr>
<tr><td><code>array</code></td><td>ใช้เป็น pointer ไปยังสมาชิกตัวแรกใน expression ส่วนใหญ่</td><td><code>int *p = values;</code></td></tr>
<tr><td><code>pointer + n</code></td><td>เลื่อนไป n สมาชิกตามชนิดข้อมูล</td><td><code>*(p + 1)</code> เทียบเท่า <code>p[1]</code></td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

void add_one(int *value) {
    if (value != NULL) {
        (*value)++;
    }
}

int main(void) {
    int number = 9;
    int values[] = {10, 20, 30};
    int *pointer = &number;
    int *arrayPointer = values;

    printf("Address of number: %p\\n", (void *)&number);
    printf("Value through pointer: %d\\n", *pointer);
    add_one(pointer);
    printf("Updated number: %d\\n", number);
    printf("Second array value: %d\\n", *(arrayPointer + 1));
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>void add_one(int *value)</code> รับ address ของ int เพื่อแก้ตัวแปรต้นทาง</li>
<li><code>value != NULL</code> ตรวจว่ามี address ที่ใช้งานได้ก่อน dereference</li>
<li><code>(*value)++;</code> เพิ่มค่าที่ pointer ชี้อยู่; วงเล็บทำให้เพิ่มค่าปลายทาง</li>
<li><code>int *pointer = &amp;number;</code> เก็บ address ของ number ใน pointer</li>
<li><code>int *arrayPointer = values;</code> ให้ pointer ชี้สมาชิกตัวแรกของอาเรย์</li>
<li><code>(void *)&amp;number</code> แปลงเป็น void pointer ให้ตรงกับ format <code>%p</code></li>
<li><code>*pointer</code> อ่านค่าของ number ผ่าน pointer</li>
<li><code>add_one(pointer)</code> ส่ง address เข้าไป ทำให้ number เปลี่ยนค่าได้</li>
<li><code>*(arrayPointer + 1)</code> อ่านสมาชิก index 1 ซึ่งมีค่า 20</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ประกาศ pointer โดยไม่กำหนดปลายทาง แล้วอ่านด้วย <code>*pointer</code> เป็นพฤติกรรมไม่กำหนด</li>
<li>ตรวจ <code>NULL</code> ก่อนใช้ไม่ได้ช่วยถ้า pointer เป็น dangling pointer ที่ชี้หน่วยความจำหมดอายุแล้ว</li>
<li>สับสนระหว่าง <code>int *p</code> (ประกาศ pointer) กับ <code>*p</code> (dereference)</li>
<li>pointer กับ array เกี่ยวข้องกันแต่ไม่ใช่ชนิดเดียวกัน และห้ามเลื่อน pointer ออกนอกอาเรย์</li>
<li>ใช้ <code>%p</code> กับ address โดยไม่ cast เป็น <code>(void *)</code></li>
</ul></div>`,
    challenge: 'เขียนฟังก์ชันที่รับพอยน์เตอร์ไปยังจำนวนเต็มแล้วคูณค่าเป็นสองเท่า จากนั้นใช้ pointer อ่านสมาชิกตัวที่สองของอาเรย์',
    solutionCode: `#include <stdio.h>

void double_value(int *value) {
    if (value != NULL) {
        *value *= 2;
    }
}

int main(void) {
    int number = 12;
    int values[] = {4, 8, 12};
    int *pointer = values;

    double_value(&number);
    printf("Doubled value: %d\\n", number);
    printf("Second array value: %d\\n", *(pointer + 1));
    return 0;
}`
  },
  {
    category: 'หมวดที่ 3: ฟังก์ชันและอาเรย์',
    title: 'โครงสร้างข้อมูล (struct)',
    summary: 'struct รวมข้อมูลหลายชนิดที่เกี่ยวข้องกันไว้เป็นชุดเดียว เข้าถึงสมาชิกด้วยเครื่องหมายจุด',
    principlesHtml: `<p><code>struct</code> สร้างชนิดข้อมูลรวม (aggregate) ที่เก็บสมาชิกหลายชนิดซึ่งเกี่ยวข้องกัน เช่น รหัส ชื่อ และคะแนนของนักศึกษา หลังประกาศรูปแบบแล้วจึงสร้างตัวแปรโครงสร้างและกำหนดสมาชิกแต่ละตัวได้</p>
<p>เมื่อมีตัวแปร struct ให้เข้าถึงสมาชิกด้วยจุด เช่น <code>student.id</code> หากมี pointer ไปยัง struct ใช้ลูกศร เช่น <code>studentPointer-&gt;id</code> ซึ่งมีความหมายเท่ากับ <code>(*studentPointer).id</code></p>`,
    syntaxHtml: `<pre class="c-syntax">struct Student {
    int id;
    char name[32];
};

struct Student student = {101, "Mali"};
student.id = 102;

struct Student *pointer = &amp;student;
pointer-&gt;id = 103;</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>รูปแบบ</th><th>ใช้กับ</th><th>ความหมาย</th></tr></thead><tbody>
<tr><td><code>struct Student</code></td><td>ชนิดโครงสร้าง</td><td>กลุ่มสมาชิกที่ประกาศไว้ใน struct</td></tr>
<tr><td><code>student.id</code></td><td>ตัวแปร struct</td><td>เข้าถึงสมาชิกด้วยเครื่องหมายจุด</td></tr>
<tr><td><code>pointer-&gt;id</code></td><td>pointer ไปยัง struct</td><td>เข้าถึงสมาชิกผ่าน pointer</td></tr>
<tr><td><code>(*pointer).id</code></td><td>pointer ไปยัง struct</td><td>รูปแบบเดียวกับ <code>pointer-&gt;id</code></td></tr>
</tbody></table></div>`,
    code: `#include <stddef.h>
#include <stdio.h>

struct Student {
    int id;
    char name[32];
    float score;
};

void print_student(const struct Student *student) {
    if (student != NULL) {
        printf("ID: %d\\n", student->id);
        printf("Name: %s\\n", student->name);
        printf("Score: %.1f\\n", student->score);
    }
}

int main(void) {
    struct Student student = {101, "Mali", 87.5f};
    struct Student *pointer = &student;

    student.score = 90.0f;
    printf("Access with dot: %s\\n", student.name);
    printf("Access with arrow: %.1f\\n", pointer->score);
    print_student(pointer);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>struct Student { ... };</code> กำหนดสมาชิก id, name และ score ของชนิดข้อมูล</li>
<li><code>print_student(const struct Student *student)</code> รับ pointer ไปยัง struct เพื่ออ่านข้อมูล</li>
<li><code>student != NULL</code> ป้องกันการเข้าถึงสมาชิกผ่าน pointer ว่าง</li>
<li><code>student-&gt;id</code>, <code>student-&gt;name</code> และ <code>student-&gt;score</code> อ่านสมาชิกผ่าน pointer</li>
<li><code>struct Student student = {...};</code> สร้างตัวแปรและกำหนดค่าเริ่มต้นตามลำดับสมาชิก</li>
<li><code>struct Student *pointer = &amp;student;</code> เก็บ address ของตัวแปร struct</li>
<li><code>student.score = 90.0f;</code> ใช้จุดเข้าถึงสมาชิกจากตัวแปรโดยตรง</li>
<li><code>pointer-&gt;score</code> ใช้ลูกศรเข้าถึงสมาชิกผ่าน pointer</li>
<li><code>print_student(pointer);</code> ส่ง pointer ให้ฟังก์ชันแสดงข้อมูลทั้งหมด</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>สลับสมาชิกตอนกำหนดค่าเริ่มต้นแบบ aggregate; ลำดับต้องตรงกับ struct</li>
<li>ใช้ <code>.</code> กับ pointer หรือใช้ <code>-&gt;</code> กับตัวแปร struct โดยตรง</li>
<li>ใช้ pointer ที่ยังไม่ได้กำหนด address เพื่อเข้าถึงสมาชิก</li>
<li>คัดลอก struct ที่มี char array ได้ แต่ pointer ที่เป็นสมาชิกจะคัดลอกเฉพาะ address ไม่ได้คัดลอกข้อมูลปลายทาง</li>
</ul></div>`,
    challenge: 'สร้าง struct สำหรับสินค้า เก็บรหัส ชื่อ และราคา แล้วใช้ทั้ง . และ -> เพื่อแสดงสมาชิก',
    solutionCode: `#include <stdio.h>

struct Product {
    int id;
    char name[32];
    double price;
};

int main(void) {
    struct Product product = {501, "Notebook", 49.50};
    struct Product *pointer = &product;

    printf("ID: %d\\n", product.id);
    printf("Name: %s\\n", pointer->name);
    printf("Price: %.2f\\n", pointer->price);
    return 0;
}`
  },
  {
    category: 'หมวดที่ 4: ชนิดข้อมูลขั้นสูงและการจัดการไฟล์',
    title: 'Other data types (enum, typedef)',
    summary: 'enum ตั้งชื่อให้ชุดค่าคงที่จำนวนเต็ม ส่วน typedef ใช้สร้างชื่อเรียกใหม่ให้ชนิดข้อมูลเพื่อให้อ่านง่ายขึ้น',
    principlesHtml: `<p><code>typedef</code> สร้างชื่อเรียกใหม่ให้ชนิดข้อมูลเดิม ช่วยลดการเขียนชนิดซ้ำและทำให้ประกาศตัวแปรอ่านง่ายขึ้น ส่วน <code>enum</code> กำหนดชุดชื่อค่าคงที่จำนวนเต็มที่มีความหมาย เช่น สถานะหรือประเภท</p>
<p><code>union</code> คล้าย struct แต่สมาชิกใช้พื้นที่หน่วยความจำเดียวกัน จึงเก็บค่าใช้งานได้ทีละสมาชิก การประยุกต์ union ร่วมกับ enum tag ช่วยระบุว่าสมาชิกใดกำลังใช้งาน และป้องกันการอ่านสมาชิกผิดชนิด</p>`,
    syntaxHtml: `<pre class="c-syntax">typedef ชนิดเดิม ชื่อชนิดใหม่;
typedef enum { VALUE_A, VALUE_B } ValueType;
typedef union {
    int integer;
    double decimal;
} Value;</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>ชนิดข้อมูล</th><th>ลักษณะ</th><th>ข้อควรจำ</th></tr></thead><tbody>
<tr><td><code>typedef</code></td><td>สร้าง alias ให้ชนิดข้อมูล</td><td>ไม่ได้สร้างชนิดค่าคงที่ใหม่</td></tr>
<tr><td><code>enum</code></td><td>ตั้งชื่อให้ชุดค่าจำนวนเต็ม</td><td>ค่าปริยายเริ่มจาก 0 และเพิ่มทีละ 1</td></tr>
<tr><td><code>union</code></td><td>สมาชิกใช้ memory ร่วมกัน</td><td>ค่าที่เก็บได้ถูกต้องมีเพียงสมาชิกที่เขียนล่าสุด</td></tr>
<tr><td>tagged union</td><td>ใช้ enum เก็บชนิดสมาชิกคู่กับ union</td><td>ตรวจ tag ก่อนอ่านสมาชิกให้ตรงชนิด</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

typedef enum {
    VALUE_INTEGER,
    VALUE_DECIMAL
} ValueType;

typedef union {
    int integer;
    double decimal;
} Value;

typedef struct {
    ValueType type;
    Value value;
} TaggedValue;

int main(void) {
    TaggedValue measurement;
    measurement.type = VALUE_INTEGER;
    measurement.value.integer = 42;

    if (measurement.type == VALUE_INTEGER) {
        printf("Integer value: %d\\n", measurement.value.integer);
    }

    measurement.type = VALUE_DECIMAL;
    measurement.value.decimal = 19.75;
    if (measurement.type == VALUE_DECIMAL) {
        printf("Decimal value: %.2f\\n", measurement.value.decimal);
    }
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>typedef enum { ... } ValueType;</code> ตั้งชื่อชนิด enum และชื่อค่าที่ใช้แทนชนิดข้อมูล</li>
<li><code>typedef union { ... } Value;</code> ประกาศ union ที่เลือกเก็บ int หรือ double</li>
<li><code>typedef struct { ... } TaggedValue;</code> รวม tag กับข้อมูล union ไว้ด้วยกัน</li>
<li><code>measurement.type = VALUE_INTEGER;</code> ระบุว่าสมาชิก active เป็นจำนวนเต็ม</li>
<li><code>measurement.value.integer = 42;</code> เขียนค่าลงสมาชิก int ของ union</li>
<li>ตรวจ tag ก่อนอ่าน <code>measurement.value.integer</code></li>
<li>เปลี่ยน tag เป็น <code>VALUE_DECIMAL</code> และเขียนค่า double ใหม่ทับพื้นที่ union</li>
<li>อ่านสมาชิก <code>decimal</code> เฉพาะเมื่อ tag ระบุชนิดนี้</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li><code>typedef</code> เป็นเพียงชื่อ alias ไม่ได้เปลี่ยน representation ของชนิดข้อมูล</li>
<li>enum มีค่าจำนวนเต็ม อย่าสมมติว่าชื่อ enum จะแสดงเป็นข้อความโดยอัตโนมัติ</li>
<li>อ่านสมาชิก union คนละตัวกับสมาชิกที่เขียนล่าสุด ทำให้ได้ค่าที่ตีความผิด</li>
<li>union ไม่เก็บ tag ให้อัตโนมัติ ต้องเก็บชนิดสมาชิกแยกเอง เช่น enum ใน tagged union</li>
</ul></div>`,
    challenge: 'สร้าง enum สำหรับสถานะงาน TODO, DOING และ DONE แล้วใช้ switch แสดงข้อความตามสถานะ และใช้ typedef ตั้งชื่อชนิด enum',
    solutionCode: `#include <stdio.h>

typedef enum {
    TODO,
    DOING,
    DONE
} TaskStatus;

int main(void) {
    TaskStatus status = DOING;

    switch (status) {
        case TODO: printf("Waiting\\n"); break;
        case DOING: printf("In progress\\n"); break;
        case DONE: printf("Completed\\n"); break;
        default: printf("Unknown status\\n");
    }
    return 0;
}`
  },
  {
    category: 'หมวดที่ 4: ชนิดข้อมูลขั้นสูงและการจัดการไฟล์',
    title: 'Type conversions',
    summary: 'การแปลงชนิดข้อมูลช่วยควบคุมวิธีคำนวณ เช่น cast จำนวนเต็มเป็น double ก่อนหารเพื่อเก็บทศนิยม',
    principlesHtml: `<p>การแปลงชนิดข้อมูลเกิดได้อัตโนมัติ (implicit conversion) เมื่อ C แปลงชนิดหนึ่งให้เข้ากับอีกชนิดตามกฎของนิพจน์ เช่น int ถูกแปลงเป็น double เมื่อคำนวณร่วมกับ double แต่การเก็บผลกลับลงชนิดที่แคบกว่าอาจทำให้ค่าถูกตัดหรือสูญเสียความละเอียด</p>
<p>การแปลงแบบระบุเอง (explicit cast) เขียนเป็น <code>(ชนิดข้อมูล)นิพจน์</code> เช่น <code>(double)total / count</code> เพื่อให้หารแบบทศนิยม ควร cast ก่อนการคำนวณที่ต้องการเปลี่ยนพฤติกรรม ไม่ใช่ cast ผลลัพธ์หลังคำนวณเสร็จแล้ว</p>`,
    syntaxHtml: `<pre class="c-syntax">double result = integerValue + 2.5; /* implicit */
double average = (double)total / count; /* explicit */
int whole = (int)3.9; /* ตัดส่วนทศนิยม */</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>รูปแบบ</th><th>ตัวอย่าง</th><th>ผล/ข้อสังเกต</th></tr></thead><tbody>
<tr><td>Implicit widening</td><td><code>int + double</code></td><td>int ถูกแปลงเป็น double ก่อนคำนวณ</td></tr>
<tr><td>Integer division</td><td><code>7 / 2</code></td><td>ได้ 3 เพราะทั้งสอง operand เป็น int</td></tr>
<tr><td>Explicit cast</td><td><code>(double)7 / 2</code></td><td>ได้ 3.5 เพราะแปลงก่อนหาร</td></tr>
<tr><td>Narrowing cast</td><td><code>(int)3.9</code></td><td>ได้ 3 ส่วนทศนิยมถูกตัด ไม่ได้ปัดเศษ</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    int total = 7;
    int count = 2;
    double integerResult = total / count;
    double decimalResult = (double)total / count;

    printf("Integer division: %.1f\\n", integerResult);
    printf("After conversion: %.1f\\n", decimalResult);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>total</code> และ <code>count</code> เป็น int</li>
<li><code>total / count</code> คำนวณเป็น integer division ก่อน แล้วจึงแปลงผล 3 เป็น double</li>
<li><code>(double)total</code> แปลง operand ก่อนหาร ทำให้ผลเป็น 3.5</li>
<li><code>printf("%.1f", ...)</code> แสดงทศนิยมหนึ่งตำแหน่ง</li>
<li>ความต่างของผลลัพธ์เกิดจากจุดที่ทำ conversion ไม่ใช่รูปแบบ printf</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>cast ผลหารเป็น double หลังหารจำนวนเต็มไปแล้ว ทำให้เศษหายไปก่อน</li>
<li>แปลง double เป็น int แล้วคาดว่าจะปัดเศษ; cast เป็น int จะตัดส่วนทศนิยม</li>
<li>แปลงค่าที่มีขนาดใหญ่ลงชนิดที่เล็กกว่าอาจสูญเสียข้อมูลหรือเกินช่วง</li>
<li>สับสนระหว่างการเปลี่ยนชนิดข้อมูลกับการเปลี่ยน format specifier ตอนแสดงผล</li>
</ul></div>`,
    challenge: 'รับคะแนนรวมและจำนวนวิชาเป็นจำนวนเต็ม แล้วแปลงชนิดให้ค่าเฉลี่ยแสดงทศนิยมได้',
    solutionCode: `#include <stdio.h>

int main(void) {
    int total;
    int subjects;

    printf("Enter total score and subject count: ");
    if (scanf("%d %d", &total, &subjects) != 2 || subjects <= 0) {
        printf("Invalid input\\n");
        return 1;
    }

    double average = (double)total / subjects;
    printf("Average: %.2f\\n", average);
    return 0;
}`
  },
  {
    category: 'หมวดที่ 4: ชนิดข้อมูลขั้นสูงและการจัดการไฟล์',
    title: 'Preprocessor directives (#define, #include)',
    summary: '#include นำส่วนประกาศจากไลบรารีมาใช้ ส่วน #define กำหนดชื่อแทนค่าหรือ macro ก่อนคอมไพล์',
    principlesHtml: `<p>Preprocessor ทำงานก่อนคอมไพเลอร์ โดยจัดการคำสั่งที่ขึ้นต้นด้วย <code>#</code> เช่น <code>#include</code> นำเนื้อหาคำประกาศจาก header มาใช้ และ <code>#define</code> แทนชื่อด้วยข้อความที่กำหนด</p>
<p>macro แบบรับอาร์กิวเมนต์ควรครอบทั้งอาร์กิวเมนต์และนิพจน์ด้วยวงเล็บ ส่วน <code>#ifdef</code>/<code>#ifndef</code> ใช้ตรวจว่ามี macro ถูกกำหนดหรือไม่ เพื่อเลือกคอมไพล์โค้ดหรือกำหนดค่าเริ่มต้น</p>`,
    syntaxHtml: `<pre class="c-syntax">#include &lt;stdio.h&gt;
#define PI 3.14159
#define SQUARE(x) ((x) * (x))

#ifndef APP_NAME
#define APP_NAME "C Program"
#endif

#ifdef DEBUG
/* debug-only code */
#endif</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>Directive</th><th>หน้าที่</th><th>ตัวอย่าง</th></tr></thead><tbody>
<tr><td><code>#include</code></td><td>นำ header เข้ามา</td><td><code>#include &lt;stdio.h&gt;</code></td></tr>
<tr><td><code>#define</code></td><td>กำหนด macro หรือค่าคงที่ก่อนคอมไพล์</td><td><code>#define PI 3.14159</code></td></tr>
<tr><td><code>#ifdef NAME</code></td><td>คอมไพล์ส่วนถัดไปเมื่อ NAME ถูกกำหนดแล้ว</td><td>เปิด debug code</td></tr>
<tr><td><code>#ifndef NAME</code></td><td>คอมไพล์ส่วนถัดไปเมื่อ NAME ยังไม่ถูกกำหนด</td><td>กำหนดค่า default หรือ include guard</td></tr>
<tr><td><code>#endif</code></td><td>ปิดเงื่อนไข preprocessor</td><td>ต้องจับคู่กับ #if/#ifdef/#ifndef</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

#define PI 3.14159
#define CIRCLE_AREA(radius) (PI * (radius) * (radius))

#ifndef APP_NAME
#define APP_NAME "C Basics"
#endif

#ifdef DEBUG
#define BUILD_MODE "Debug"
#else
#define BUILD_MODE "Release"
#endif

int main(void) {
    double radius = 3.0;

    printf("%s\\n", APP_NAME);
    printf("Build mode: %s\\n", BUILD_MODE);
    printf("Circle area: %.2f\\n", CIRCLE_AREA(radius));
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>#include &lt;stdio.h&gt;</code> นำคำประกาศของ printf เข้ามา</li>
<li><code>#define PI 3.14159</code> กำหนดชื่อแทนค่าพาย</li>
<li><code>CIRCLE_AREA(radius)</code> สร้าง macro คำนวณพื้นที่ โดยครอบพารามิเตอร์ด้วยวงเล็บ</li>
<li><code>#ifndef APP_NAME</code> ตรวจว่า APP_NAME ยังไม่ถูกกำหนดจากภายนอก</li>
<li><code>#define APP_NAME ...</code> กำหนดชื่อเริ่มต้นเมื่อไม่มีค่าอื่น</li>
<li><code>#ifdef DEBUG</code> เลือก BUILD_MODE เป็น Debug เมื่อกำหนด macro นี้</li>
<li><code>#else</code> ใช้ Release เมื่อ DEBUG ไม่ได้กำหนด</li>
<li><code>#endif</code> ปิดเงื่อนไข preprocessor แต่ละชุด</li>
<li><code>CIRCLE_AREA(radius)</code> แทนด้วยสูตรก่อนคอมไพล์และส่งผลให้ printf</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ใส่ <code>;</code> ท้ายบรรทัด <code>#define</code> ทำให้เครื่องหมายถูกแทนไปด้วย</li>
<li>เขียน macro นิพจน์โดยไม่ครอบพารามิเตอร์ด้วยวงเล็บ ทำให้ precedence เปลี่ยนผลลัพธ์</li>
<li>ขาด <code>#endif</code> หรือจัดคู่เงื่อนไขผิด</li>
<li>macro ทำ textual substitution ไม่ใช่ฟังก์ชัน จึงควรระวังอาร์กิวเมนต์ที่มี side effect</li>
</ul></div>`,
    challenge: 'กำหนด #define สำหรับ PI และ macro คำนวณพื้นที่ พร้อมใช้ #ifndef กำหนดชื่อโปรแกรมเริ่มต้น',
    solutionCode: `#include <stdio.h>

#define PI 3.14159
#define AREA(radius) (PI * (radius) * (radius))

#ifndef APP_NAME
#define APP_NAME "Circle Calculator"
#endif

int main(void) {
    double radius = 4.0;
    printf("%s\\n", APP_NAME);
    printf("Area: %.2f\\n", AREA(radius));
    return 0;
}`
  },
  {
    category: 'หมวดที่ 4: ชนิดข้อมูลขั้นสูงและการจัดการไฟล์',
    title: 'Input/output with files',
    summary: 'ใช้ fopen() เปิดไฟล์, fprintf() เขียนข้อมูล และ fgets() อ่านข้อมูล อย่าลืมตรวจสอบไฟล์และปิดด้วย fclose()',
    principlesHtml: `<p>ภาษา C จัดการไฟล์ผ่าน <code>FILE *</code> ซึ่งเป็น stream ที่เชื่อมโปรแกรมกับไฟล์ การทำงานทั่วไปคือเปิดไฟล์ด้วย <code>fopen</code>, ตรวจว่าการเปิดสำเร็จ, อ่านหรือเขียนข้อมูล แล้วปิด stream ด้วย <code>fclose</code>.</p>
<p>โหมด <code>"w"</code> สร้างไฟล์ใหม่หรือเขียนทับไฟล์เดิม ส่วน <code>"r"</code> ใช้อ่านไฟล์ที่มีอยู่แล้ว ฟังก์ชัน <code>fprintf</code> เขียนข้อมูลตาม format, <code>fscanf</code> อ่านค่าตาม format และ <code>fgets</code> อ่านข้อความทั้งบรรทัดโดยจำกัดความยาว ป้องกันเขียนเกิน buffer</p>`,
    syntaxHtml: `<pre class="c-syntax">FILE *file = fopen("data.txt", "w");
if (file == NULL) { /* จัดการ error */ }
fprintf(file, "%d %s\\n", id, name);
fclose(file);

file = fopen("data.txt", "r");
fscanf(file, "%d %31s", &amp;id, name);
fgets(line, sizeof line, file);
fclose(file);</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>ฟังก์ชัน/โหมด</th><th>หน้าที่</th><th>ข้อควรจำ</th></tr></thead><tbody>
<tr><td><code>fopen(path, "w")</code></td><td>เปิดเพื่อเขียน/สร้างใหม่</td><td>ไฟล์เดิมจะถูกล้าง</td></tr>
<tr><td><code>fopen(path, "r")</code></td><td>เปิดเพื่ออ่าน</td><td>ล้มเหลวหากไม่มีไฟล์หรือไม่มีสิทธิ์</td></tr>
<tr><td><code>fprintf</code></td><td>เขียนข้อความตาม format</td><td>ตรวจค่าที่คืนเมื่อจำเป็น</td></tr>
<tr><td><code>fscanf</code></td><td>อ่านข้อมูลตาม format</td><td>ตรวจจำนวนรายการที่อ่านได้</td></tr>
<tr><td><code>fgets</code></td><td>อ่านได้ไม่เกิน buffer size - 1</td><td>อาจเก็บ newline ไว้ในข้อความ</td></tr>
<tr><td><code>fclose</code></td><td>ปิด stream และ flush ข้อมูล</td><td>เรียกให้ครบเมื่อเปิดสำเร็จ</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>

int main(void) {
    const char *filename = "lesson.txt";
    FILE *file = fopen(filename, "w");
    if (file == NULL) {
        perror("Cannot open file for writing");
        return 1;
    }
    if (fprintf(file, "%d %s\\n", 101, "Mali") < 0) {
        fprintf(stderr, "Write failed\\n");
        fclose(file);
        return 1;
    }
    if (fclose(file) != 0) {
        perror("Cannot close file after writing");
        return 1;
    }

    file = fopen(filename, "r");
    if (file == NULL) {
        perror("Cannot open file for reading");
        return 1;
    }
    int id;
    char name[32];
    char line[100];
    if (fscanf(file, "%d %31s", &id, name) != 2) {
        fprintf(stderr, "Could not read the record\\n");
        fclose(file);
        return 1;
    }
    printf("Read with fscanf: id=%d, name=%s\\n", id, name);

    rewind(file);
    if (fgets(line, sizeof(line), file) == NULL) {
        fprintf(stderr, "Could not read the line\\n");
        fclose(file);
        return 1;
    }
    printf("Read with fgets: %s", line);
    if (fclose(file) != 0) {
        perror("Cannot close file after reading");
        return 1;
    }
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>fopen(filename, "w")</code> สร้าง lesson.txt หรือเขียนทับไฟล์เดิม</li>
<li>ตรวจ <code>file == NULL</code> เพราะการเปิดไฟล์อาจล้มเหลว</li>
<li><code>fprintf</code> เขียนรหัสและชื่อให้อยู่ในบรรทัดเดียว พร้อม newline</li>
<li>ตรวจผลเขียน และปิดไฟล์แม้เกิดข้อผิดพลาด</li>
<li><code>fclose(file)</code> ปิดไฟล์และตรวจว่าการปิดสำเร็จ</li>
<li>เปิดไฟล์เดิมด้วยโหมด <code>"r"</code> แล้วตรวจผลอีกครั้ง</li>
<li><code>fscanf</code> อ่านจำนวนเต็มและคำ โดยจำกัดชื่อไม่เกิน 31 ตัวอักษร</li>
<li><code>rewind(file)</code> ย้ายตำแหน่งอ่านกลับไปต้นไฟล์</li>
<li><code>fgets</code> อ่านข้อความหนึ่งบรรทัดลง buffer ที่มีขนาดกำหนด</li>
<li>ปิด stream หลังอ่านเสร็จ และรายงาน error หากปิดไม่สำเร็จ</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ไม่ตรวจ <code>fopen</code> แล้วใช้ FILE pointer ที่เป็น NULL</li>
<li>ใช้โหมด <code>"w"</code> โดยไม่ทราบว่าจะล้างข้อมูลไฟล์เดิม</li>
<li>ไม่ตรวจค่าที่ <code>fscanf</code> คืน ทำให้ใช้ตัวแปรที่อ่านไม่สำเร็จ</li>
<li>ใช้ <code>%s</code> โดยไม่กำหนดความกว้าง อาจเขียนเกินอาเรย์</li>
<li>ลืม <code>fclose</code> หรือคิดว่าอ่าน/เขียนแล้วไม่ต้องปิด stream</li>
</ul></div>`,
    challenge: 'เขียนรหัสและชื่อหนึ่งรายการลงไฟล์ จากนั้นอ่านกลับด้วย fscanf และ fgets แล้วแสดงผลทั้งสองแบบ',
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *file = fopen("student.txt", "w");
    if (file == NULL) {
        perror("fopen for writing");
        return 1;
    }
    if (fprintf(file, "%d %s\\n", 202, "Nida") < 0) {
        fclose(file);
        return 1;
    }
    if (fclose(file) != 0) {
        perror("fclose after writing");
        return 1;
    }

    file = fopen("student.txt", "r");
    if (file == NULL) {
        perror("fopen for reading");
        return 1;
    }

    int id;
    char name[32];
    char line[64];
    if (fscanf(file, "%d %31s", &id, name) != 2) {
        fprintf(stderr, "Invalid record\\n");
        fclose(file);
        return 1;
    }
    printf("Record: %d %s\\n", id, name);
    rewind(file);
    if (fgets(line, sizeof(line), file) != NULL) {
        printf("Line: %s", line);
    }
    if (fclose(file) != 0) {
        perror("fclose after reading");
        return 1;
    }
    return 0;
}`
  },
  {
    category: 'หมวดที่ 5: ข้อความและเวลา',
    title: 'String',
    summary: 'สตริงในภาษา C คืออาเรย์ของ char ที่ลงท้ายด้วยอักขระพิเศษ \\0 จึงต้องเตรียมพื้นที่เผื่ออักขระปิดท้ายเสมอ',
    principlesHtml: `    <p>C ไม่มีชนิด string แยกต่างหาก ข้อความเก็บเป็นอาเรย์ของ <code>char</code> และต้องมีอักขระ null <code>'\\0'</code> ปิดท้าย เพื่อให้ฟังก์ชันรู้ว่าข้อความจบตรงไหน เช่นข้อความ 5 ตัวอักษรต้องใช้พื้นที่อย่างน้อย 6 bytes</p>
    <p>ประกาศข้อความได้ด้วยการกำหนด string literal ให้ char array หรือรับทีละตัว การแสดงด้วย <code>%s</code> และ <code>puts</code> จะอ่านต่อไปจนพบ <code>'\\0'</code> ส่วน <code>fgets</code> รับข้อความที่มีช่องว่างได้และจำกัดจำนวนตัวอักษรตามขนาด buffer</p>`,
        syntaxHtml: `<pre class="c-syntax">char greeting[] = "Hello"; /* มี '\\0' ต่อท้าย */
char name[40];
if (fgets(name, sizeof name, stdin) != NULL) {
    printf("%s", name);
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>รูปแบบ</th><th>ความหมาย</th><th>ตัวอย่าง</th></tr></thead><tbody>
<tr><td><code>char text[6] = "Hello";</code></td><td>5 ตัวอักษรและ null terminator</td><td>ขนาดรวมต้องเป็น 6</td></tr>
<tr><td><code>'\\0'</code></td><td>ตัวอักษรปิดท้ายสตริง</td><td>มีค่าเป็น 0</td></tr>
<tr><td><code>fgets(s, n, stdin)</code></td><td>รับข้อความไม่เกิน n-1 ตัว</td><td>เก็บ newline ถ้ามีพื้นที่</td></tr>
<tr><td><code>printf("%s", s)</code></td><td>แสดงจนถึง null terminator</td><td>s ต้องปิดท้ายถูกต้อง</td></tr>
<tr><td><code>s[i]</code></td><td>เข้าถึงตัวอักษรตำแหน่ง i</td><td>เริ่ม index จาก 0</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[40];

    printf("Enter your name: ");
    if (fgets(name, sizeof(name), stdin) == NULL) {
        fprintf(stderr, "Could not read the name\\n");
        return 1;
    }

    size_t length = strcspn(name, "\\n");
    name[length] = '\\0';
    printf("Hello, %s!\\n", name);
    printf("First character: %c\\n", name[0]);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>char name[40]</code> จองพื้นที่ได้สูงสุด 39 ตัวอักษร บวก null terminator</li>
<li><code>fgets</code> รับข้อความจาก stdin รวมช่องว่างได้ และจำกัดการเขียนไม่ให้เกิน array</li>
<li>ตรวจว่า <code>fgets</code> ไม่คืน NULL ก่อนนำข้อความไปใช้</li>
<li><code>strcspn(name, "\\n")</code> หาตำแหน่ง newline ที่ fgets อาจเก็บมา</li>
<li><code>name[length] = '\\0';</code> แทน newline ด้วย null terminator</li>
<li><code>printf("%s", name)</code> แสดง string ตั้งแต่ต้นจนถึง <code>'\\0'</code></li>
<li><code>name[0]</code> อ่านตัวอักษรแรกของอาเรย์</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ลืมเผื่อ 1 byte สำหรับ <code>'\\0'</code> ทำให้ string ไม่จบในตำแหน่งที่คาด</li>
<li>เขียนเกินขนาด char array ซึ่งอาจทำให้ข้อมูลอื่นเสียหาย</li>
<li>ใช้ <code>scanf("%s", ...)</code> โดยไม่กำหนดความกว้างหรือรับข้อความที่มีช่องว่าง</li>
<li>ลืมว่า <code>fgets</code> อาจเก็บ newline เมื่อมีพื้นที่เหลือ</li>
<li>ใช้ <code>%s</code> กับ char array ที่ไม่มี null terminator</li>
</ul></div>`,
    challenge: 'รับข้อความหนึ่งบรรทัด แล้วแสดงตัวอักษรแต่ละตัวพร้อมตำแหน่ง index โดยหยุดเมื่อพบ null terminator',
    solutionCode: `#include <stdio.h>
#include <string.h>

int main(void) {
    char text[80];
    printf("Enter a line: ");
    if (fgets(text, sizeof(text), stdin) == NULL) {
        fprintf(stderr, "Input error\\n");
        return 1;
    }

    text[strcspn(text, "\\n")] = '\\0';
    for (size_t index = 0; text[index] != '\\0'; index++) {
        printf("index %zu: %c\\n", index, text[index]);
    }
    return 0;
}`
  },
  {
    category: 'หมวดที่ 5: ข้อความและเวลา',
    title: 'String functions',
    summary: 'ฟังก์ชันใน string.h ช่วยจัดการข้อความ เช่น strlen() หาความยาว, strcmp() เปรียบเทียบ และ strncat() ต่อข้อความอย่างจำกัด',
    principlesHtml: `    <p>ไลบรารี <code>&lt;string.h&gt;</code> มีฟังก์ชันพื้นฐานสำหรับ C string ซึ่งทุกฟังก์ชันคาดหวังข้อความที่มี <code>'\\0'</code> ปิดท้าย <code>strlen</code> นับจำนวนอักขระโดยไม่รวม null terminator, <code>strcpy</code> คัดลอกข้อความ, <code>strcat</code> ต่อข้อความท้ายปลายทาง และ <code>strcmp</code> เปรียบเทียบข้อความตามลำดับตัวอักษร</p>
<p>ฟังก์ชันเหล่านี้ไม่ทราบขนาด buffer ปลายทาง จึงต้องคำนวณพื้นที่ให้พอและตรวจขนาดก่อนคัดลอกหรือต่อข้อความ</p>`,
    syntaxHtml: `<pre class="c-syntax">size_t length = strlen(text);
strcpy(destination, source);
strcat(destination, suffix);
int result = strcmp(first, second);</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>ฟังก์ชัน</th><th>ผลลัพธ์/หน้าที่</th><th>ข้อควรจำ</th></tr></thead><tbody>
<tr><td><code>strlen(s)</code></td><td>คืนจำนวนตัวอักษรก่อน <code>'\\0'</code></td><td>ชนิดผลลัพธ์คือ <code>size_t</code></td></tr>
<tr><td><code>strcpy(dst, src)</code></td><td>คัดลอก src รวม null terminator</td><td>dst ต้องมีพื้นที่พอ</td></tr>
<tr><td><code>strcat(dst, src)</code></td><td>ต่อ src ท้ายข้อความ dst</td><td>dst ต้องมีพื้นที่พอสำหรับผลรวมและ <code>'\\0'</code></td></tr>
<tr><td><code>strcmp(a, b)</code></td><td>คืน 0 หากเท่ากัน, ค่าลบ/บวกเมื่อเรียงก่อน/หลัง</td><td>อย่าใช้ <code>==</code> เปรียบเทียบ string</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char greeting[32] = "Hello";
    const char suffix[] = ", C";
    char copy[32];

    size_t required = strlen(greeting) + strlen(suffix) + 1;
    if (required > sizeof(greeting)) {
        fprintf(stderr, "Not enough space\\n");
        return 1;
    }
    strcat(greeting, suffix);
    strcpy(copy, greeting);

    printf("Text: %s\\n", copy);
    printf("Length: %zu\\n", strlen(copy));
    printf("Matches: %s\\n", strcmp(copy, "Hello, C") == 0 ? "yes" : "no");
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>greeting</code> มี buffer 32 bytes และเริ่มต้นด้วย "Hello"</li>
<li><code>suffix</code> เก็บข้อความที่จะต่อท้าย รวม null terminator ของตัวเอง</li>
<li><code>strlen</code> นับความยาวทั้งสองข้อความ และบวก 1 สำหรับ terminator ของผลลัพธ์</li>
<li>ตรวจว่าพื้นที่ที่ต้องการไม่เกินขนาด buffer ก่อนเรียกฟังก์ชันคัดลอก/ต่อ</li>
<li><code>strcat(greeting, suffix)</code> ต่อข้อความไว้ท้าย greeting</li>
<li><code>strcpy(copy, greeting)</code> คัดลอกผลลัพธ์ไปยัง buffer อีกชุด</li>
<li><code>strlen(copy)</code> แสดงจำนวนอักขระ โดยไม่รวม <code>'\\0'</code></li>
<li><code>strcmp(...) == 0</code> ตรวจว่าข้อความเหมือนกัน</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li><code>strcpy</code> และ <code>strcat</code> ไม่ตรวจขนาด destination ให้เอง</li>
<li>ลืมบวก 1 byte สำหรับ null terminator เมื่อคำนวณพื้นที่ที่ต้องใช้</li>
<li>ใช้ <code>==</code> เปรียบเทียบ address ของ string แทนการเปรียบเทียบเนื้อหาด้วย strcmp</li>
<li>ส่ง buffer ที่ไม่มี <code>'\\0'</code> ให้ฟังก์ชันใน string.h</li>
<li>ใช้ source และ destination ที่ทับซ้อนกันกับ strcpy/strcat</li>
</ul></div>`,
    challenge: 'รับข้อความสองคำโดยจำกัดความยาว เปรียบเทียบด้วย strcmp และแสดงความยาวของแต่ละคำ',
    solutionCode: `#include <stdio.h>
#include <string.h>

int main(void) {
    char first[21];
    char second[21];

    printf("Enter two words: ");
    if (scanf("%20s %20s", first, second) != 2) {
        fprintf(stderr, "Input error\\n");
        return 1;
    }

    printf("First length: %zu\\n", strlen(first));
    printf("Second length: %zu\\n", strlen(second));
    if (strcmp(first, second) == 0) {
        printf("The words are equal\\n");
    } else {
        printf("The words are different\\n");
    }
    return 0;
}`
  },
  {
    category: 'หมวดที่ 5: ข้อความและเวลา',
    title: 'Time',
    summary: 'ไลบรารี time.h มี time() สำหรับอ่านเวลาปัจจุบัน และ localtime() สำหรับแปลงเป็นเวลาท้องถิ่น',
    principlesHtml: `<p><code>&lt;time.h&gt;</code> มีชนิด <code>time_t</code> สำหรับแทนเวลาแบบปฏิทินที่ระบบจัดเก็บ และฟังก์ชัน <code>time(NULL)</code> ใช้อ่านเวลาปัจจุบัน หากสำเร็จจะได้จำนวนวินาทีตาม epoch ของระบบ</p>
<p><code>localtime(&amp;now)</code> แปลงค่า time_t เป็น pointer ไปยัง <code>struct tm</code> ซึ่งแยกเป็นปี เดือน วัน ชั่วโมง นาที วินาที และวันในสัปดาห์ การแปลงนี้อิงเขตเวลาท้องถิ่นของเครื่อง และอาจคืน NULL เมื่อแปลงไม่ได้</p>`,
    syntaxHtml: `<pre class="c-syntax">time_t now = time(NULL);
struct tm *local = localtime(&amp;now);
if (local != NULL) {
    int year = local-&gt;tm_year + 1900;
    int month = local-&gt;tm_mon + 1;
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>สมาชิก/ฟังก์ชัน</th><th>ความหมาย</th><th>การแปลงที่พบบ่อย</th></tr></thead><tbody>
<tr><td><code>time_t</code></td><td>ชนิดข้อมูลแทนเวลา</td><td>ใช้กับ <code>time()</code></td></tr>
<tr><td><code>time(NULL)</code></td><td>อ่านเวลาปัจจุบัน</td><td>ตรวจค่าล้มเหลวด้วย <code>(time_t)-1</code></td></tr>
<tr><td><code>localtime(&amp;now)</code></td><td>แปลงเป็นเวลาท้องถิ่นใน struct tm</td><td>ตรวจ pointer ที่คืนว่าไม่เป็น NULL</td></tr>
<tr><td><code>tm_year</code></td><td>ปีนับจาก 1900</td><td>ปีจริงคือ <code>tm_year + 1900</code></td></tr>
<tr><td><code>tm_mon</code></td><td>เดือนช่วง 0–11</td><td>เดือนที่คนใช้คือ <code>tm_mon + 1</code></td></tr>
<tr><td><code>tm_mday</code>, <code>tm_hour</code></td><td>วันของเดือนและชั่วโมง</td><td>ค่าอ่านได้ตรงตามสมาชิก</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>
#include <time.h>

int main(void) {
    time_t now = time(NULL);
    if (now == (time_t)-1) {
        fprintf(stderr, "Could not read current time\\n");
        return 1;
    }

    struct tm *localPointer = localtime(&now);
    if (localPointer == NULL) {
        fprintf(stderr, "Could not convert local time\\n");
        return 1;
    }
    struct tm local = *localPointer;

    printf("Year: %d\\n", local.tm_year + 1900);
    printf("Month: %d\\n", local.tm_mon + 1);
    printf("Day: %d\\n", local.tm_mday);
    printf("Time: %02d:%02d:%02d\\n",
           local.tm_hour, local.tm_min, local.tm_sec);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>time(NULL)</code> อ่านเวลาปัจจุบันเป็นค่า <code>time_t</code></li>
<li>เปรียบเทียบกับ <code>(time_t)-1</code> เพื่อตรวจความล้มเหลว</li>
<li><code>localtime(&amp;now)</code> แปลงค่าเป็น struct tm ตามเขตเวลาท้องถิ่น</li>
<li>ตรวจ pointer ที่คืนก่อนอ่านสมาชิก</li>
<li><code>struct tm local = *localPointer;</code> คัดลอกค่ามาเก็บไว้ในตัวแปรของเรา</li>
<li><code>tm_year + 1900</code> แปลงปีที่นับจาก 1900 เป็นปีปฏิทิน</li>
<li><code>tm_mon + 1</code> แปลงเดือนจากช่วง 0–11 เป็น 1–12</li>
<li><code>tm_mday</code>, <code>tm_hour</code>, <code>tm_min</code> และ <code>tm_sec</code> คือวันและเวลาปัจจุบัน</li>
<li><code>%02d</code> แสดงตัวเลขอย่างน้อยสองหลักโดยเติม 0 ด้านหน้า</li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ลืมตรวจ <code>time</code> หรือ <code>localtime</code> ว่าล้มเหลวหรือไม่</li>
<li>แสดง <code>tm_year</code> ตรง ๆ โดยไม่บวก 1900</li>
<li>แสดง <code>tm_mon</code> ตรง ๆ โดยไม่บวก 1 เพราะค่าเริ่มจาก 0</li>
<li>สับสนระหว่างเวลาท้องถิ่นจาก localtime กับเวลา UTC</li>
<li>เก็บ pointer ที่ localtime คืนไว้นานเกินไป; สำเนา struct tm หากต้องการเก็บค่าไว้ใช้งาน</li>
</ul></div>`,
    challenge: 'ใช้ time.h อ่านเวลาปัจจุบัน ตรวจ error และแสดงปี เดือน วัน กับเวลาในรูปแบบ HH:MM:SS',
    solutionCode: `#include <stdio.h>
#include <time.h>

int main(void) {
    time_t current = time(NULL);
    if (current == (time_t)-1) {
        fprintf(stderr, "time failed\\n");
        return 1;
    }

    struct tm *local = localtime(&current);
    if (local == NULL) {
        fprintf(stderr, "localtime failed\\n");
        return 1;
    }

    printf("%04d-%02d-%02d %02d:%02d:%02d\\n",
           local->tm_year + 1900, local->tm_mon + 1, local->tm_mday,
           local->tm_hour, local->tm_min, local->tm_sec);
    return 0;
}`
  },
  {
    category: 'หมวดที่ 5: ข้อความและเวลา',
    title: 'การจัดรูปแบบวันที่และเวลา',
    summary: 'strftime() จัดรูปแบบวันและเวลาเป็นข้อความ โดยเลือกตัวกำหนดรูปแบบ เช่น %Y ปี, %m เดือน, %d วัน และ %A ชื่อวัน',
    principlesHtml: `<p><code>strftime</code> แปลงข้อมูล <code>struct tm</code> ให้เป็นข้อความตาม format string โดยเขียนลง buffer ที่เราระบุขนาด ฟังก์ชันคืนจำนวนอักขระที่เขียน ไม่รวม null terminator และคืน 0 เมื่อ buffer ไม่พอหรือไม่สามารถสร้างข้อความได้</p>
<p>รหัสรูปแบบขึ้นต้นด้วย <code>%</code> เช่น <code>%Y-%m-%d</code> ให้วันที่แบบ ISO และ <code>%H:%M:%S</code> ให้เวลา 24 ชั่วโมง ชื่อวันและเดือนอาจขึ้นกับ locale ของระบบ</p>`,
    syntaxHtml: `<pre class="c-syntax">char output[64];
size_t written = strftime(
    output, sizeof output, "%Y-%m-%d %H:%M:%S", localTime);
if (written == 0) {
    /* buffer เล็กเกินไปหรือจัดรูปแบบไม่สำเร็จ */
}</pre>
<div class="c-table-wrap"><table class="c-detail-table"><thead><tr><th>รหัส</th><th>ความหมาย</th><th>ตัวอย่าง</th></tr></thead><tbody>
<tr><td><code>%Y</code></td><td>ปี ค.ศ. 4 หลัก</td><td>2025</td></tr>
<tr><td><code>%m</code></td><td>เดือน 01–12</td><td>03</td></tr>
<tr><td><code>%d</code></td><td>วันของเดือน 01–31</td><td>09</td></tr>
<tr><td><code>%H</code></td><td>ชั่วโมงแบบ 24 ชั่วโมง</td><td>08 หรือ 20</td></tr>
<tr><td><code>%M</code>, <code>%S</code></td><td>นาทีและวินาที</td><td>05:07</td></tr>
<tr><td><code>%A</code>, <code>%B</code></td><td>ชื่อวันและชื่อเดือนแบบเต็ม</td><td>อาจขึ้นกับ locale</td></tr>
<tr><td><code>%%</code></td><td>แสดงเครื่องหมายเปอร์เซ็นต์</td><td>%</td></tr>
</tbody></table></div>`,
    code: `#include <stdio.h>
#include <time.h>

int main(void) {
    time_t now = time(NULL);
    if (now == (time_t)-1) {
        fprintf(stderr, "Could not read current time\\n");
        return 1;
    }
    struct tm *local = localtime(&now);
    if (local == NULL) {
        fprintf(stderr, "Could not convert local time\\n");
        return 1;
    }

    char isoDate[32];
    char readableDate[64];
    char timeText[16];
    if (strftime(isoDate, sizeof(isoDate), "%Y-%m-%d", local) == 0 ||
        strftime(readableDate, sizeof(readableDate), "%A, %d %B %Y", local) == 0 ||
        strftime(timeText, sizeof(timeText), "%H:%M:%S", local) == 0) {
        fprintf(stderr, "Output buffer too small\\n");
        return 1;
    }

    printf("ISO date: %s\\n", isoDate);
    printf("Readable date: %s\\n", readableDate);
    printf("Time: %s\\n", timeText);
    return 0;
}`,
    lineByLineHtml: `<ol class="c-line-notes">
<li><code>time(NULL)</code> อ่านเวลาปัจจุบัน และตรวจค่าว่าล้มเหลวหรือไม่</li>
<li><code>localtime(&amp;now)</code> สร้าง struct tm สำหรับเวลาท้องถิ่น แล้วตรวจ pointer</li>
<li><code>isoDate</code>, <code>readableDate</code> และ <code>timeText</code> เป็น buffer สำหรับผลลัพธ์</li>
<li><code>strftime(..., "%Y-%m-%d", local)</code> สร้างวันที่แบบปี-เดือน-วัน</li>
<li><code>"%A, %d %B %Y"</code> สร้างวันที่พร้อมชื่อวันและชื่อเดือน</li>
<li><code>"%H:%M:%S"</code> สร้างเวลาแบบ 24 ชั่วโมง</li>
<li>ตรวจค่าที่ strftime คืนว่าไม่เป็น 0 เพื่อยืนยันว่าข้อความพอดีกับ buffer</li>
<li>แสดงข้อความที่จัดรูปแบบแล้วด้วย <code>%s</code></li>
</ol>`,
    pitfallsHtml: `<div class="warn-box"><ul>
<li>ใช้ buffer เล็กเกินไปแล้วไม่ตรวจค่าที่ strftime คืน</li>
<li>เข้าใจผิดว่าค่าที่คืนรวม null terminator; จำนวนที่คืนไม่รวมตัวปิดท้าย</li>
<li>สลับ <code>%M</code> (นาที) กับ <code>%m</code> (เดือน)</li>
<li>สับสน <code>%H</code> (24 ชั่วโมง) กับ <code>%I</code> (12 ชั่วโมง)</li>
<li>คาดหวังชื่อวัน/เดือนภาษาใดภาษาหนึ่งโดยไม่คำนึงถึง locale</li>
</ul></div>`,
    challenge: 'แสดงวันที่ปัจจุบันทั้งรูปแบบ YYYY-MM-DD และรูปแบบอ่านง่ายพร้อมชื่อวัน รวมถึงเวลา HH:MM:SS',
    solutionCode: `#include <stdio.h>
#include <time.h>

int main(void) {
    time_t now = time(NULL);
    if (now == (time_t)-1) {
        fprintf(stderr, "time failed\\n");
        return 1;
    }

    struct tm *local = localtime(&now);
    if (local == NULL) {
        fprintf(stderr, "localtime failed\\n");
        return 1;
    }

    char iso[32];
    char friendly[80];
    char clock[16];
    if (strftime(iso, sizeof(iso), "%Y-%m-%d", local) == 0 ||
        strftime(friendly, sizeof(friendly), "%A, %d %B %Y", local) == 0 ||
        strftime(clock, sizeof(clock), "%H:%M:%S", local) == 0) {
        fprintf(stderr, "strftime buffer too small\\n");
        return 1;
    }

    printf("%s\\n%s\\n%s\\n", iso, friendly, clock);
    return 0;
}`
  }
];
