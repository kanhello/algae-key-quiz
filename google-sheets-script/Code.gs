function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'ready',
      message: 'Apps Script Web App พร้อมรับคำตอบแล้ว'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function safeCell(value) {
  if (typeof value === 'string' && /^[=+\-@]/.test(value)) {
    return "'" + value;
  }
  return value;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    // รอคิวสูงสุด 10 วินาที ป้องกันแถวทับกันเวลากดส่งพร้อมกันหลายคน
    lock.waitLock(10000);

    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0]; // ใช้ชีตแท็บแรกเสมอ (รองรับทั้ง Sheet1 และ แผ่น1)

    const answers = Array.isArray(data.answers) ? data.answers : [];

    // สร้างหัวตารางให้อัตโนมัติถ้ายังเป็นชีตว่าง
    if (sheet.getLastRow() === 0) {
      const headers = [
        'เวลาที่ส่ง',
        'คะแนนที่ได้',
        'คะแนนเต็ม'
      ];
      answers.forEach(function (_, idx) {
        headers.push('ข้อ ' + (idx + 1));
      });
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    }

    const timestamp = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss');

    const row = [
      timestamp,
      (data.score !== undefined && data.score !== null) ? data.score : '',
      (data.total !== undefined && data.total !== null) ? data.total : ''
    ];

    answers.forEach(function (ans) {
      row.push(safeCell(ans));
    });

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'ok',
        message: 'บันทึกคำตอบเรียบร้อย'
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: err.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}
