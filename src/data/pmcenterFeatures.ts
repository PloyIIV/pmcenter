export const pmcenterFeatures = [
  {
    "id": "units",
    "icon": "Building2",
    "th": {
      "title": "ลงทะเบียนยูนิตและผู้อาศัย",
      "description": "จัดเก็บข้อมูลห้องและรายชื่อผู้อาศัยให้ตรงกัน",
      "steps": [
        "ระบุยูนิต",
        "เพิ่มข้อมูลผู้อาศัย",
        "ตรวจสอบทะเบียน"
      ]
    },
    "en": {
      "title": "Units and residents",
      "description": "Keep each unit linked to its residents.",
      "steps": [
        "Select a unit",
        "Add resident details",
        "Review the register"
      ]
    }
  },
  {
    "id": "news",
    "icon": "Megaphone",
    "th": {
      "title": "ประกาศข่าวสาร",
      "description": "จัดทำและเผยแพร่ข่าวสารของโครงการ",
      "steps": [
        "เขียนประกาศ",
        "ตรวจสอบเนื้อหา",
        "เผยแพร่"
      ]
    },
    "en": {
      "title": "Announcements",
      "description": "Prepare and publish community updates.",
      "steps": [
        "Write a notice",
        "Review the content",
        "Publish"
      ]
    }
  },
  {
    "id": "billing",
    "icon": "Receipt",
    "th": {
      "title": "จัดการบิล",
      "description": "จัดเตรียมค่าใช้จ่ายและตรวจสอบยอดของแต่ละยูนิต",
      "steps": [
        "เลือกยูนิต",
        "ระบุค่าใช้จ่าย",
        "ออกบิล"
      ]
    },
    "en": {
      "title": "Billing",
      "description": "Prepare charges and check balances by unit.",
      "steps": [
        "Select a unit",
        "Enter charges",
        "Issue the bill"
      ]
    }
  },
  {
    "id": "issues",
    "icon": "Wrench",
    "th": {
      "title": "จัดการการแจ้งปัญหา",
      "description": "ดูรายการปัญหาและติดตามความคืบหน้าจนปิดงาน",
      "steps": [
        "ตรวจสอบเรื่อง",
        "ติดตามสถานะ",
        "ดูผลการแก้ไข"
      ]
    },
    "en": {
      "title": "Issue management",
      "description": "Track reported issues through resolution.",
      "steps": [
        "Review the report",
        "Track progress",
        "Check the resolution"
      ]
    }
  },
  {
    "id": "visitors",
    "icon": "ShieldCheck",
    "th": {
      "title": "ตรวจสอบผู้มาติดต่อ",
      "description": "ตรวจสอบประวัติการเข้าออกและการประทับตรา",
      "steps": [
        "ค้นหารายการ",
        "ตรวจสอบเวลาเข้าออก",
        "ดูสถานะ e-Stamp"
      ]
    },
    "en": {
      "title": "Visitor records",
      "description": "Review entry and exit times and e-Stamp history.",
      "steps": [
        "Find a visit",
        "Check entry and exit",
        "Review e-Stamp status"
      ]
    }
  },
  {
    "id": "attendance",
    "icon": "Clock",
    "th": {
      "title": "การลงเวลา",
      "description": "ตรวจสอบเวลาเข้าออกงานและประวัติการลงเวลาของเจ้าหน้าที่ในโครงการ",
      "steps": [
        "เลือกวันที่",
        "ตรวจสอบเวลาเข้าออก",
        "ดูประวัติรายบุคคล"
      ]
    },
    "en": {
      "title": "Attendance",
      "description": "Review staff clock-in times and attendance history.",
      "steps": [
        "Choose a date",
        "Check working hours",
        "View staff history"
      ]
    }
  },
  {
    "id": "parcels",
    "icon": "Package",
    "th": {
      "title": "จัดการพัสดุ",
      "description": "ติดตามพัสดุรายยูนิตและตรวจสอบรายการที่ยังไม่มีผู้มารับ",
      "steps": [
        "ค้นหายูนิต",
        "ตรวจสอบสถานะพัสดุ",
        "ดูประวัติการรับ"
      ]
    },
    "en": {
      "title": "Parcels",
      "description": "Track parcels by unit and check outstanding pickups.",
      "steps": [
        "Find a unit",
        "Check parcel status",
        "Review pickup history"
      ]
    }
  }
] as const;
