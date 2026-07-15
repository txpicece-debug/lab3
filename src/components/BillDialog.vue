<script setup>
// หน้าต่างเช็คบิล + แยกบิล — คิดจากทุกออเดอร์ที่สั่งทั้งมื้อ (billLines ใน store)
// จงใจจัดหน้าตาไม่เป็นระบบ: ตัวเลขจัดชิดเอง input ดิบ ๆ สีตัดกันเอง
import { ref, computed, watch } from 'vue'
import { useOrderStore } from '../stores/order'

const props = defineProps({
  modelValue: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue'])

const order = useOrderStore()

const mode = ref('equal')     // 'equal' = หารเท่ากัน · 'byitem' = แยกตามรายการ
const people = ref(2)
const assign = ref({})        // lineKey -> เลขคน (1..people)

function lineKey(l) {
  return l.orderNo + '-' + l.lineId
}

// ตั้งค่าเริ่มต้นให้ทุกรายการเป็นของคนที่ 1 เมื่อเปิดหน้าต่าง
watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      mode.value = 'equal'
      people.value = 2
      const a = {}
      order.billLines.forEach((l) => { a[lineKey(l)] = 1 })
      assign.value = a
    }
  }
)

// แบ่งยอดรวมให้ N คนแบบจำนวนเต็ม (เศษบาทกระจายให้คนแรก ๆ)
function equalShares(total, n) {
  if (n < 1) return []
  const base = Math.floor(total / n)
  const rem = total - base * n
  return Array.from({ length: n }, (_, i) => base + (i < rem ? 1 : 0))
}

const shares = computed(() => equalShares(order.billTotal, Math.max(1, people.value)))

// แยกตามรายการ: รวมยอดของแต่ละคนตามที่ระบุ + VAT ต่อคน
const byItemTotals = computed(() => {
  const n = Math.max(1, people.value)
  const subtotals = Array.from({ length: n }, () => 0)
  order.billLines.forEach((l) => {
    const p = (assign.value[lineKey(l)] || 1) - 1
    if (p >= 0 && p < n) subtotals[p] += l.unitPrice * l.qty
  })
  return subtotals.map((sub) => {
    const vat = Math.round(sub * 0.07)
    return { sub, vat, total: sub + vat }
  })
})

function close() {
  emit('update:modelValue', false)
}
</script>

<template>
  <v-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" width="520">
    <v-card>
      <div style="padding:14px 16px 18px 16px;">
        <div style="font-size:19px; color:#212529; margin-bottom:8px;">บิล - โต๊ะ {{ order.table || '-' }}</div>

        <!-- ยังไม่มีออเดอร์ -->
        <div v-if="!order.hasOrders" style="font-size:14px; color:#868e96; padding:10px 0;">
          ยังไม่มีออเดอร์ที่สั่ง เลือกเมนูและส่งเข้าครัวก่อน
        </div>

        <template v-else>
          <!-- รายการทั้งหมดในบิล -->
          <div v-for="l in order.billLines" :key="l.orderNo + '-' + l.lineId" style="font-size:13px; margin-bottom:3px;">
            {{ l.name }} x{{ l.qty }}
            <span v-if="l.toppings && l.toppings.length" style="color:#868e96;">(+{{ l.toppings.map(t => t.name).join(', ') }})</span>
            <span style="float:right;">{{ l.unitPrice * l.qty }} บาท</span>
          </div>

          <hr style="margin:10px 0;" />
          <div style="font-size:14px;">ราคารวม <span style="float:right;">{{ order.billSubtotal }} บาท</span></div>
          <div style="font-size:14px;">VAT 7% <span style="float:right;">{{ order.billVat }} บาท</span></div>
          <div style="font-size:18px; color:#c2255c; margin-top:4px;">ยอดสุทธิ <span style="float:right;">{{ order.billTotal }} บาท</span></div>

          <!-- เลือกวิธีแยกบิล -->
          <div style="margin-top:16px;">
            <label style="font-size:13px; margin-right:14px;">
              <input type="radio" value="equal" v-model="mode" /> หารเท่ากัน
            </label>
            <label style="font-size:13px;">
              <input type="radio" value="byitem" v-model="mode" /> แยกตามรายการ
            </label>
          </div>

          <div style="margin-top:10px;">
            <span style="font-size:13px;">จำนวนคน :</span>
            <input type="number" v-model.number="people" min="1" max="20"
              style="width:60px; font-size:13px; padding:3px; margin-left:8px;" />
          </div>

          <!-- หารเท่ากัน: แสดงยอดต่อคน -->
          <div v-if="mode === 'equal'" style="margin-top:10px; background:#fff3bf; padding:8px 10px;">
            <div v-for="(s, i) in shares" :key="i" style="font-size:13px;">
              คนที่ {{ i + 1 }} <span style="float:right; color:#c2255c;">{{ s }} บาท</span>
            </div>
          </div>

          <!-- แยกตามรายการ: เลือกว่ารายการไหนเป็นของใคร -->
          <div v-else style="margin-top:10px;">
            <div v-for="l in order.billLines" :key="'a-' + l.orderNo + '-' + l.lineId" style="font-size:13px; margin-bottom:4px;">
              {{ l.name }} x{{ l.qty }} ({{ l.unitPrice * l.qty }} บาท)
              <select v-model.number="assign[l.orderNo + '-' + l.lineId]" style="font-size:12px; margin-left:6px;">
                <option v-for="p in Math.max(1, people)" :key="p" :value="p">คนที่ {{ p }}</option>
              </select>
            </div>
            <div style="margin-top:8px; background:#e7f5ff; padding:8px 10px;">
              <div v-for="(t, i) in byItemTotals" :key="'t-' + i" style="font-size:13px;">
                คนที่ {{ i + 1 }} (รวม VAT) <span style="float:right; color:#c2255c;">{{ t.total }} บาท</span>
              </div>
            </div>
          </div>
        </template>

        <div style="text-align:right; margin-top:16px;">
          <button @click="close" style="background:#ced4da; border:none; padding:8px 16px; cursor:pointer;">ปิด</button>
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>
