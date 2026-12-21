import type { Locale } from '../i18n/locale';
import {
  Bell,
  Building,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FileText,
  Package,
  QrCode,
  Shield,
  Users,
  Wrench,
} from 'lucide-react';
import type { PlatformFeatureCard } from '../data/ecosystemData';

export function CardVisualMockup({ type, locale }: { type: PlatformFeatureCard['mockupType']; locale: Locale }) {
  const english = locale === 'en';
  const units = english
    ? ['Unit A-1201 • Kanok (Co-owner)', 'Unit A-1202 • Siri (Tenant)', 'Unit B-0805 • Thana (Co-owner)']
    : ['ยูนิต A-1201 • คุณกนก (เจ้าของร่วม)', 'ยูนิต A-1202 • คุณสิริ (ผู้เช่า)', 'ยูนิต B-0805 • คุณธนา (เจ้าของร่วม)'];
  switch (type) {
    case 'pm-registry':
      return (
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/90 to-white p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <Building className="h-4 w-4 text-blue-600" /> {english ? "Unit and co-owner records" : "ทะเบียนยูนิต & เจ้าของร่วม"}
            </span>
            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] text-blue-700">
              WebApp
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {units.map(
              (row) => (
                <div
                  key={row}
                  className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-[11px] text-slate-700 shadow-2xs ring-1 ring-slate-200/70"
                >
                  <span className="truncate font-medium">{row}</span>
                  <span className="ml-2 shrink-0 text-emerald-600">{english ? "Active" : "ใช้งานอยู่"}</span>
                </div>
              )
            )}
          </div>
        </div>
      );

    case 'pm-billing':
      return (
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/90 to-white p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <FileText className="h-4 w-4 text-blue-600" /> {english ? "Notices & common area bills" : "ออกประกาศ & บิลส่วนกลาง"}
            </span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] text-emerald-700">
              {english ? "Sent to phones" : "ส่งตรงมือถือ"}
            </span>
          </div>
          <div className="mt-3 rounded-xl bg-white p-3 shadow-2xs ring-1 ring-slate-200/70">
            <div className="text-[11px] font-semibold text-slate-800">{english ? "Monthly common area fees" : "รอบบิลค่าส่วนกลางรายเดือน"}</div>
            <div className="mt-1 text-[11px] text-slate-500">{english ? "Sync bills to every unit in JEAB" : "ซิงก์รายการบิลไปยังแอป JEAB ทุกยูนิต"}</div>
            <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px]">
              <span className="text-slate-500">{english ? "Property announcement" : "ประกาศประชาสัมพันธ์"}</span>
              <span className="font-semibold text-blue-700">{english ? "Published" : "เผยแพร่แล้ว"}</span>
            </div>
          </div>
        </div>
      );

    case 'pm-ticket':
      return (
        <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/80 to-white p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <ClipboardCheck className="h-4 w-4 text-emerald-600" /> {english ? "Service ticket overview" : "ติดตาม Ticket ภาพรวม"}
            </span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] text-emerald-700">
              {english ? "Live status" : "โปร่งใส"}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
              <div className="text-[10px] text-slate-500">{english ? "Pending" : "รอรับเรื่อง"}</div>
              <div className="mt-0.5 text-sm font-bold text-amber-600">{english ? "New" : "เปิดใหม่"}</div>
            </div>
            <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
              <div className="text-[10px] text-slate-500">{english ? "In progress" : "กำลังแก้ไข"}</div>
              <div className="mt-0.5 text-sm font-bold text-blue-700">{english ? "On site" : "หน้างาน"}</div>
            </div>
            <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
              <div className="text-[10px] text-slate-500">{english ? "Resolved" : "เสร็จสิ้น"}</div>
              <div className="mt-0.5 text-sm font-bold text-emerald-700">{english ? "Closed" : "ปิดงาน"}</div>
            </div>
          </div>
        </div>
      );

    case 'pm-security':
      return (
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-slate-50 to-white p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-blue-600" /> {english ? "Visitor history & e-Stamp" : "ประวัติผู้มาติดต่อ & e-Stamp"}
            </span>
          </div>
          <div className="mt-3 rounded-xl bg-white p-3 text-[11px] ring-1 ring-slate-200/70">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-800">{english ? "Visitor for Unit A-1201" : "ผู้มาติดต่อยูนิต A-1201"}</span>
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                {english ? "e-Stamp approved" : "ยืนยัน e-Stamp แล้ว"}
              </span>
            </div>
            <p className="mt-1.5 text-slate-500">{english ? "Entry and exit times are logged for review" : "บันทึกเวลาเข้า-ออกอัตโนมัติ ตรวจสอบย้อนหลังได้"}</p>
          </div>
        </div>
      );

    case 'jn-announce':
      return (
        <div className="rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50/90 to-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
            <Bell className="h-4 w-4 text-sky-600" /> {english ? "Send urgent notices by phone" : "ส่งประกาศเร่งด่วนจากมือถือ"}
          </div>
          <div className="mt-3 rounded-xl bg-white p-3 ring-1 ring-sky-100">
            <div className="text-[11px] font-semibold text-slate-800">{english ? "Temporary water shutdown" : "แจ้งปิดปรับปรุงระบบน้ำชั่วคราว"}</div>
            <div className="mt-1 text-[11px] text-slate-500">{english ? "Notify every unit in JEAB" : "ส่งตรงถึงลูกบ้าน JEAB ทุกยูนิตทันที"}</div>
          </div>
        </div>
      );

    case 'jn-parcel':
      return (
        <div className="rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50/90 to-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
            <Package className="h-4 w-4 text-sky-600" /> {english ? "Log incoming parcels" : "บันทึกรับพัสดุหน้างาน"}
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-white px-3 py-2.5 text-[11px] ring-1 ring-sky-100">
            <div>
              <div className="font-semibold text-slate-800">{english ? "Unit B-0402 \u2022 New parcel" : "ห้อง B-0402 • พัสดุเข้าใหม่"}</div>
              <div className="text-slate-500">{english ? "Resident notified automatically" : "แจ้งเตือนลูกบ้านอัตโนมัติ"}</div>
            </div>
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          </div>
        </div>
      );

    case 'jn-ticket':
      return (
        <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/80 to-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
            <Wrench className="h-4 w-4 text-emerald-600" /> {english ? "Accept on-site tickets" : "รับเรื่อง Ticket หน้างาน"}
          </div>
          <div className="mt-3 rounded-xl bg-white p-3 text-[11px] ring-1 ring-emerald-100">
            <div className="font-semibold text-slate-800">{english ? "Repair request: fifth-floor hallway light" : "แจ้งซ่อมไฟทางเดินชั้น 5"}</div>
            <div className="mt-1 text-slate-500">{english ? "Staff are inspecting the area" : "เจ้าหน้าที่กำลังเข้าตรวจสอบพื้นที่"}</div>
          </div>
        </div>
      );

    case 'jn-visitor':
      return (
        <div className="rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50/90 to-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
            <Users className="h-4 w-4 text-sky-600" /> {english ? "Security checkpoint (JGUARD)" : "เชื่อมต่อจุด รปภ. (JGUARD)"}
          </div>
          <div className="mt-3 rounded-xl bg-white p-3 text-[11px] ring-1 ring-sky-100">
            <div className="font-semibold text-slate-800">{english ? "Send a visit request to the unit" : "ส่งคำขอเข้าพบถึงห้องพัก"}</div>
            <div className="mt-1 text-slate-500">{english ? "Waiting for resident approval in the app" : "รอเจ้าของห้องประทับตรา e-Stamp ผ่านแอป"}</div>
          </div>
        </div>
      );

    case 'jb-parcel':
      return (
        <div className="rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/90 to-white p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-amber-800">
            <span className="inline-flex items-center gap-1.5">
              <Package className="h-4 w-4 text-amber-600" /> {english ? "Parcels & after-hours pickup" : "พัสดุ & พัสดุนอกเวลา"}
            </span>
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px]">Real-Time</span>
          </div>
          <div className="mt-3 rounded-xl bg-white p-3 text-[11px] ring-1 ring-amber-100">
            <div className="font-semibold text-slate-800">{english ? "A parcel has arrived for you" : "มีพัสดุส่งถึงห้องของคุณ"}</div>
            <div className="mt-1 text-slate-500">{english ? "Check parcel status at any time" : "ตรวจสอบสถานะและรายการนอกเวลาทำการได้ตลอดเวลา"}</div>
          </div>
        </div>
      );

    case 'jb-estamp':
      return (
        <div className="rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/90 to-white p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-amber-800">
            <span className="inline-flex items-center gap-1.5">
              <QrCode className="h-4 w-4 text-amber-600" /> {english ? "Approve with e-Stamp" : "ประทับตรา e-Stamp"}
            </span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] text-emerald-700">
              {english ? "Secure" : "ปลอดภัย"}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-white p-3 text-[11px] ring-1 ring-amber-100">
            <div>
              <div className="font-semibold text-slate-800">{english ? "Visitor requesting entry" : "ผู้มาติดต่อขอเข้าพบ"}</div>
              <div className="text-slate-500">{english ? "Confirm with e-Stamp in the app" : "กดยืนยัน e-Stamp ในแอป"}</div>
            </div>
            <span className="rounded-lg bg-amber-500 px-2.5 py-1 text-[10px] font-bold text-white">
              e-Stamp
            </span>
          </div>
        </div>
      );

    case 'jb-billing':
      return (
        <div className="rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50/80 to-white p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-800">
            <span className="inline-flex items-center gap-1.5">
              <Copy className="h-4 w-4 text-emerald-600" /> {english ? "Bills & payment details" : "บิล & คัดลอกเลขบัญชี"}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-white p-3 text-[11px] ring-1 ring-emerald-100">
            <div>
              <div className="font-semibold text-slate-800">{english ? "Monthly common area fee" : "ค่าส่วนกลางประจำเดือน"}</div>
              <div className="text-slate-500">{english ? "Copy the account number in one tap" : "คัดลอกเลขบัญชีได้ในแตะเดียว"}</div>
            </div>
            <span className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[10px] font-semibold text-white">
              {english ? "Copy" : "คัดลอก"}
            </span>
          </div>
        </div>
      );

    case 'jb-ticket':
      return (
        <div className="rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/90 to-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
            <Wrench className="h-4 w-4 text-amber-600" /> {english ? "Open a service ticket" : "เปิด Ticket แจ้งเรื่องนิติฯ"}
          </div>
          <div className="mt-3 rounded-xl bg-white p-3 text-[11px] ring-1 ring-amber-100">
            <div className="font-semibold text-slate-800">{english ? "Submit a repair request or question" : "ส่งเรื่องซ่อมบำรุง / สอบถาม"}</div>
            <div className="mt-1 text-slate-500">{english ? "Track progress from start to finish" : "ติดตามสถานะการแก้ไขได้ตั้งแต่ต้นจนจบ"}</div>
          </div>
        </div>
      );
  }
}
