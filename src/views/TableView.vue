<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderStore } from '../stores/order'

const router = useRouter()
const order = useOrderStore()

// รายชื่อโต๊ะจำลอง
const tables = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'B1', 'B2', 'B3', 'B4']
const picked = ref(order.table || null)

// เลือกโต๊ะจาก dropdown แล้วไปหน้าเมนู
function confirmTable() {
  if (!picked.value) return
  order.selectTable(picked.value)
  router.push('/menu')
}

// จำลองการสแกน QR ที่โต๊ะ: ถ้าเลือกไว้แล้วใช้ค่านั้น ถ้ายังไม่เลือกใช้โต๊ะ A5
function scanTable() {
  const t = picked.value || 'A5'
  order.selectTable(t)
  picked.value = t
  router.push('/menu')
}
</script>

<template>
  <div style="width:1000px; margin:0 auto; padding-top:18px;">
    <h1 style="font-size:40px; color:#2b8a3e; margin:2px 0 0 0;">ยินดีต้อนรับ</h1>
    <p style="font-size:12px; color:#495057; margin:0 0 26px 3px;">กรุณาเลือกโต๊ะของคุณก่อนเริ่มสั่งอาหาร (จำลองการสแกน QR ที่โต๊ะ)</p>

    <!-- ปุ่มสแกน: ใหญ่มาก สีสด -->
    <button
      @click="scanTable"
      style="background:#f76707; color:#fff; border:none; font-size:22px; padding:18px 40px; margin-bottom:34px; cursor:pointer;">
      สแกนโต๊ะ (จำลอง QR)
    </button>

    <!-- หรือเลือกเอง: จัดวางคนละแนว ระยะห่างมั่ว -->
    <div style="margin-left:9px;">
      <span style="font-size:16px; color:#343a40;">หรือเลือกโต๊ะเอง :</span>

      <select v-model="picked" style="font-size:15px; padding:6px 4px; margin-left:14px; width:180px;">
        <option :value="null" disabled>-- เลือกโต๊ะ --</option>
        <option v-for="t in tables" :key="t" :value="t">โต๊ะ {{ t }}</option>
      </select>

      <!-- ปุ่มยืนยัน: เล็กจิ๋ว สีน้ำเงินคนละโทน วางชิดติดกัน -->
      <v-btn @click="confirmTable" color="blue" size="small" style="margin-left:7px;">เลือกโต๊ะนี้</v-btn>
    </div>

    <p v-if="picked" style="margin-top:40px; font-size:14px; color:#c2255c;">
      คุณกำลังจะสั่งอาหารสำหรับโต๊ะ {{ picked }}
    </p>
  </div>
</template>
