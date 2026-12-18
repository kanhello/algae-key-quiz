====================================================
โครงสร้างโฟลเดอร์: แบบทดสอบ Dichotomous Key (Algae)
(เวอร์ชัน 1 ข้อต่อหน้า + ใช้รูปภาพเดียวทุกหน้า + ไม่ต้องกรอกข้อมูลผู้สอบ)
====================================================

algae-key-quiz/
├── README.txt                  (ไฟล์คู่มือนี้)
├── google-sheets-script/
│   └── Code.gs                 (นำไปวางใน Google Sheets -> Apps Script เท่านั้น ไม่ต้องอัปขึ้น GitHub)
└── github-upload/              (นำเฉพาะ "ไฟล์ข้างใน" โฟลเดอร์นี้ไปอัปขึ้น GitHub)
    ├── index.html              (หน้าเว็บข้อสอบแบบ 1 ข้อต่อหน้า กดถัดไป)
    └── images/                 (วางรูปเดียวที่แสดงคู่กับทุกหน้าข้อสอบ)
        └── PUT_IMAGES_HERE.txt

ขั้นตอนใช้งานย่อ:
1. สร้าง Google Sheet เปล่า 1 ไฟล์ (แนะนำ Gmail ส่วนตัว)
   ไปที่ ส่วนขยาย (Extensions) > Apps Script
   ก๊อปปี้โค้ดทั้งหมดจากไฟล์ google-sheets-script/Code.gs ไปวางแทนของเดิมแล้วกดบันทึก
   (หัวตารางจะบันทึกเป็น: เวลาที่ส่ง | คะแนนที่ได้ | คะแนนเต็ม | ข้อ 1 | ข้อ 2 ...)
2. กด Deploy > New deployment > เลือกประเภท Web app
   ตั้ง Execute as: Me และ Who has access: Anyone > กด Deploy (กด Advanced อนุญาตสิทธิ์ครั้งแรก)
   คัดลอก Web app URL ที่ลงท้ายด้วย /exec
3. เปิดไฟล์ github-upload/index.html ด้วย Notepad / VS Code แล้วแก้ 3 จุด:
   - จุดที่ 1: APPS_SCRIPT_URL -> วางลิงก์ Web app URL
   - จุดที่ 2: QUIZ_SETTINGS   -> ชื่อหัวข้อ และชื่อไฟล์รูปเดียว (sharedImage) ที่ใช้ทุกหน้า
   - จุดที่ 3: QUESTIONS       -> ใส่คำถามจริงและเฉลยครบทั้ง 5 ข้อแล้ว (แก้เพิ่ม/ลดได้ตลอด)
4. นำไฟล์รูปภาพเดียวไปวางในโฟลเดอร์ github-upload/images/ ชื่อ algae.jpg
   (หรือแก้ชื่อตรง sharedImage ใน index.html ให้ตรงกับไฟล์รูปจริง)
   ลบไฟล์ PUT_IMAGES_HERE.txt ออกก่อนอัปก็ได้ครับ
5. สร้าง Repository ใหม่ใน GitHub (ตั้งเป็น Public)
   ลากเฉพาะไฟล์ข้างในโฟลเดอร์ github-upload/ (คือ index.html กับโฟลเดอร์ images) ไปอัปโหลด
   -> อย่าอัปโฟลเดอร์ github-upload ทั้งก้อนไปซ้อนครับ ต้องให้ index.html อยู่นอกสุดของ repo
6. เข้า Settings > Pages > Branch เลือก main และ / (root) > กด Save
   รอ 1-3 นาที จะได้ลิงก์เว็บไซต์ https://ชื่อผู้ใช้.github.io/ชื่อ-repo/
7. นำลิงก์นั้นไปสร้าง QR Code และลองสแกนด้วยมือถือ (เน็ตมือถือ) เพื่อทดสอบส่งจริง 1 รอบครับ
