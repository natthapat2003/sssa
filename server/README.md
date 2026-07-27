# 🐘 SSSA Web Application Backend (Express.js & PostgreSQL)

ระบบหลังบ้าน (Backend Server) พัฒนาด้วย **Node.js, Express.js** และเชื่อมต่อฐานข้อมูล **PostgreSQL** สำหรับจัดการข้อมูลแพ็กเกจราคา (Packages), ผลงานเด่น (Portfolio Projects), ข้อความติดต่อ (Inquiries) และการประเมินราคา (Custom Quotes)

---

## 🛠️ โครงสร้างโปรเจกต์ Backend

```
server/
├── .env.example            # ตัวอย่างการตั้งค่า Environment Variables
├── package.json            # ไฟล์จัดการ Dependencies & Scripts
├── README.md               # คู่มือการใช้งาน Backend & PostgreSQL
└── src/
    ├── config/
    │   └── db.js           # PostgreSQL Pool Connection (pg)
    ├── db/
    │   ├── schema.sql      # โครงสร้างตาราง PostgreSQL (DDL)
    │   ├── seed.sql        # ข้อมูลเริ่มต้นสำหรับฐานข้อมูล
    │   └── initDb.js       # สคริปต์สั่งรัน Schema & Seed
    ├── controllers/        # ตัวจัดการตรรกะข้อมูล (Packages, Projects, Inquiries, Quotes)
    ├── routes/             # เส้นทาง REST API Endpoints
    └── server.js           # ไฟล์หลักเริ่มรัน Express Server
```

---

## ⚙️ ขั้นตอนการติดตั้งและใช้งาน

### 1. ติดตั้ง Dependencies
```bash
cd server
npm install
```

### 2. ตั้งค่าไฟล์ `.env`
คัดลอกไฟล์ `.env.example` เป็น `.env` แล้วระบุข้อมูลการเชื่อมต่อ PostgreSQL ของคุณ:
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sssa_db
DB_USER=postgres
DB_PASSWORD=postgres
DATABASE_URL=postgres://postgres:postgres@localhost:5432/sssa_db
```

### 3. สร้างและสร้างข้อมูลเริ่มต้นใน PostgreSQL
ก่อนรัน ให้สร้างฐานข้อมูลใน PostgreSQL ชื่อ `sssa_db` (หรือตามที่ระบุใน `.env`):
```sql
CREATE DATABASE sssa_db;
```
จากนั้นรันสคริปต์สร้างตารางและ Seed ข้อมูล:
```bash
npm run db:init
```

### 4. รัน Backend Server
```bash
# รันโหมดปกติ
npm start

# รันโหมดพัฒนา (Auto-reload)
npm run dev
```

---

## 📡 REST API Endpoints List

| HTTP Method | API Endpoint | รายละเอียด |
| :--- | :--- | :--- |
| **GET** | `/api/health` | ตรวจสอบสถานะการทำงานของ Server |
| **GET** | `/api/packages` | ดึงข้อมูลแพ็กเกจราคาทั้งหมดจาก PostgreSQL |
| **GET** | `/api/packages/:code` | ดึงข้อมูลแพ็กเกจตามรหัส (e.g. `p1`, `p2`) |
| **GET** | `/api/projects` | ดึงรายการผลงานเด่นทั้งหมด |
| **POST** | `/api/projects` | เพิ่มรายการผลงานใหม่ลง PostgreSQL |
| **GET** | `/api/inquiries` | ดึงรายการข้อความติดต่อจากลูกค้าทั้งหมด |
| **POST** | `/api/inquiries` | บันทึกข้อความติดต่อจากฟอร์มลง PostgreSQL |
| **GET** | `/api/quotes` | ดึงรายการใบเสนอราคาคำนวณทั้งหมด |
| **POST** | `/api/quotes` | บันทึกการคำนวณราคาประเมินลง PostgreSQL |
