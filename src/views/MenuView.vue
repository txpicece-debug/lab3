<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { fetchMenu, CATEGORIES } from '../data/menu'
import { useOrderStore } from '../stores/order'
import MenuCard from '../components/MenuCard.vue'
import MenuDetailDialog from '../components/MenuDetailDialog.vue'

const order = useOrderStore()
const route = useRoute()

const menu = ref([])
const loading = ref(true)          // สถานะกำลังโหลด (ทำหยาบ ๆ)
const error = ref(false)           // สถานะผิดพลาด
const justAdded = ref('')          // ข้อความแจ้งว่าเพิ่งใส่ตะกร้าอะไร

const detailOpen = ref(false)
const selected = ref(null)

// โหลดเมนู (จำลอง fetch) — เปิด /menu?fail=1 เพื่อจำลองสถานะผิดพลาด
async function load() {
  loading.value = true
  error.value = false
  try {
    menu.value = await fetchMenu(route.query.fail === '1')
  } catch (e) {
    error.value = true
  } finally {
    loading.value = false
  }
}
onMounted(load)

// กรองตามหมวดที่เลือก (หมวดเก็บที่ store)
const filtered = computed(() => {
  if (order.activeCat === 'ทั้งหมด') return menu.value
  return menu.value.filter((m) => m.cat === order.activeCat)
})

function openDetail(item) {
  selected.value = item
  detailOpen.value = true
}

function addConfigured(payload) {
  order.addConfigured(payload)
  justAdded.value = 'ใส่ "' + payload.item.name + '" x' + payload.qty + ' ลงตะกร้าแล้ว'
}
</script>

<template>
  <div style="width:1000px; margin:0 auto; padding-top:12px;">
    <h2 style="font-size:23px; color:#364fc7; margin:4px 0 10px 4px;">เมนูอาหาร</h2>

    <!-- แถบหมวด: ปุ่มเรียงชิดกัน สไตล์เหมือน ๆ กันจนแยกไม่ออกว่าอันไหนถูกเลือก -->
    <div style="margin:0 0 14px 2px;">
      <button
        v-for="c in CATEGORIES"
        :key="c"
        @click="order.setCategory(c)"
        :style="{
          border: '1px solid #adb5bd',
          background: (order.activeCat === c ? '#4263eb' : '#e9ecef'),
          color: (order.activeCat === c ? '#fff' : '#495057'),
          padding: '5px 10px',
          marginRight: '4px',
          fontSize: '13px',
          cursor: 'pointer'
        }">
        {{ c }}
      </button>
    </div>

    <!-- แจ้งเตือนหลังกดเพิ่ม (แบบดิบ ๆ) -->
    <div v-if="justAdded" style="background:#d3f9d8; color:#2b8a3e; padding:6px 10px; font-size:13px; margin-bottom:10px;">
      {{ justAdded }}
    </div>

    <!-- สถานะกำลังโหลด: แค่ข้อความเปล่า ๆ ไม่มี spinner/skeleton -->
    <div v-if="loading" style="font-size:15px; color:#868e96; padding:30px 4px;">
      กำลังโหลดเมนู...
    </div>

    <!-- สถานะผิดพลาด: ข้อความแดง ๆ + ปุ่มลองใหม่ดิบ ๆ -->
    <div v-else-if="error" style="padding:20px 4px;">
      <div style="color:#c92a2a; font-size:15px; margin-bottom:8px;">โหลดเมนูไม่สำเร็จ ลองใหม่อีกครั้ง</div>
      <button @click="load" style="background:#c92a2a; color:#fff; border:none; padding:7px 14px; cursor:pointer;">ลองใหม่</button>
    </div>

    <!-- สถานะว่าง: หมวดนี้ไม่มีของ (แบบหยาบ ๆ) -->
    <div v-else-if="filtered.length === 0" style="font-size:14px; color:#868e96; padding:20px 4px;">
      ไม่มีรายการในหมวดนี้
    </div>

    <!-- ตารางเมนู: ใช้ inline-block เรียงเอง ไม่ใช้ grid system กว้างคงที่ -->
    <div v-else>
      <MenuCard v-for="m in filtered" :key="m.id" :item="m" @open="openDetail" />
    </div>

    <!-- หน้าต่างเลือกตัวเลือกของเมนู -->
    <MenuDetailDialog v-model="detailOpen" :item="selected" @add="addConfigured" />
  </div>
</template>
