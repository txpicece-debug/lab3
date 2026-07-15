<script setup>
// การ์ดเมนู 1 ใบ — จงใจจัดหน้าตาไม่เป็นระบบ
// รูปสูงไม่เท่ากัน (สลับตาม id คู่/คี่), ชื่อกับราคาตัวเท่ากันจนไม่รู้อะไรสำคัญ
// กดการ์ด/ปุ่ม -> เปิดหน้าต่างเลือกตัวเลือก (emit 'open')
const props = defineProps({
  item: { type: Object, required: true }
})
const emit = defineEmits(['open'])
</script>

<template>
  <div
    @click="emit('open', item)"
    :style="{
      width: '210px',
      display: 'inline-block',
      verticalAlign: 'top',
      cursor: 'pointer',
      position: 'relative',
      margin: (item.id % 2 === 0 ? '6px 14px 20px 2px' : '13px 4px 9px 10px'),
      padding: '8px 6px 12px 6px',
      border: '1px solid #ced4da',
      background: (item.id % 3 === 0 ? '#f8f0fc' : '#ffffff')
    }">

    <!-- ป้าย "เมนูแนะนำ" — สีสด วางทับมุมแบบดิบ ๆ ไม่เข้าชุดกับอะไร -->
    <span
      v-if="item.rec"
      style="position:absolute; top:2px; left:2px; background:#f03e3e; color:#fff; font-size:11px; padding:2px 6px;">
      แนะนำ!
    </span>

    <!-- รูป placeholder ความสูงไม่เท่ากัน ยืดผิดสัดส่วนได้ -->
    <img
      :src="item.img"
      :style="{ width: '100%', height: (item.id % 2 === 0 ? '150px' : '110px'), objectFit: 'fill' }" />

    <!-- ชื่อจาน: ตัวขนาดพอ ๆ กับราคา ไม่มีลำดับความสำคัญ -->
    <div style="font-size:16px; color:#212529; margin:6px 2px 0 2px;">{{ item.name }}</div>
    <div style="font-size:16px; color:#e8590c; margin:1px 2px 0 2px;">{{ item.price }} บาท</div>

    <!-- ปุ่มเลือก: สไตล์สุ่มตามหมวด สีตัดกันเอง -->
    <button
      @click.stop="emit('open', item)"
      :style="{
        marginTop: '9px',
        border: 'none',
        cursor: 'pointer',
        color: '#fff',
        fontSize: '13px',
        padding: '7px 15px',
        background: (item.cat === 'เครื่องดื่ม' ? '#1098ad' : (item.cat === 'ของหวาน' ? '#e64980' : '#2f9e44'))
      }">
      + เลือกเมนูนี้
    </button>
  </div>
</template>
