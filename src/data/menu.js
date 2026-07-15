// ข้อมูลเมนูจำลอง (mock) — ไม่มี backend ใช้ข้อมูลในไฟล์นี้ล้วน ๆ
// รูปเป็น "placeholder" สร้างจาก SVG data-URI (ทำงานออฟไลน์ ไม่พึ่งเน็ต)
//
// หมายเหตุ (Lab คาบ 4): ไฟล์นี้คือ "ตรรกะ/ข้อมูล" — เหมือนกันทั้งฉบับ "ก่อน" และ "หลัง"
// สิ่งที่ต่างกันคือ "หน้าตา" ที่หน้าเว็บ ไม่ใช่ข้อมูลตรงนี้

// สร้างรูป placeholder: กล่องสีพื้น + ชื่อจาน (จงใจไม่สวย เป็นแค่ที่กันไว้ให้มีรูป)
function placeholder(text, bg) {
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' width='320' height='220'>" +
    "<rect width='320' height='220' fill='" + bg + "'/>" +
    "<text x='160' y='115' font-size='22' fill='#555' text-anchor='middle' " +
    "font-family='sans-serif'>" + text + "</text></svg>"
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
}

export const CATEGORIES = ['ทั้งหมด', 'จานหลัก', 'ของทานเล่น', 'ของหวาน', 'เครื่องดื่ม']

// ── ตัวเลือกระดับ (ใช้ร่วมทุกเมนูที่เปิดให้เลือก) ──
export const SPICE_LEVELS = ['ไม่เผ็ด', 'เผ็ดน้อย', 'เผ็ดกลาง', 'เผ็ดมาก']
export const SWEET_LEVELS = ['หวานปกติ', 'หวานน้อย', 'หวาน 50%', 'ไม่ใส่น้ำตาล']

// ── ชุดท็อปปิ้งเพิ่ม (name + ราคาที่บวกเพิ่ม) — จับใส่แต่ละเมนูตามความเหมาะสม ──
const TOP_MAIN = [
  { name: 'ไข่ดาว', price: 10 },
  { name: 'ไข่เจียว', price: 15 },
  { name: 'ข้าวเพิ่ม', price: 10 },
  { name: 'เพิ่มเนื้อพิเศษ', price: 20 },
]
const TOP_SNACK = [
  { name: 'น้ำจิ้มเพิ่ม', price: 5 },
  { name: 'จานใหญ่พิเศษ', price: 25 },
]
const TOP_DESSERT = [
  { name: 'ท็อปปิ้งถั่วบด', price: 10 },
  { name: 'ข้าวเหนียวเพิ่ม', price: 15 },
  { name: 'วิปครีม', price: 15 },
]
const TOP_DRINK = [
  { name: 'ไข่มุก', price: 10 },
  { name: 'เยลลี่', price: 10 },
  { name: 'เพิ่มความเข้ม', price: 15 },
]

// เมนู: แต่ละรายการบอกได้ว่ามีตัวเลือกอะไรบ้าง (เผ็ด/หวาน/ท็อปปิ้ง) และเป็น "เมนูแนะนำ" หรือไม่
export const MENU = [
  { id: 1,  name: 'ผัดกะเพราหมูสับ ไข่ดาว', price: 65,  cat: 'จานหลัก',    rec: true,  spice: true,  sweet: false, toppings: TOP_MAIN,    img: placeholder('กะเพราหมู', '#e9d8a6') },
  { id: 2,  name: 'ข้าวผัดปู',              price: 120, cat: 'จานหลัก',    rec: false, spice: true,  sweet: false, toppings: TOP_MAIN,    img: placeholder('ข้าวผัดปู', '#cddafd') },
  { id: 3,  name: 'ผัดไทยกุ้งสด',           price: 90,  cat: 'จานหลัก',    rec: false, spice: true,  sweet: false, toppings: TOP_MAIN,    img: placeholder('ผัดไทย', '#ffd6a5') },
  { id: 4,  name: 'ต้มยำกุ้งน้ำข้น',        price: 150, cat: 'จานหลัก',    rec: true,  spice: true,  sweet: false, toppings: TOP_MAIN,    img: placeholder('ต้มยำกุ้ง', '#ffadad') },
  { id: 5,  name: 'แกงเขียวหวานไก่',        price: 100, cat: 'จานหลัก',    rec: false, spice: true,  sweet: false, toppings: TOP_MAIN,    img: placeholder('เขียวหวาน', '#caffbf') },
  { id: 6,  name: 'หมูสะเต๊ะ',              price: 80,  cat: 'ของทานเล่น', rec: true,  spice: false, sweet: false, toppings: TOP_SNACK,   img: placeholder('หมูสะเต๊ะ', '#fdffb6') },
  { id: 7,  name: 'ปอเปี๊ยะทอด',            price: 60,  cat: 'ของทานเล่น', rec: false, spice: false, sweet: false, toppings: TOP_SNACK,   img: placeholder('ปอเปี๊ยะ', '#e9edc9') },
  { id: 8,  name: 'ไก่ทอดกระเทียม',         price: 75,  cat: 'ของทานเล่น', rec: false, spice: false, sweet: false, toppings: TOP_SNACK,   img: placeholder('ไก่ทอด', '#f1c0e8') },
  { id: 9,  name: 'ข้าวเหนียวมะม่วง',       price: 90,  cat: 'ของหวาน',    rec: true,  spice: false, sweet: true,  toppings: TOP_DESSERT, img: placeholder('มะม่วง', '#fde4cf') },
  { id: 10, name: 'ทับทิมกรอบ',             price: 55,  cat: 'ของหวาน',    rec: false, spice: false, sweet: true,  toppings: TOP_DESSERT, img: placeholder('ทับทิมกรอบ', '#ffc6ff') },
  { id: 11, name: 'ชาเย็น',                 price: 35,  cat: 'เครื่องดื่ม', rec: true,  spice: false, sweet: true,  toppings: TOP_DRINK,   img: placeholder('ชาเย็น', '#d4a373') },
  { id: 12, name: 'น้ำมะนาวโซดา',           price: 45,  cat: 'เครื่องดื่ม', rec: false, spice: false, sweet: true,  toppings: TOP_DRINK,   img: placeholder('มะนาวโซดา', '#bde0fe') }
]

// จำลองการโหลดเมนูจากเซิร์ฟเวอร์ (หน่วงเวลาให้เห็นสถานะ "กำลังโหลด")
// ส่ง fail=true เพื่อจำลองสถานะ "ผิดพลาด" (ไว้ทดสอบสถานะที่ 4 — ดูได้ที่ /menu?fail=1)
export function fetchMenu(fail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) reject(new Error('โหลดเมนูไม่สำเร็จ (จำลองเครือข่ายมีปัญหา)'))
      else resolve(MENU)
    }, 600)
  })
}
