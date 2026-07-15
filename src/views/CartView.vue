<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderStore } from '../stores/order'
import StaffDialog from '../components/StaffDialog.vue'

const order = useOrderStore()
const router = useRouter()

const snackbar = ref(false)
const snackText = ref('')
const staffOpen = ref(false)

function showSnack(text) {
  snackText.value = text
  snackbar.value = true
}

// สรุปตัวเลือกของรายการเป็นข้อความสั้น ๆ
function optionText(item) {
  const parts = []
  if (item.spice) parts.push(item.spice)
  if (item.sweet) parts.push(item.sweet)
  if (item.toppings && item.toppings.length) parts.push('+ ' + item.toppings.map((t) => t.name).join(', '))
  return parts.join(' · ')
}

function onStaffCall(reason) {
  order.callStaff(reason)
  showSnack('เรียกพนักงานแล้ว: ' + reason)
}

// ส่งเข้าครัว: ต้องเลือกโต๊ะก่อน และตะกร้าต้องไม่ว่าง
function sendKitchen() {
  if (!order.table) {
    showSnack('กรุณาเลือกโต๊ะก่อนส่งอาหาร')
    return
  }
  const o = order.sendToKitchen()
  if (o) {
    showSnack('ส่งออเดอร์ #' + o.no + ' เข้าครัวแล้ว')
    router.push('/orders')
  }
}
</script>

<template>
  <div style="width:1000px; margin:0 auto; padding-top:12px;">
    <h2 style="font-size:22px; color:#a61e4d; margin:4px 0 12px 4px;">ตะกร้าของคุณ</h2>

    <!-- สถานะว่าง: ข้อความเปล่า ๆ -->
    <div v-if="order.cart.length === 0" style="font-size:14px; color:#868e96; padding:16px 4px;">
      ยังไม่มีอาหารในตะกร้า เลือกจากหน้าเมนูก่อนนะ
    </div>

    <div v-else>
      <!-- รายการในตะกร้า: แต่ละแถวจัดเองด้วย inline-block ปุ่มบวกลบคนละสไตล์ -->
      <div
        v-for="item in order.cart"
        :key="item.lineId"
        style="width:960px; border-bottom:1px dashed #ced4da; padding:9px 4px 7px 4px; margin-bottom:3px;">

        <img :src="item.img" style="width:60px; height:44px; object-fit:fill; vertical-align:middle;" />

        <span style="font-size:15px; color:#212529; margin-left:10px;">{{ item.name }}</span>
        <span style="font-size:13px; color:#868e96; margin-left:8px;">({{ item.unitPrice }} บาท)</span>

        <!-- ปุ่มลด/เพิ่ม: สไตล์คนละแบบ ชิดกันไม่มีระยะ -->
        <span style="float:right; margin-top:3px;">
          <button @click="order.decrease(item.lineId)" style="background:#fa5252; color:#fff; border:none; width:26px; height:26px; font-size:16px; cursor:pointer;">-</button>
          <span style="font-size:15px; margin:0 9px;">{{ item.qty }}</span>
          <button @click="order.increase(item.lineId)" style="background:#40c057; color:#fff; border:none; width:30px; height:24px; font-size:15px; cursor:pointer;">+</button>

          <span style="display:inline-block; width:80px; text-align:right; font-size:15px; color:#e8590c; margin-left:14px;">
            {{ item.unitPrice * item.qty }} บาท
          </span>

          <button @click="order.removeLine(item.lineId)" style="background:none; border:none; color:#c92a2a; font-size:12px; margin-left:12px; cursor:pointer; text-decoration:underline;">ลบ</button>
        </span>
        <div style="clear:both;"></div>

        <!-- ตัวเลือก/หมายเหตุ: ตัวจิ๋วสีจาง วางใต้ชื่อ -->
        <div v-if="optionText(item)" style="font-size:12px; color:#868e96; margin:2px 0 0 70px;">{{ optionText(item) }}</div>
        <div v-if="item.note" style="font-size:12px; color:#5f3dc4; margin:1px 0 0 70px;">หมายเหตุ: {{ item.note }}</div>
      </div>

      <!-- สรุปยอด: ตัวเลขจัดชิดขวาเองแบบดิบ -->
      <div style="width:960px; text-align:right; margin-top:14px; font-size:15px; color:#343a40;">
        ราคารวม: <b>{{ order.subtotal }}</b> บาท &nbsp;&nbsp;
        VAT 7%: <b>{{ order.vat }}</b> บาท &nbsp;&nbsp;
        <span style="font-size:19px; color:#c2255c;">ยอดสุทธิ: <b>{{ order.grandTotal }}</b> บาท</span>
      </div>

      <!-- ปุ่มการกระทำ: คนละสไตล์ คนละขนาด คนละสี วางเรียงมั่ว -->
      <div style="margin-top:20px;">
        <button
          @click="staffOpen = true"
          style="background:#495057; color:#fff; border:none; font-size:14px; padding:10px 16px; margin-right:18px; cursor:pointer;">
          เรียกพนักงาน
        </button>

        <button
          @click="sendKitchen"
          style="background:#d6336c; color:#fff; border:none; font-size:18px; padding:13px 30px; cursor:pointer;">
          ส่งอาหารเข้าครัว
        </button>
      </div>
    </div>

    <!-- คำขอเรียกพนักงานที่ค้างอยู่ (แบบดิบ ๆ) -->
    <div v-if="order.staffRequests.length > 0" style="width:960px; margin-top:26px;">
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

    <!-- หน้าต่างเรียกพนักงาน -->
    <StaffDialog v-model="staffOpen" @call="onStaffCall" />

    <!-- แจ้งเตือนแบบ snackbar -->
    <v-snackbar v-model="snackbar" :timeout="2000">{{ snackText }}</v-snackbar>
  </div>
</template>
