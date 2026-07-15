<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderStore } from '../stores/order'
import StaffDialog from '../components/StaffDialog.vue'
import BillDialog from '../components/BillDialog.vue'

const order = useOrderStore()
const router = useRouter()

const snackbar = ref(false)
const snackText = ref('')
const staffOpen = ref(false)
const billOpen = ref(false)

function showSnack(text) {
  snackText.value = text
  snackbar.value = true
}

// สีสถานะ (แบบดิบ ๆ ตัดกันเอง)
function statusColor(s) {
  if (s === 'ส่งครัว') return '#868e96'
  if (s === 'กำลังทำ') return '#e8590c'
  return '#2f9e44'
}

function advance(o, it) {
  order.advanceItem(o.no, it.lineId)
}

function onStaffCall(reason) {
  order.callStaff(reason)
  showSnack('เรียกพนักงานแล้ว: ' + reason)
}
</script>

<template>
  <div style="width:1000px; margin:0 auto; padding-top:12px;">
    <h2 style="font-size:22px; color:#1864ab; margin:4px 0 12px 4px;">ติดตามออเดอร์</h2>

    <!-- ยังไม่มีออเดอร์ -->
    <div v-if="!order.hasOrders" style="font-size:14px; color:#868e96; padding:16px 4px;">
      ยังไม่มีออเดอร์ที่ส่งเข้าครัว
      <button @click="router.push('/menu')" style="background:#f76707; color:#fff; border:none; padding:6px 12px; margin-left:10px; cursor:pointer;">ไปสั่งอาหาร</button>
    </div>

    <div v-else>
      <!-- แต่ละออเดอร์: จัดกล่องเองแบบดิบ ๆ -->
      <div
        v-for="o in order.orders"
        :key="o.no"
        style="width:960px; border:1px solid #ced4da; padding:9px 12px; margin-bottom:12px; background:#fff;">

        <div style="font-size:15px; color:#212529;">
          ออเดอร์ #{{ o.no }} · โต๊ะ {{ o.table }}
          <span style="font-size:11px; color:#adb5bd; margin-left:8px;">ส่งเมื่อ {{ String(o.at) }}</span>
        </div>

        <!-- รายการในออเดอร์ + สถานะรายเมนู + ปุ่มไล่สถานะ -->
        <div
          v-for="it in o.items"
          :key="it.lineId"
          style="padding:6px 2px; border-top:1px dashed #e9ecef;">
          <span style="font-size:14px; color:#343a40;">{{ it.name }} x{{ it.qty }}</span>
          <span :style="{ fontSize:'13px', marginLeft:'10px', color: statusColor(it.status) }">[{{ it.status }}]</span>

          <span style="float:right;">
            <button
              v-if="it.status !== 'เสิร์ฟแล้ว'"
              @click="advance(o, it)"
              style="background:#4263eb; color:#fff; border:none; font-size:12px; padding:4px 10px; cursor:pointer;">
              ไล่สถานะ →
            </button>
            <span v-else style="font-size:12px; color:#2f9e44;">เสร็จแล้ว</span>
          </span>
          <div style="clear:both;"></div>

          <div v-if="it.toppings && it.toppings.length" style="font-size:11px; color:#868e96; margin-top:1px;">
            + {{ it.toppings.map(t => t.name).join(', ') }}
          </div>
          <div v-if="it.note" style="font-size:11px; color:#5f3dc4;">หมายเหตุ: {{ it.note }}</div>
        </div>
      </div>

      <!-- ปุ่มการกระทำท้ายหน้า: คนละสไตล์ -->
      <div style="margin-top:6px;">
        <button @click="router.push('/menu')" style="background:#2f9e44; color:#fff; border:none; font-size:14px; padding:9px 16px; margin-right:12px; cursor:pointer;">สั่งเพิ่ม</button>
        <button @click="staffOpen = true" style="background:#495057; color:#fff; border:none; font-size:14px; padding:9px 16px; margin-right:12px; cursor:pointer;">เรียกพนักงาน</button>
        <button @click="billOpen = true" style="background:#d6336c; color:#fff; border:none; font-size:15px; padding:10px 20px; cursor:pointer;">เช็คบิล / แยกบิล</button>
      </div>
    </div>

    <!-- คำขอเรียกพนักงานที่ค้างอยู่ -->
    <div v-if="order.staffRequests.length > 0" style="width:960px; margin-top:22px;">
      <h3 style="font-size:15px; color:#495057; margin:0 0 6px 2px;">กำลังเรียกพนักงาน</h3>
      <div
        v-for="r in order.staffRequests"
        :key="r.id"
        style="background:#fff3bf; padding:6px 10px; margin-bottom:4px; font-size:13px; color:#343a40;">
        {{ r.reason }}
        <button @click="order.resolveStaff(r.id)" style="float:right; background:none; border:none; color:#c92a2a; font-size:12px; cursor:pointer; text-decoration:underline;">ยกเลิก</button>
        <div style="clear:both;"></div>
      </div>
    </div>

    <StaffDialog v-model="staffOpen" @call="onStaffCall" />
    <BillDialog v-model="billOpen" />
    <v-snackbar v-model="snackbar" :timeout="2000">{{ snackText }}</v-snackbar>
  </div>
</template>
