<script setup>
// หน้าต่างเรียกพนักงาน — เลือก "เหตุผล" ก่อน (ไม่ใช่ปุ่มเดียวรวม ๆ)
// จงใจจัดหน้าตาไม่เป็นระบบ: ปุ่มเหตุผลคนละสี เรียงชิดกัน
import { STAFF_REASONS } from '../stores/order'

defineProps({
  modelValue: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue', 'call'])

const colors = ['#1c7ed6', '#e8590c', '#d6336c', '#5f3dc4']

function pick(reason) {
  emit('call', reason)
  emit('update:modelValue', false)
}
</script>

<template>
  <v-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" width="360">
    <v-card>
      <div style="padding:14px 16px 18px 16px;">
        <div style="font-size:18px; color:#212529; margin-bottom:12px;">เรียกพนักงาน — ต้องการอะไร?</div>

        <button
          v-for="(r, i) in STAFF_REASONS"
          :key="r"
          @click="pick(r)"
          :style="{
            display:'block', width:'100%', textAlign:'left', color:'#fff', border:'none',
            fontSize:'14px', padding:'9px 12px', marginBottom:'7px', cursor:'pointer',
            background: colors[i % colors.length]
          }">
          {{ r }}
        </button>

        <div style="text-align:right; margin-top:6px;">
          <button @click="emit('update:modelValue', false)" style="background:#ced4da; border:none; padding:7px 14px; cursor:pointer;">ปิด</button>
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>
