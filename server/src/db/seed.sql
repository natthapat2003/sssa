-- Seed Initial Data into PostgreSQL

INSERT INTO packages (code, level_name, price, duration_days, revisions_count, short_description, features) VALUES
(
    'p1',
    'Branding Online',
    5500.00,
    7,
    2,
    'หน้าเดียวแนะนำแบรนด์ / สินค้า / บริการ พร้อมใช้งานทันที',
    '["Landing Page (Single Page)", "Vue 3 / HTML5 + Bootstrap / Tailwind", "รองรับมือถือ 100% (Responsive)", "ทำ SEO + AEO โครงสร้างพื้นฐาน", "ปุ่มติดต่อ LINE / ปุ่มโทรออก / ฟอร์มติดต่อ", "Setup โฮสติ้งพร้อมใช้งานทันที"]'::jsonb
),
(
    'p2',
    'Starter Web',
    9900.00,
    10,
    3,
    'เว็บไซต์ธุรกิจพร้อมใช้งาน 2-3 หน้า + ฟอร์มติดต่อส่งอีเมล',
    '["เว็บไซต์ 2-3 หน้า (หน้าแรก, เกี่ยวกับเรา, ติดต่อ)", "ฟอร์มติดต่อส่งข้อมูลเข้าอีเมลบริษัทอัตโนมัติ", "SEO & Meta Tags ความละเอียดสูง", "เชื่อมต่อ Google Analytics + Search Console", "รองรับ SSL HTTPS ความปลอดภัย", "ประกันและแก้ไขบั๊กฟรี 30 วัน"]'::jsonb
),
(
    'p3',
    'Business WebApp',
    25000.00,
    25,
    5,
    'หน้า Landing + ระบบหลังบ้าน Admin Dashboard จัดการข้อมูลเองได้',
    '["หน้า Landing Page + ระบบหลังบ้าน (Admin Dashboard)", "ระบบสมัครสมาชิก & ล็อกอิน (Login/Signup)", "ระบบจัดการข้อมูลแบบ CRUD (เพิ่ม/แก้ไข/ลบ/ดู)", "ฐานข้อมูล PostgreSQL / MySQL หรือ Firebase", "ระบบรายงานสรุปผล (Summary Report)", "สอนใช้งานระบบ 1 ชั่วโมง + คู่มือ"]'::jsonb
),
(
    'p4',
    'Enterprise & AI Chatbot',
    35900.00,
    40,
    7,
    'Full Stack Next.js + Node.js พร้อมระบบแยกสิทธิ์ & AI Chatbot',
    '["Frontend Next.js 14 + Backend Node.js / Python API", "ระบบแยกสิทธิ์ผู้ใช้งาน (Admin / พนักงาน / User)", "เชื่อมต่อ AI Chatbot (GPT API / LINE OA / Telegram)", "REST API พร้อมเอกสารประกอบระบบ (API Docs)", "ระบบค้นหา กรองข้อมูลขั้นสูง & อัปโหลดไฟล์", "สอนทีมงาน 2 ชั่วโมง + ดูแลระบบหลังจบงาน"]'::jsonb
);

INSERT INTO projects (title, category, description, image_url, features, tech_stack, live_url, github_url) VALUES
(
    'Smart AI Business Dashboard',
    'Web Application / AI',
    'แพลตฟอร์มวิเคราะห์ข้อมูลธุรกิจอัจฉริยะแบบเรียลไทม์ พร้อมระบบสรุปผลด้วย AI และแจ้งเตือนเข้า LINE Notify',
    'assets/images/project1.jpg',
    '["Real-time Data Streaming via WebSockets", "Automated AI Summary Reports & Insights", "Customizable Widget Drag-and-Drop Layout", "LINE Notify Automated Order Alerts"]'::jsonb,
    '["Vue 3", "Next.js", "Node.js", "Python FastAPI", "OpenAI API", "PostgreSQL"]'::jsonb,
    'https://example.com/demo1',
    'https://github.com/example/analytics-dashboard'
),
(
    'IoT Smart Home Mobile Controller',
    'Mobile Application & IoT',
    'แอปพลิเคชันควบคุมอุปกรณ์สมาร์ตโฮม แสดงสถิติกำลังไฟฟ้าแบบเรียลไทม์ และระบบสั่งการด้วยเสียง',
    'assets/images/project2.jpg',
    '["Biometric Authentication", "Real-time Device State Sync", "Voice Command Recognition", "Electricity Cost Estimation"]'::jsonb,
    '["React Native", "Expo", "MQTT", "Node.js", "Firebase", "PostgreSQL"]'::jsonb,
    'https://example.com/demo2',
    'https://github.com/example/smarthome-app'
),
(
    'Luxury Fashion E-Commerce Store',
    'E-Commerce & Admin Portal',
    'เว็บไซต์ซื้อขายสินค้าแบรนด์เนม พร้อมระบบชำระเงิน Stripe/PromptPay ระบบตัดสต็อก และ Admin หลังบ้าน',
    'assets/images/project3.jpg',
    '["Multi-Currency Checkout (Stripe & PromptPay)", "Full Server-Side Rendering (SSR)", "Wishlist & Real-time Stock Counter", "Admin Order Management Dashboard"]'::jsonb,
    '["Next.js 14", "Stripe API", "PostgreSQL", "Prisma ORM", "Tailwind CSS"]'::jsonb,
    'https://example.com/demo3',
    'https://github.com/example/luxury-ecommerce'
);
