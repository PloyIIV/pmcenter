import { CONTACT_INFO } from '../data/ecosystemData';
import type { Locale } from '../i18n/locale';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

interface DemoRequestModalProps {
  locale: Locale;
  isOpen: boolean;
  onClose: () => void;
}

const ROLE_OPTIONS = [
  'นิติบุคคล / ผู้จัดการโครงการ',
  'คณะกรรมการนิติบุคคล',
  'ผู้พัฒนาโครงการ (Developer)',
  'สื่อมวลชน / พันธมิตรประชาสัมพันธ์',
  'ผู้อยู่อาศัยแนะนำโครงการ',
];

const EN_ROLE_OPTIONS = [
  'Property management office / Property manager',
  'Property committee member',
  'Property developer',
  'Media / PR partner',
  'Resident referring a property',
];

const PLATFORM_OPTIONS = ['PMCENTER (WebApp)', 'JNITI (MobileApp)', 'JEAB (MobileApp)'];

export function DemoRequestModal({ isOpen, onClose, locale }: DemoRequestModalProps) {
  const english = locale === 'en';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [project, setProject] = useState('');
  const [role, setRole] = useState(ROLE_OPTIONS[0]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(PLATFORM_OPTIONS);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setProject('');
    setNotes('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleResetAndClose}
              aria-label={english ? "Close form" : "ปิดแบบฟอร์ม"}
              className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
                <h3 id="demo-modal-title" className="mt-4 text-xl font-extrabold text-slate-900">
                  {english ? "Demo request preview" : "บันทึกข้อมูลนัดหมายเรียบร้อยแล้ว"}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {english ? (
                    <>
                      Your details were not sent. Call{' '}
                      <a className="font-semibold underline" href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`}>
                        {CONTACT_INFO.phone}
                      </a>{' '}
                      to book a demo.
                    </>
                  ) : (
                    <>
                      ขอบคุณคุณ {name || 'ผู้ติดต่อ'} ทีมงานของเราจะติดต่อกลับไปที่หมายเลข{' '}
                      <span className="font-semibold text-slate-800">{phone || 'ที่ระบุไว้'}</span>{' '}
                      เพื่อประสานงานการสาธิตระบบสำหรับโครงการ {project || 'ของคุณ'} โดยเร็วที่สุด
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 cursor-pointer rounded-full bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  {english ? "Back to the website" : "กลับสู่หน้าเว็บไซต์"}
                </button>
              </div>
            ) : (
              <>
                <h3 id="demo-modal-title" className="pr-8 text-xl font-extrabold text-slate-900">
                  {english ? "Request a demo or more information" : "นัดหมายชมระบบ / ขอรับข้อมูลประชาสัมพันธ์"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {english ? "For property developers, property committee members, and managers interested in using the platform." : "สำหรับผู้พัฒนาอสังหาริมทรัพย์ คณะกรรมการนิติบุคคล หรือผู้บริหารโครงการที่สนใจนำระบบไปใช้งาน"}
                </p>

                {english && <p className="mt-2 text-xs text-slate-600">This form is a preview and does not send your details.</p>}

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="demo-name" className="block text-xs font-semibold text-slate-700">
                      {english ? "Full name *" : "ชื่อ-นามสกุลผู้ติดต่อ *"}
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={english ? "Enter your full name" : "ระบุชื่อ-นามสกุล"}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="demo-phone" className="block text-xs font-semibold text-slate-700">
                        {english ? "Phone number *" : "เบอร์โทรศัพท์ *"}
                      </label>
                      <input
                        id="demo-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={english ? "e.g. 08X-XXX-XXXX" : "เช่น 08X-XXX-XXXX"}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="demo-role" className="block text-xs font-semibold text-slate-700">
                        {english ? "Your role" : "บทบาทของผู้ติดต่อ"}
                      </label>
                      <select
                        id="demo-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                      >
                        {ROLE_OPTIONS.map((opt, index) => (
                          <option key={opt} value={opt}>
                            {english ? EN_ROLE_OPTIONS[index] : opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="demo-project" className="block text-xs font-semibold text-slate-700">
                      {english ? "Property or management office name *" : "ชื่อโครงการ / นิติบุคคล *"}
                    </label>
                    <input
                      id="demo-project"
                      type="text"
                      required
                      value={project}
                      onChange={(e) => setProject(e.target.value)}
                      placeholder={english ? "Condominium or housing estate name" : "ชื่อคอนโดมิเนียม หรือ หมู่บ้าน"}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700">
                      {english ? "Platforms you\u2019re interested in" : "แพลตฟอร์มที่สนใจรับข้อมูล"}
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {PLATFORM_OPTIONS.map((opt) => {
                        const checked = selectedPlatforms.includes(opt);
                        return (
                          <label
                            key={opt}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => togglePlatform(opt)}
                              className="h-3.5 w-3.5 rounded text-blue-700 focus:ring-blue-600"
                            />
                            {opt}
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="demo-notes" className="block text-xs font-semibold text-slate-700">
                      {english ? "Additional details (number of units or initial requirements)" : "รายละเอียดเพิ่มเติม (จำนวนยูนิต หรือความต้องการเบื้องต้น)"}
                    </label>
                    <textarea
                      id="demo-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={english ? "Tell us what you\u2019d like to see in a demo." : "ระบุข้อมูลเพิ่มเติมเพื่อให้ทีมงานเตรียมการสาธิตได้ตรงความต้องการ"}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {english ? "Preview demo request" : "ส่งข้อมูลนัดหมายชมระบบ"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
