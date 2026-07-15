// ตั้งค่า Vuetify แบบดิบที่สุด — ลงทะเบียน component/directive ทั้งหมด
// จงใจ "ไม่" กำหนด theme (สี/ฟอนต์/โทน) ปล่อยให้ใช้ค่าเริ่มต้นของ Vuetify ล้วน ๆ
// => สิ่งที่นักศึกษาต้องมาเติมภายหลังคือระบบดีไซน์ (theme, tokens, typography)
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default createVuetify({
  components,
  directives
  // ไม่มี theme ตรงนี้ — ตั้งใจปล่อยว่าง
})
