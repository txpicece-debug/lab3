<script setup>
// หน้าต่างเลือกตัวเลือกของเมนู 1 จาน — จงใจจัดหน้าตาไม่เป็นระบบ
// ใช้ input พื้นฐาน (radio/checkbox/textarea) จัดวางมั่ว ๆ สีตัดกันเอง ระยะห่างสุ่ม
import { ref, computed, watch } from 'vue'
import { SPICE_LEVELS, SWEET_LEVELS } from '../data/menu'

const props = defineProps({
  item: { type: Object, default: null },
  modelValue: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue', 'add'])

const spice = ref('เผ็ดน้อย')
const sweet = ref('หวานปกติ')
const picked = ref([])   // ท็อปปิ้งที่เลือก (เก็บเป็น name)
const note = ref('')
const qty = ref(1)

// เปิดหน้าต่างใหม่ทีไร รีเซ็ตตัวเลือกให้ค่าเริ่มต้น
watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      spice.value = 'เผ็ดน้อย'
      sweet.value = 'หวานปกติ'
      picked.value = []
      note.value = ''
      qty.value = 1
    }
  }
)

// รวมราคาต่อจาน = ราคาเมนู + ท็อปปิ้งที่เลือก
const selectedToppings = computed(() => {
  if (!props.item) return []
  return props.item.toppings.filter((t) => picked.value.includes(t.name))
})
const unitPrice = computed(() => {
  if (!props.item) return 0
  return props.item.price + selectedToppings.value.reduce((s, t) => s + t.price, 0)
})
const total = computed(() => unitPrice.value * qty.value)

function close() {
  emit('update:modelValue', false)
}

function confirm() {
  emit('add', {
    item: props.item,
    spice: props.item.spice ? spice.value : null,
    sweet: props.item.sweet ? sweet.value : null,
    toppings: selectedToppings.value,
    note: note.value,
    qty: qty.value
  })
  close()
}
</script>

<template>
  <v-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" width="480">
    <v-card v-if="item">
      <div style="padding:14px 16px 18px 16px;">
        <!-- หัว: ชื่อ + ราคา ตัวเท่ากัน + รูปยืดผิดสัดส่วน -->
        <img :src="item.img" style="width:100%; height:120px; object-fit:fill;" />
        <div style="font-size:19px; color:#212529; margin-top:8px;">{{ item.name }}</div>
        <div style="font-size:19px; color:#e8590c;">{{ item.price }} บาท</div>

        <!-- ระดับความเผ็ด -->
        <div v-if="item.spice" style="margin-top:12px;">
          <div style="font-size:14px; color:#495057;">ระดับความเผ็ด</div>
          <label v-for="s in SPICE_LEVELS" :key="s" style="font-size:13px; margin-right:10px;">
            <input type="radio" name="spice" :value="s" v-model="spice" /> {{ s }}
          </label>
        </div>

        <!-- ระดับความหวาน -->
        <div v-if="item.sweet" style="margin-top:12px;">
          <div style="font-size:14px; color:#495057;">ระดับความหวาน</div>
          <label v-for="s in SWEET_LEVELS" :key="s" style="font-size:13px; margin-right:10px;">
            <input type="radio" name="sweet" :value="s" v-model="sweet" /> {{ s }}
          </label>
        </div>

        <!-- ท็อปปิ้งเพิ่ม (มีราคา) -->
        <div v-if="item.toppings.length" style="margin-top:12px;">
          <div style="font-size:14px; color:#495057;">ท็อปปิ้งเพิ่ม</div>
          <label v-for="t in item.toppings" :key="t.name" style="display:block; font-size:13px; margin:3px 0;">
            <input type="checkbox" :value="t.name" v-model="picked" /> {{ t.name }}
            <span style="color:#e8590c;">(+{{ t.price }})</span>
          </label>
        </div>

        <!-- หมายเหตุถึงครัว (ยังไม่ตรวจอะไร) -->
        <div style="margin-top:12px;">
          <div style="font-size:14px; color:#495057;">หมายเหตุถึงครัว</div>
          <textarea v-model="note" rows="2" placeholder="เช่น ไม่ใส่ผักชี"
            style="width:100%; font-size:13px; padding:4px;"></textarea>
        </div>

        <!-- จำนวน: ปุ่มบวกลบดิบ ๆ -->
        <div style="margin-top:12px;">
          <span style="font-size:14px; color:#495057;">จำนวน :</span>
          <button @click="qty > 1 && qty--" style="background:#fa5252; color:#fff; border:none; width:26px; height:26px; margin-left:8px; cursor:pointer;">-</button>
          <span style="font-size:15px; margin:0 8px;">{{ qty }}</span>
          <button @click="qty++" style="background:#40c057; color:#fff; border:none; width:26px; height:26px; cursor:pointer;">+</button>
        </div>

        <!-- ปุ่มยืนยัน -->
        <div style="margin-top:16px;">
          <span style="font-size:17px; color:#c2255c;">รวม {{ total }} บาท</span>
          <span style="float:right;">
            <button @click="close" style="background:#ced4da; border:none; padding:8px 14px; margin-right:6px; cursor:pointer;">ยกเลิก</button>
            <button @click="confirm" style="background:#2f9e44; color:#fff; border:none; padding:8px 16px; cursor:pointer;">ใส่ตะกร้า</button>
          </span>
          <div style="clear:both;"></div>
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>
