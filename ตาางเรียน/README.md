# 📚 Study Dashboard

ตารางเรียนส่วนตัว แบ่งตามวิชา หมวดหมู่ และคลิป พร้อมระบบ Login และติดตามความก้าวหน้า

## 🚀 Deploy

### GitHub Pages
1. สร้าง Repository ใหม่บน GitHub
2. Push ไฟล์ทั้งหมดขึ้นไป
3. ไปที่ **Settings → Pages → Source: main branch → / (root)**
4. รอสักครู่ แล้วเว็บจะขึ้นที่ `https://username.github.io/repo-name`

### Vercel (แนะนำ — เร็วที่สุด)
**วิธี 1 — Drag & Drop:**
1. เปิด [vercel.com](https://vercel.com) แล้ว Login
2. ลาก folder `ตาางเรียน` ทั้งโฟลเดอร์ไปวาง
3. Deploy เสร็จภายใน 30 วินาที ✅

**วิธี 2 — จาก GitHub:**
1. Push โค้ดลง GitHub repository
2. ที่ Vercel กด **"Import Project"** แล้วเลือก repo
3. Vercel จะ deploy อัตโนมัติทุกครั้งที่ push

## ⚠️ หมายเหตุ
- ข้อมูล Login และความก้าวหน้าเก็บใน **localStorage ของ browser**
- แต่ละอุปกรณ์/browser จะมีข้อมูลแยกกัน (ไม่มี cloud sync)
- หากต้องการ sync ข้ามอุปกรณ์ต้องเพิ่ม backend (เช่น Firebase)
