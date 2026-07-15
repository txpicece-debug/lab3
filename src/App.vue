<script setup>
import { useOrderStore } from './stores/order'
const order = useOrderStore()
</script>

<template>
  <v-app>
    <!-- แถบหัว: จงใจทำสไตล์ปนกันมั่ว ๆ สีตัดกันเอง ไม่มีลำดับชั้น ระยะห่างสุ่ม -->
    <div style="background:#37b24d; padding:14px 8px 9px 22px; border-bottom:5px solid #f03e3e;">
      <span style="font-size:27px; color:#fff; font-weight:bold;">ครัวคุณสมชาย</span>
      <span style="font-size:12px; color:#ffe066; margin-left:6px;">สั่งอาหารที่โต๊ะ</span>

      <span style="float:right; margin-top:4px;">
        <!-- ลิงก์นำทาง: ปุ่มคนละสไตล์ คนละสี คนละขนาด -->
        <router-link to="/" style="background:#1c7ed6; color:white; padding:9px 12px; margin-right:3px; text-decoration:none; font-size:15px;">โต๊ะ</router-link>
        <router-link to="/menu" style="background:#e8590c; color:#fff; padding:5px 18px; margin-right:11px; text-decoration:none; border-radius:14px; font-size:13px;">เมนูอาหาร</router-link>
        <router-link to="/orders" style="background:#1864ab; color:#fff; padding:7px 9px; margin-right:8px; text-decoration:none; font-size:12px;">ออเดอร์</router-link>
        <router-link to="/cart" style="background:#d6336c; color:#fff; padding:11px 10px; text-decoration:none; font-size:17px;">
          ตะกร้า ({{ order.cartCount }})
        </router-link>
      </span>
      <div style="clear:both;"></div>
    </div>

    <!-- แถบบอกโต๊ะปัจจุบัน: อีกสไตล์ ไม่เข้ากับหัวเลย -->
    <div style="background:#fff3bf; padding:3px 22px; font-size:13px; color:#5f3dc4;">
      โต๊ะปัจจุบัน:
      <b v-if="order.table" style="color:#c92a2a;">{{ order.table }}</b>
      <span v-else style="color:#868e96;">ยังไม่ได้เลือกโต๊ะ</span>
    </div>

    <v-main>
      <router-view />
    </v-main>

    <!-- ท้ายหน้า: ตัวหนังสือเล็กจิ๋ว สีจาง กว้างคงที่ -->
    <div style="width:1000px; margin:30px auto 10px auto; font-size:10px; color:#adb5bd; text-align:center;">
      ครัวคุณสมชาย - ระบบสั่งอาหารที่โต๊ะ (starter สำหรับ Lab คาบ 4)
    </div>
  </v-app>
</template>
