export type PlatformKey = 'PMCENTER' | 'JNITI' | 'JEAB';

export interface PlatformFeatureCard {
  id: string;
  platform: PlatformKey;
  categoryLabel: string;
  title: string;
  summary: string;
  highlightMetric: string;
  accentColor: 'blue' | 'sky' | 'amber' | 'emerald';
  imageUrl?: string;
  mockupType:
    | 'pm-registry'
    | 'pm-billing'
    | 'pm-ticket'
    | 'pm-security'
    | 'jn-announce'
    | 'jn-parcel'
    | 'jn-ticket'
    | 'jn-visitor'
    | 'jb-parcel'
    | 'jb-estamp'
    | 'jb-billing'
    | 'jb-ticket';
  details: {
    overview: string;
    workflowSteps: { step: string; actor: string; description: string }[];
    keyBenefits: string[];
  };
}

export interface PlatformCategoryMeta {
  key: PlatformKey;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  appStoreUrl?: string;
  googlePlayUrl?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type MasonryIcon = 'parcel' | 'security' | 'announcement' | 'billing' | 'ticket' | 'privacy';

export interface MasonryCardItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  platform: string;
  tone: 'blue' | 'sky' | 'amber' | 'emerald' | 'slate';
  icon: MasonryIcon;
}

export interface WorkflowStep {
  platform: PlatformKey;
  appLabel: string;
  title: string;
  description: string;
}

export interface WorkflowScenario {
  id: string;
  title: string;
  tag: string;
  summary: string;
  stageTitle: string;
  stageDescription: string;
  steps: WorkflowStep[];
}

const BASE_IMG_URL = 'https://jeabapp-webpage-f4bah5aze6awgzfp.southeastasia-01.azurewebsites.net';

export const BRAND_ASSETS = {
  pmcenterLogo: `${BASE_IMG_URL}/images/pmcenter-logo.png`,
  jnitiLogo: `${BASE_IMG_URL}/images/jniti-logo.png`,
  jeabLogo: `${BASE_IMG_URL}/images/jeab-logo.png`,
};

export const NAV_LINKS = [
  { name: 'หน้าแรก', href: '#hero' },
  { name: '3 แพลตฟอร์มหลัก', href: '#features' },
  { name: 'การทำงานเชื่อมโยง', href: '#workflow' },
  { name: 'คำถามพบบ่อย', href: '#faq' },
  { name: 'ดาวน์โหลด & นัดชม', href: '#cta' },
];

export const HERO_DATA = {
  connected: 'เชื่อมต่อข้อมูลแบบ Real-Time',
  hub: 'ศูนย์กลางบริหารจัดการโครงการ ข้อมูลทะเบียน ประกาศ บิล และรายงานภาพรวมบนเว็บ',
  units: 'ทะเบียนยูนิต',
  central: 'ศูนย์กลาง',
  billing: 'บิล & ประกาศ',
  updates: 'ซิงก์ทันที',
  security: 'Ticket & รปภ.',
  traceable: 'ตรวจสอบได้',
  mobileConnection: 'ซิงก์ข้อมูลระหว่างทุกทีมแบบ Real-Time',
  guardAudience: 'สำหรับทีมหน้างาน',
  fieldWork: 'งานภาคสนาม',
  residents: 'สำหรับลูกบ้าน / ผู้อยู่อาศัย',
  residentTools: 'รับแจ้งเตือนพัสดุ ข่าวสาร บิลค่าใช้จ่าย\nและกดประทับตรา e-Stamp\nได้ง่ายในมือคุณ',
  staff: 'สำหรับเจ้าหน้าที่นิติบุคคล',
  staffTools: 'จัดการงานภาคสนาม แจ้งข่าวสาร บันทึกรับพัสดุ และตอบกลับลูกบ้านได้คล่องตัวบนมือถือ',
  announcements: 'ประกาศฉับไว',
  inboundParcels: 'รับพัสดุหน้างาน',
  tickets: 'รับ Ticket ทันที',
  connectedApps: 'ศูนย์กลางเดียว เชื่อมงาน รปภ. ลูกบ้าน และเจ้าหน้าที่นิติฯ ได้อย่างไร้รอยต่อ',
  guardTools: 'เครื่องมือประจำวันของ\nรปภ. สายตรวจ\nและแม่บ้าน',
  parcels: 'พัสดุ & นอกเวลา',
  eyebrow: 'WebApp & MobileApp เพื่อโครงการที่อยู่อาศัยยุคดิจิทัล',
  headlinePrefix: 'เชื่อมทุกการดูแลโครงการและลูกบ้านให้เป็นเรื่องง่าย ด้วย',
  platformsHighlight: ['PMCENTER', 'JNITI', 'JEAB'],
  subheadline:
    'ยกระดับการบริหารจัดการนิติบุคคลและการสื่อสารภายในโครงการคอนโดมิเนียมและหมู่บ้านจัดสรร เชื่อมระบบส่วนกลางบนเว็บเบราว์เซอร์เข้ากับแอปมือถือของเจ้าหน้าที่นิติฯ และผู้อยู่อาศัยอย่างครบวงจร',
  primaryCta: 'ขอชมการสาธิตระบบ (Demo)',
  secondaryCta: 'รู้จักทั้ง 3 แพลตฟอร์ม',
  trustPoints: [
    'แจ้งเตือนพัสดุและข่าวสารเรียลไทม์',
    'ระบบผู้มาติดต่อพร้อม e-Stamp',
    'คุ้มครองความเป็นส่วนตัวข้อมูลลูกบ้าน',
  ],
};

export const PLATFORM_CATEGORIES: PlatformCategoryMeta[] = [
  {
    key: 'PMCENTER',
    name: 'PMCENTER',
    badge: 'WEBAPP',
    tagline: 'ระบบบริหารส่วนกลางบนเว็บเบราว์เซอร์',
    description:
      'แพลตฟอร์มหลักสำหรับสำนักงานนิติบุคคลและผู้บริหารโครงการ จัดการข้อมูลจำนวนมากบนหน้าจอคอมพิวเตอร์ได้อย่างเป็นระบบและตรวจสอบย้อนหลังได้ชัดเจน',
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-700',
    accentBorder: 'border-blue-200',
  },
  {
    key: 'JNITI',
    name: 'JNITI',
    badge: 'MOBILE APP',
    tagline: 'แอปพลิเคชันสำหรับเจ้าหน้าที่นิติบุคคล',
    description:
      'ผู้ช่วยดิจิทัลบนสมาร์ทโฟนสำหรับทีมงานนิติบุคคล ช่วยให้การปฏิบัติงานหน้างาน การแจ้งข้อมูลข่าวสาร และการดูแลลูกบ้านรวดเร็วโดยไม่ต้องนั่งหน้าคอมพิวเตอร์ตลอดเวลา',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    accentBorder: 'border-sky-200',
    appStoreUrl: 'https://apps.apple.com/us/app/jniti/id6747921256',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.yoursolution.niti',
  },
  {
    key: 'JEAB',
    name: 'JEAB',
    badge: 'MOBILE APP',
    tagline: 'แอปพลิเคชันคู่ใจผู้อยู่อาศัย / ลูกบ้าน',
    description:
      'ออกแบบมาเพื่อเสริมสร้างการสื่อสารและความอุ่นใจให้ผู้อยู่อาศัย ไม่พลาดทุกการแจ้งเตือนสำคัญในโครงการ ใช้งานง่ายด้วยอินเทอร์เฟซที่เป็นมิตรสำหรับทุกวัย',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-200',
    appStoreUrl: 'https://apps.apple.com/us/app/jeab/id6745688827',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.yoursolution.jeab',
  },
];

export const PLATFORM_CARDS: Record<PlatformKey, PlatformFeatureCard[]> = {
  PMCENTER: [
    {
      id: 'pm-1',
      platform: 'PMCENTER',
      categoryLabel: 'ศูนย์รวมข้อมูลโครงการ',
      title: 'ทะเบียนยูนิตและผู้อยู่อาศัยครบในที่เดียว',
      summary: 'จัดการข้อมูลยูนิต ทะเบียนเจ้าของร่วม สิทธิ์การเข้าถึงระบบ และประวัติการเปลี่ยนแปลงได้อย่างเป็นระบบ',
      highlightMetric: 'Single Source of Truth',
      accentColor: 'blue',
      mockupType: 'pm-registry',
      details: {
        overview:
          'สำนักงานนิติบุคคลและผู้บริหารโครงการสามารถจัดเก็บและสืบค้นข้อมูลลูกบ้าน ยูนิต และสิทธิ์การใช้งานของเจ้าหน้าที่และลูกบ้านได้จากศูนย์กลางบนเว็บเบราว์เซอร์',
        workflowSteps: [
          {
            step: '1',
            actor: 'ผู้จัดการโครงการ',
            description: 'นำเข้าและอัปเดตทะเบียนยูนิตและรายชื่อผู้อยู่อาศัยบน PMCENTER WebApp',
          },
          {
            step: '2',
            actor: 'ระบบซิงก์อัตโนมัติ',
            description: 'กำหนดสิทธิ์การเข้าถึงแอป JEAB สำหรับลูกบ้าน และ JNITI สำหรับเจ้าหน้าที่',
          },
          {
            step: '3',
            actor: 'สำนักงานนิติฯ',
            description: 'ตรวจสอบประวัติย้อนหลังและรายงานภาพรวมโครงการได้ทุกเวลา',
          },
        ],
        keyBenefits: [
          'ลดความซ้ำซ้อนของไฟล์เอกสารและสเปรดชีตหลายชุด',
          'ปกป้องข้อมูลส่วนบุคคลด้วยสิทธิ์การเข้าถึงตามบทบาท',
          'รองรับทั้งคอนโดมิเนียมและหมู่บ้านจัดสรร',
        ],
      },
    },
    {
      id: 'pm-2',
      platform: 'PMCENTER',
      categoryLabel: 'บิลและประกาศส่วนกลาง',
      title: 'ออกประกาศข่าวสารและจัดการบิลส่งตรงถึงมือถือ',
      summary: 'ตั้งค่าประกาศสำคัญของโครงการและจัดเตรียมข้อมูลบิลค่าส่วนกลางรายยูนิตอย่างแม่นยำ',
      highlightMetric: 'Real-Time Sync',
      accentColor: 'blue',
      mockupType: 'pm-billing',
      details: {
        overview:
          'ลดการใช้กระดาษติดบอร์ดและปัญหาใบแจ้งหนี้สูญหาย ฝ่ายบริหารจัดทำประกาศและรายการบิลบนหน้าเว็บแล้วส่งตรงถึงสมาร์ทโฟนของลูกบ้านทันที',
        workflowSteps: [
          {
            step: '1',
            actor: 'PMCENTER WebApp',
            description: 'ฝ่ายบริหารจัดทำประกาศข่าวสารประชาสัมพันธ์และข้อมูลบิลค่าใช้จ่ายรายยูนิต',
          },
          {
            step: '2',
            actor: 'JNITI MobileApp',
            description: 'เจ้าหน้าที่หน้างานช่วยอัปเดตประกาศเร่งด่วน เช่น ปิดปรับปรุงน้ำ-ไฟชั่วคราว',
          },
          {
            step: '3',
            actor: 'JEAB MobileApp',
            description: 'ลูกบ้านเปิดอ่านประกาศและกดคัดลอกเลขบัญชีธนาคารเพื่อชำระบิลได้ในแตะเดียว',
          },
        ],
        keyBenefits: [
          'ลดต้นทุนกระดาษและเวลาจัดส่งเอกสารตามตู้จดหมาย',
          'ตรวจสอบสถานะการสื่อสารถึงลูกบ้านได้อย่างทั่วถึง',
          'ลูกบ้านไม่พลาดบิลและลดความผิดพลาดในการโอนชำระ',
        ],
      },
    },
    {
      id: 'pm-3',
      platform: 'PMCENTER',
      categoryLabel: 'ติดตามงานแจ้งเรื่อง',
      title: 'ภาพรวม Ticket ซ่อมบำรุงและการให้บริการ',
      summary: 'รวบรวมประวัติการเปิด-ปิด Ticket จากลูกบ้าน เพื่อยกระดับคุณภาพการบริหารจัดการส่วนกลาง',
      highlightMetric: 'Service SLA',
      accentColor: 'emerald',
      mockupType: 'pm-ticket',
      details: {
        overview:
          'เปลี่ยนการแจ้งเรื่องทางแชตที่ตกหล่นง่าย ให้เป็นระบบ Ticket ที่ผู้จัดการโครงการสามารถติดตามสถานะ ระยะเวลาดำเนินการ และประวัติการแก้ไขได้ชัดเจน',
        workflowSteps: [
          {
            step: '1',
            actor: 'JEAB MobileApp',
            description: 'ผู้อยู่อาศัยเปิดเรื่องแจ้งซ่อมหรือสอบถามผ่านเมนู Ticket ได้ตลอดเวลา',
          },
          {
            step: '2',
            actor: 'JNITI MobileApp',
            description: 'ทีมนิติบุคคลรับเรื่อง เข้าตรวจสอบหน้างาน และอัปเดตสถานะความคืบหน้า',
          },
          {
            step: '3',
            actor: 'PMCENTER WebApp',
            description: 'ผู้จัดการโครงการดูภาพรวมและประวัติการปิด Ticket เพื่อประเมินคุณภาพบริการ',
          },
        ],
        keyBenefits: [
          'ป้องกันเรื่องร้องเรียนตกหล่นระหว่างกะการทำงาน',
          'สร้างความโปร่งใสระหว่างนิติบุคคลและคณะกรรมการ',
          'มีหลักฐานประวัติการซ่อมบำรุงย้อนหลังครบถ้วน',
        ],
      },
    },
    {
      id: 'pm-4',
      platform: 'PMCENTER',
      categoryLabel: 'ความปลอดภัยและผู้มาติดต่อ',
      title: 'ตรวจสอบประวัติผู้มาติดต่อและ e-Stamp ย้อนหลัง',
      summary: 'จัดเก็บประวัติเข้า-ออกโครงการจากจุดรักษาความปลอดภัย เพื่อมาตรฐานความปลอดภัยที่ตรวจสอบได้',
      highlightMetric: 'Audit Trail',
      accentColor: 'blue',
      mockupType: 'pm-security',
      details: {
        overview:
          'สำนักงานนิติบุคคลสามารถเรียกดูรายงานสรุปผู้มาติดต่อและการประทับตรา e-Stamp เพื่อมาตรฐานความปลอดภัยและความโปร่งใสของโครงการ',
        workflowSteps: [
          {
            step: '1',
            actor: 'JNITI / JGUARD',
            description: 'บันทึกข้อมูลผู้มาติดต่อและส่งคำขอเข้าพบถึงห้องพักแบบเรียลไทม์',
          },
          {
            step: '2',
            actor: 'JEAB MobileApp',
            description: 'เจ้าของห้องรับแจ้งเตือนและกดประทับตรา e-Stamp ยืนยันผ่านแอป',
          },
          {
            step: '3',
            actor: 'PMCENTER WebApp',
            description: 'จัดเก็บข้อมูลเข้า-ออกและรายงานสรุปเพื่อการตรวจสอบย้อนหลัง',
          },
        ],
        keyBenefits: [
          'ลดการใช้บัตรกระดาษและตราประทับหมึกแบบเดิม',
          'ยกระดับความมั่นใจด้านความปลอดภัยให้ทุกครอบครัว',
          'สืบค้นประวัติย้อนหลังได้ทันทีเมื่อเกิดเหตุจำเป็น',
        ],
      },
    },
  ],
  JNITI: [
    {
      id: 'jn-1',
      platform: 'JNITI',
      categoryLabel: 'ตรวจสอบการชำระเงิน',
      title: 'ดูรายละเอียดและอนุมัติบิลได้ทันที',
      summary: 'ตรวจสอบสลิปโอนเงิน หลักฐานการชำระ และกดอนุมัติหรือปฏิเสธรายการบิลจากมือถือ',
      highlightMetric: 'Payment Approval',
      accentColor: 'sky',
      imageUrl: '/images/carousel/jniti-1.webp',
      mockupType: 'jn-announce',
      details: {
        overview:
          'เจ้าหน้าที่นิติบุคคลสามารถตรวจสอบยอดชำระ หลักฐานสลิปโอนเงินของลูกบ้าน และกดอนุมัติหรือปฏิเสธรายการบิลได้อย่างรวดเร็วผ่านแอป JNITI',
        workflowSteps: [
          {
            step: '1',
            actor: 'ลูกบ้าน (JEAB)',
            description: 'อัปโหลดหลักฐานการโอนชำระค่าส่วนกลางหรือบิลค่าใช้จ่าย',
          },
          {
            step: '2',
            actor: 'เจ้าหน้าที่นิติฯ (JNITI)',
            description: 'เปิดดูรายละเอียดบิลและสลิป แล้วกดอนุมัติหรือปฏิเสธได้ทันที',
          },
          {
            step: '3',
            actor: 'ระบบส่วนกลาง (PMCENTER)',
            description: 'อัปเดตสถานะการชำระเงินของยูนิตเข้าสู่บัญชีส่วนกลางอัตโนมัติ',
          },
        ],
        keyBenefits: [
          'ลดขั้นตอนการเช็กสลิปซ้ำซ้อนบนแชตส่วนตัว',
          'มีหมายเลขอ้างอิงบิล (Ref) ตรวจสอบย้อนหลังได้ชัดเจน',
          'ซิงก์สถานะชำระแล้วกลับไปยังแอปของลูกบ้านทันที',
        ],
      },
    },
    {
      id: 'jn-2',
      platform: 'JNITI',
      categoryLabel: 'แจ้งปัญหาและซ่อมบำรุง',
      title: 'ติดตามเรื่องและรับงานซ่อมบำรุงในระบบ',
      summary: 'ดูรายละเอียดปัญหา ภาพแนบจากลูกบ้าน ข้อมูลโครงการ และกดรับงานหน้างานได้ทันที',
      highlightMetric: 'Ticket Management',
      accentColor: 'emerald',
      imageUrl: '/images/carousel/jniti-2.webp',
      mockupType: 'jn-ticket',
      details: {
        overview:
          'ช่วยให้ทีมงานนิติบุคคลรับทราบคำร้องเรียนหรือแจ้งซ่อมพร้อมภาพแนบจากลูกบ้านได้ฉับไวขณะปฏิบัติงานหน้างาน พร้อมกดรับงานและอัปเดตสถานะได้ไม่ตกหล่น',
        workflowSteps: [
          {
            step: '1',
            actor: 'ลูกบ้าน (JEAB)',
            description: 'ส่งรายละเอียดเรื่องแจ้งซ่อมพร้อมภาพแนบผ่านเมนู Ticket',
          },
          {
            step: '2',
            actor: 'เจ้าหน้าที่ (JNITI)',
            description: 'รับแจ้งเตือน ดูภาพแนบ ข้อมูลโครงการ และกดรับงานเข้าตรวจสอบหน้างาน',
          },
          {
            step: '3',
            actor: 'ระบบภาพรวม (PMCENTER)',
            description: 'บันทึกสถานะการดำเนินการเพื่อให้ผู้จัดการโครงการติดตามผล',
          },
        ],
        keyBenefits: [
          'เพิ่มความรวดเร็วในการตอบสนองต่อปัญหาของลูกบ้าน',
          'มีภาพถ่ายประกอบและเลข Ref ลดความคลาดเคลื่อน',
          'สร้างความประทับใจในการบริการของทีมนิติบุคคล',
        ],
      },
    },
    {
      id: 'jn-3',
      platform: 'JNITI',
      categoryLabel: 'ประกาศข่าวสาร',
      title: 'สื่อสารประกาศโครงการได้อย่างทั่วถึง',
      summary: 'จัดการประกาศสถานะเผยแพร่ รอเผยแพร่ ฉบับร่าง และค้นหาประกาศย้อนหลังได้สะดวก',
      highlightMetric: 'Project Broadcast',
      accentColor: 'sky',
      imageUrl: '/images/carousel/jniti-3.webp',
      mockupType: 'jn-announce',
      details: {
        overview:
          'ไม่ต้องเดินกลับมานั่งหน้าคอมพิวเตอร์ที่สำนักงาน เจ้าหน้าที่สามารถสร้าง ค้นหา และเผยแพร่ประกาศข่าวสารของโครงการถึงลูกบ้านได้ทันทีจากสมาร์ทโฟน',
        workflowSteps: [
          {
            step: '1',
            actor: 'เจ้าหน้าที่นิติฯ (JNITI)',
            description: 'สร้างหรือเลือกประกาศจากฉบับร่างและกดเผยแพร่ถึงลูกบ้าน',
          },
          {
            step: '2',
            actor: 'ระบบส่วนกลาง (PMCENTER)',
            description: 'ซิงก์ประกาศเข้าสู่ประวัติโครงการพร้อมระบุวันเวลาที่เผยแพร่',
          },
          {
            step: '3',
            actor: 'ลูกบ้าน (JEAB)',
            description: 'ได้รับแจ้งเตือนและเปิดอ่านประกาศสำคัญได้ทันที',
          },
        ],
        keyBenefits: [
          'แบ่งหมวดหมู่สถานะเผยแพร่/รอเผยแพร่/ฉบับร่างชัดเจน',
          'สื่อสารทันท่วงที ลดความสับสนของผู้อยู่อาศัย',
          'รองรับทั้ง iOS (App Store) และ Android (Google Play)',
        ],
      },
    },
    {
      id: 'jn-4',
      platform: 'JNITI',
      categoryLabel: 'จัดการพัสดุ',
      title: 'ตรวจสอบรายการและสแกนรับพัสดุได้ง่าย',
      summary: 'ค้นหาพัสดุ แยกสถานะรอรับ/รับแล้ว พร้อมปุ่มสแกนเพิ่มพัสดุและติดตามพัสดุตกค้าง',
      highlightMetric: 'Parcel Tracking',
      accentColor: 'sky',
      imageUrl: '/images/carousel/jniti-4.webp',
      mockupType: 'jn-parcel',
      details: {
        overview:
          'ลดปัญหาพัสดุตกค้างและการแจ้งเตือนตกหล่น เจ้าหน้าที่สแกนและบันทึกรับพัสดุผ่านสมาร์ทโฟน ระบบจะซิงก์เข้าส่วนกลางและแจ้งเตือนลูกบ้านโดยอัตโนมัติ',
        workflowSteps: [
          {
            step: '1',
            actor: 'JNITI MobileApp',
            description: 'เจ้าหน้าที่สแกนหรือบันทึกรับพัสดุเข้าห้องพักพร้อมถ่ายภาพยืนยัน',
          },
          {
            step: '2',
            actor: 'PMCENTER WebApp',
            description: 'จัดเก็บประวัติและสถานะพัสดุรอรับ/ตกค้างในฐานข้อมูลโครงการ',
          },
          {
            step: '3',
            actor: 'JEAB MobileApp',
            description: 'แจ้งเตือนตรงถึงสมาร์ทโฟนลูกบ้านทันทีเพื่อมารับพัสดุ',
          },
        ],
        keyBenefits: [
          'ลดเวลาในการจดบันทึกและค้นหาสมุดเซ็นรับพัสดุ',
          'แยกแท็บสถานะ รอรับ / รับแล้ว และพัสดุตกค้างชัดเจน',
          'ตรวจสอบประวัติการรับ-ส่งมอบพัสดุได้แม่นยำ',
        ],
      },
    },
    {
      id: 'jn-5',
      platform: 'JNITI',
      categoryLabel: 'จัดการงานนิติบุคคล',
      title: 'ครบ จบ ทุกฟังก์ชันงานนิติฯ ในแอปเดียว',
      summary: 'รวมเมนูลงเวลา ลางาน พัสดุ ประกาศ จ่ายบิล และแจ้งปัญหาไว้บนหน้าจอหลักที่ใช้งานง่าย',
      highlightMetric: 'All-in-One Staff App',
      accentColor: 'sky',
      imageUrl: '/images/carousel/jniti-5.webp',
      mockupType: 'jn-visitor',
      details: {
        overview:
          'หน้าจอหลักของ JNITI ออกแบบให้ทีมนิติบุคคลเข้าถึงงานสำคัญประจำวันทั้ง 6 ด้านได้ทันที ทั้งงานบริหารลูกบ้านและงานภายในทีม',
        workflowSteps: [
          {
            step: '1',
            actor: 'หน้าหลัก JNITI',
            description: 'เลือกโครงการที่ดูแลและเข้าถึง 6 เมนูหลักได้ในแตะเดียว',
          },
          {
            step: '2',
            actor: 'ปฏิบัติงานคล่องตัว',
            description: 'สลับดูงานพัสดุ ประกาศ บิล และแจ้งปัญหาได้โดยไม่ต้องเปิดหลายโปรแกรม',
          },
          {
            step: '3',
            actor: 'ซิงก์ข้อมูลส่วนกลาง',
            description: 'ทุกการดำเนินการอัปเดตตรงกับ PMCENTER และ JEAB ทันที',
          },
        ],
        keyBenefits: [
          'ลดระยะเวลาการเรียนรู้งานสำหรับเจ้าหน้าที่ใหม่',
          'เห็นภาพรวมจำนวนยูนิตและผู้ใช้งานของโครงการได้ชัดเจน',
          'ทำงานต่อเนื่องได้แม้อยู่นอกห้องสำนักงาน',
        ],
      },
    },
    {
      id: 'jn-6',
      platform: 'JNITI',
      categoryLabel: 'ลงเวลาทำงาน',
      title: 'ลงเวลาเข้า-ออกงานสะดวก พร้อมข้อมูลตำแหน่ง',
      summary: 'บันทึกเวลาเข้างานของเจ้าหน้าที่นิติบุคคลพร้อมแผนที่และพิกัดระยะห่างจากโครงการแบบเรียลไทม์',
      highlightMetric: 'GPS Check-in',
      accentColor: 'emerald',
      imageUrl: '/images/carousel/jniti-6.webp',
      mockupType: 'jn-visitor',
      details: {
        overview:
          'ยกระดับการบริหารทีมงานภาคสนามด้วยระบบลงเวลาทำงานพร้อมตรวจสอบพิกัดตำแหน่ง (GPS) และประวัติการลงเวลาย้อนหลัง',
        workflowSteps: [
          {
            step: '1',
            actor: 'เจ้าหน้าที่นิติฯ (JNITI)',
            description: 'เปิดเมนูลงเวลางานและตรวจสอบโครงการพร้อมพิกัดบนแผนที่',
          },
          {
            step: '2',
            actor: 'กดปุ่มเข้างาน',
            description: 'บันทึกเวลาเข้างานพร้อมระยะห่างจากพื้นที่โครงการจริง',
          },
          {
            step: '3',
            actor: 'ผู้จัดการโครงการ (PMCENTER)',
            description: 'ตรวจสอบประวัติการลงเวลาและวันลาของทีมงานได้อย่างโปร่งใส',
          },
        ],
        keyBenefits: [
          'ลดความยุ่งยากของการตอกบัตรหรือเซ็นสมุดลงเวลา',
          'มั่นใจได้ว่าเจ้าหน้าที่ปฏิบัติงานอยู่ในพื้นที่โครงการจริง',
          'ดูประวัติย้อนหลังได้สะดวกในแอปเดียว',
        ],
      },
    },
  ],
  JEAB: [
    {
      id: 'jb-1',
      platform: 'JEAB',
      categoryLabel: 'แจ้งบิลค่าใช้จ่าย',
      title: 'แจ้งเตือนชำระค่าส่วนกลาง ค่าน้ำ และดูประวัติบิล',
      summary: 'เช็กยอดบิล สถานะการชำระ และหลักฐานการโอนเงินได้ชัดเจนในมือถือของคุณ',
      highlightMetric: 'Smart Billing',
      accentColor: 'emerald',
      imageUrl: '/images/carousel/jeab-1.webp',
      mockupType: 'jb-billing',
      details: {
        overview:
          'รวมรายการบิลค่าส่วนกลาง ค่าน้ำ และค่าใช้จ่ายต่าง ๆ ไว้ในหน้าจอเดียว ช่วยให้ลูกบ้านตรวจสอบยอด วันที่ชำระ และหลักฐานการชำระเงินย้อนหลังได้สะดวก',
        workflowSteps: [
          {
            step: '1',
            actor: 'PMCENTER WebApp',
            description: 'นิติบุคคลออกรายการบิลรายยูนิตส่งตรงถึงลูกบ้าน',
          },
          {
            step: '2',
            actor: 'JEAB MobileApp',
            description: 'ลูกบ้านรับแจ้งเตือนและเปิดดูรายละเอียดบิลพร้อมเลขที่อ้างอิง',
          },
          {
            step: '3',
            actor: 'ตรวจสอบย้อนหลัง',
            description: 'เก็บหลักฐานสลิปและสถานะชำระแล้วไว้ในแอปอย่างเป็นระบบ',
          },
        ],
        keyBenefits: [
          'ลดปัญหาบิลกระดาษสูญหายหรือล่าช้า',
          'เก็บหลักฐานการชำระเงินไว้ตรวจสอบย้อนหลังได้ตลอดเวลา',
          'รู้สถานะการอนุมัติบิลจากนิติบุคคลได้ทันที',
        ],
      },
    },
    {
      id: 'jb-2',
      platform: 'JEAB',
      categoryLabel: 'แจ้งเตือนผู้มาติดต่อ',
      title: 'ดูประวัติผู้ติดต่อ และประทับตราออนไลน์ (eStamp)',
      summary: 'รับแจ้งเตือนผู้มาขอเข้าพบ ดูภาพถ่ายทะเบียนรถ และกดประทับตรา e-Stamp ออนไลน์ได้ทันที',
      highlightMetric: 'Digital eStamp',
      accentColor: 'amber',
      imageUrl: '/images/carousel/jeab-2.webp',
      mockupType: 'jb-estamp',
      details: {
        overview:
          'ยกระดับความอุ่นใจให้เจ้าของห้อง รู้ทันทุกครั้งที่มีผู้มาติดต่อขอเข้าพบ ดูภาพถ่ายและเลขทะเบียนรถ พร้อมประทับตราอิเล็กทรอนิกส์ (e-Stamp) ได้ในไม่กี่วินาที',
        workflowSteps: [
          {
            step: '1',
            actor: 'จุดดูแลความปลอดภัย (JGUARD)',
            description: 'บันทึกข้อมูล ภาพถ่ายทะเบียนรถ และส่งคำขอเข้าพบถึงห้องพัก',
          },
          {
            step: '2',
            actor: 'JEAB MobileApp',
            description: 'เจ้าของห้องรับแจ้งเตือนและกดประทับตรา e-Stamp ออนไลน์ผ่านแอป',
          },
          {
            step: '3',
            actor: 'PMCENTER WebApp',
            description: 'ระบบบันทึกประวัติเข้า-ออกไว้อย่างครบถ้วนเพื่อความปลอดภัย',
          },
        ],
        keyBenefits: [
          'ลดขั้นตอนกระดาษและป้องกันการแอบอ้างเข้าพบ',
          'ค้นหาประวัติผู้มาติดต่อจากเลขทะเบียนหรือจุดประสงค์ได้',
          'ข้อมูลความเป็นส่วนตัวของลูกบ้านได้รับการคุ้มครอง',
        ],
      },
    },
    {
      id: 'jb-3',
      platform: 'JEAB',
      categoryLabel: 'ประกาศสำคัญ',
      title: 'ไม่พลาดข่าวสารสำคัญจากนิติฯ น้ำไม่ไหล ไฟดับ ฯลฯ',
      summary: 'อ่านรายละเอียดประกาศ พร้อมภาพประกอบและดาวน์โหลดไฟล์เอกสาร PDF จากนิติบุคคลได้โดยตรง',
      highlightMetric: 'Instant Notice',
      accentColor: 'amber',
      imageUrl: '/images/carousel/jeab-3.webp',
      mockupType: 'jb-ticket',
      details: {
        overview:
          'ไม่พลาดทุกประกาศสำคัญภายในโครงการ ทั้งการแจ้งซ่อมบำรุง น้ำไม่ไหล ไฟดับชั่วคราว หรือเอกสารประชาสัมพันธ์ต่าง ๆ พร้อมปุ่มกดรับทราบและดาวน์โหลดไฟล์ PDF',
        workflowSteps: [
          {
            step: '1',
            actor: 'PMCENTER / JNITI',
            description: 'นิติบุคคลเผยแพร่ประกาศข่าวสารพร้อมภาพหรือไฟล์ PDF แนบ',
          },
          {
            step: '2',
            actor: 'JEAB MobileApp',
            description: 'ลูกบ้านได้รับแจ้งเตือนทันทีและเปิดอ่านรายละเอียดได้ครบถ้วน',
          },
          {
            step: '3',
            actor: 'ดาวน์โหลดเอกสาร',
            description: 'เปิดดูหรือบันทึกไฟล์แนบสำคัญเก็บไว้บนมือถือได้ทันที',
          },
        ],
        keyBenefits: [
          'ไม่ต้องเดินไปอ่านบอร์ดประชาสัมพันธ์หน้าลิฟต์',
          'รองรับเอกสารแนบ PDF และภาพประกอบที่ชัดเจน',
          'เก็บประวัติประกาศย้อนหลังให้ค้นหาได้ง่าย',
        ],
      },
    },
    {
      id: 'jb-4',
      platform: 'JEAB',
      categoryLabel: 'แจ้งรับพัสดุ',
      title: 'แจ้งเตือนรับพัสดุ พร้อมตรวจสอบสถานะและ QR Code',
      summary: 'ดูรูปถ่ายพัสดุ เลขพัสดุ ขนส่ง และแสดง QR Code ให้เจ้าหน้าที่สแกนเพื่อรับพัสดุได้ทันที',
      highlightMetric: 'QR Parcel Pickup',
      accentColor: 'amber',
      imageUrl: '/images/carousel/jeab-4.webp',
      mockupType: 'jb-parcel',
      details: {
        overview:
          'ผู้อยู่อาศัยได้รับแจ้งเตือนตรงถึงสมาร์ทโฟนทันทีเมื่อมีพัสดุมาถึงโครงการ พร้อมภาพถ่ายกล่องพัสดุ รายละเอียดขนส่ง และ QR Code สำหรับยื่นให้เจ้าหน้าที่สแกนรับ',
        workflowSteps: [
          {
            step: '1',
            actor: 'JNITI MobileApp',
            description: 'เจ้าหน้าที่นิติฯ บันทึกรับพัสดุเข้าห้องพักพร้อมถ่ายภาพ',
          },
          {
            step: '2',
            actor: 'JEAB MobileApp',
            description: 'ลูกบ้านรับแจ้งเตือน ตรวจสอบภาพพัสดุ และเปิด QR Code ในแอป',
          },
          {
            step: '3',
            actor: 'รับพัสดุรวดเร็ว',
            description: 'ให้เจ้าหน้าที่สแกน QR Code เพื่อยืนยันการรับมอบอย่างแม่นยำ',
          },
        ],
        keyBenefits: [
          'มั่นใจด้วยรูปถ่ายพัสดุและข้อมูลขนส่งครบถ้วน',
          'สแกน QR Code รับพัสดุได้สะดวกรวดเร็วและปลอดภัย',
          'ตรวจสอบสถานะพัสดุที่รอรับได้ตลอดเวลา',
        ],
      },
    },
    {
      id: 'jb-5',
      platform: 'JEAB',
      categoryLabel: 'แอปพลิเคชันสำหรับหมู่บ้าน คอนโด',
      title: 'JEAB — Lert you everyday! ครบทุกเรื่องอยู่อาศัย',
      summary: 'รวม 6 ฟีเจอร์หลัก: ประกาศ พัสดุ แจ้งเตือนผู้มาติดต่อ แจ้งบิล แจ้งซ่อม และแลกเปลี่ยนในชุมชน',
      highlightMetric: 'Resident Companion',
      accentColor: 'amber',
      imageUrl: '/images/carousel/jeab-5.webp',
      mockupType: 'jb-parcel',
      details: {
        overview:
          'ออกแบบมาเพื่อเสริมสร้างการสื่อสารและความอุ่นใจให้ผู้อยู่อาศัยในหมู่บ้านจัดสรรและคอนโดมิเนียม ใช้งานง่ายด้วยอินเทอร์เฟซที่เป็นมิตรสำหรับทุกวัย',
        workflowSteps: [
          {
            step: '1',
            actor: 'ดาวน์โหลดแอป JEAB',
            description: 'รองรับทั้ง iOS (App Store) และ Android (Google Play)',
          },
          {
            step: '2',
            actor: 'เชื่อมต่อยูนิตพักอาศัย',
            description: 'รับสิทธิ์เข้าถึงข้อมูลโครงการจากนิติบุคคลอย่างปลอดภัย',
          },
          {
            step: '3',
            actor: 'ใช้งานครบทุกบริการ',
            description: 'ติดตามประกาศ พัสดุ ผู้มาติดต่อ บิล แจ้งซ่อม และกิจกรรมในแอปเดียว',
          },
        ],
        keyBenefits: [
          'รวมทุกบริการของลูกบ้านไว้ในแอปเดียว ไม่ต้องสลับหลายช่องทาง',
          'แจ้งเตือนเรียลไทม์ไม่พลาดทุกเหตุการณ์สำคัญในโครงการ',
          'คุ้มครองความเป็นส่วนตัวของข้อมูลผู้อยู่อาศัย',
        ],
      },
    },
  ],
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'PMCENTER, JNITI และ JEAB แตกต่างกันอย่างไร และต้องใช้งานร่วมกันหรือไม่?',
    answer:
      'ทั้ง 3 แพลตฟอร์มถูกออกแบบให้เชื่อมต่อเป็นระบบเดียวกันตามบทบาทผู้ใช้งาน ได้แก่ PMCENTER (WebApp) สำหรับสำนักงานนิติบุคคลและผู้ดูแลระบบบนเว็บเบราว์เซอร์, JNITI (MobileApp) สำหรับเจ้าหน้าที่นิติบุคคลใช้ปฏิบัติงานคล่องตัวบนมือถือ และ JEAB (MobileApp) สำหรับผู้อยู่อาศัยหรือลูกบ้านในการรับข่าวสาร แจ้งเตือนพัสดุ บิล และระบบความปลอดภัย',
  },
  {
    id: 'faq-2',
    question: 'แอปพลิเคชันรองรับสมาร์ทโฟนและอุปกรณ์ระบบใดบ้าง?',
    answer:
      'แอปพลิเคชัน JEAB และ JNITI รองรับการดาวน์โหลดทั้งบนระบบ iOS (App Store) และ Android (Google Play) พร้อมด้วยแอปพลิเคชัน JGUARD บน Google Play สำหรับงานรักษาความปลอดภัย ส่วนระบบ PMCENTER สามารถเข้าใช้งานผ่านเว็บเบราว์เซอร์มาตรฐานบนคอมพิวเตอร์หรือแท็บเล็ตได้ทันทีโดยไม่ต้องติดตั้งโปรแกรมเสริม',
  },
  {
    id: 'faq-3',
    question: 'เหมาะสำหรับโครงการประเภทใดบ้าง?',
    answer:
      'เหมาะสำหรับคอนโดมิเนียม หมู่บ้านจัดสรร อาคารชุดพักอาศัย และบริษัทบริหารจัดการทรัพย์สิน (Property Management) ที่ต้องการยกระดับการสื่อสาร การจัดการพัสดุ การแจ้งบิล และระบบผู้มาติดต่อ (e-Stamp) ให้เป็นดิจิทัล',
  },
  {
    id: 'faq-4',
    question: 'หากโครงการสนใจนำระบบไปใช้งาน สามารถเริ่มต้นอย่างไร?',
    answer:
      'สามารถกรอกแบบฟอร์มขอชมการสาธิตระบบ (Request Demo) ด้านล่าง หรือติดต่อทีมสนับสนุนโดยตรงที่หมายเลข 063-336-0777 เพื่อรับคำแนะนำการตั้งค่าโครงการและการอบรมการใช้งานสำหรับทีมนิติบุคคล',
  },
];

export interface DownloadApp {
  platform: PlatformKey;
  name: string;
  role: string;
  previewImage: string;
  appStore?: string;
  googlePlay?: string;
  browserAccess?: boolean;
  browserUrl?: string;
}

export const DOWNLOAD_APPS: DownloadApp[] = [
  {
    platform: 'JEAB',
    name: 'JEAB MobileApp',
    role: 'แอปสำหรับผู้อยู่อาศัย / ลูกบ้าน',
    previewImage: '/images/benefits/jeab-mobile-phone-cutout.png',
    appStore: 'https://apps.apple.com/us/app/jeab/id6745688827',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.yoursolution.jeab',
  },
  {
    platform: 'JNITI',
    name: 'JNITI MobileApp',
    role: 'แอปสำหรับเจ้าหน้าที่นิติบุคคล',
    previewImage: '/images/benefits/jniti-mobile-phone-cutout.png',
    appStore: 'https://apps.apple.com/us/app/jniti/id6747921256',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.yoursolution.niti',
  },
  {
    platform: 'PMCENTER',
    name: 'PMCENTER WebApp',
    role: 'ระบบบริหารจัดการส่วนกลางสำหรับโครงการ',
    previewImage: '/images/benefits/pmcenter-dashboard-illustration.png',
    browserAccess: true,
    browserUrl: 'https://pmcenter.yoursolution.co.th',
  },
];

export const CTA_SECTION_COPY = {
  eyebrow: 'GET STARTED TODAY',
  title: 'ดาวน์โหลดแอปพลิเคชัน และเริ่มต้นเชื่อมต่อโครงการของคุณ',
  description:
    'เข้าถึงประสบการณ์การดูแลโครงการและอยู่อาศัยยุคใหม่ได้แล้ววันนี้ ทั้งบนเว็บเบราว์เซอร์และสมาร์ทโฟน',
};

export const ECOSYSTEM_BENEFITS_COPY = {
  eyebrow: 'WHY CHOOSE THIS ECOSYSTEM',
  title: 'ทุกการดูแลโครงการ เชื่อมต่อในระบบเดียว',
  description: 'เชื่อมข้อมูล งานหน้างาน และประสบการณ์ของลูกบ้านให้ทำงานต่อเนื่องใน Ecosystem เดียว',
};

export const WORKFLOW_SECTION_COPY = {
  eyebrow: 'SEAMLESS WORKFLOW',
  title: 'เห็นภาพการทำงานเชื่อมโยงในสถานการณ์จริง',
  description: 'คลิกเลือกสถานการณ์ประจำวันภายในโครงการ เพื่อดูว่า PMCENTER, JNITI และ JEAB ทำงานประสานกันอย่างไร',
};

export const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: 'parcel',
    title: 'พัสดุมาส่งถึงลูกบ้าน (รวมถึงนอกเวลาทำการ)',
    tag: 'Parcel',
    summary: 'ลดปัญหาพัสดุตกค้างและการแจ้งเตือนตกหล่นตั้งแต่จุดรับพัสดุจนถึงมือเจ้าของห้อง',
    stageTitle: 'เมื่อมีพัสดุมาส่งถึงลูกบ้านที่โครงการ',
    stageDescription: 'ข้อมูลซิงก์อัตโนมัติระหว่างเจ้าหน้าที่และผู้อยู่อาศัย รองรับทั้งพัสดุในเวลาและนอกเวลาทำการ',
    steps: [
      {
        platform: 'JNITI',
        appLabel: 'JNITI MobileApp',
        title: 'เจ้าหน้าที่นิติฯ บันทึกรับพัสดุหน้างาน',
        description: 'ลงทะเบียนพัสดุเข้าห้องพักผ่านสมาร์ทโฟนได้อย่างรวดเร็ว ไม่ต้องเขียนสมุดกระดาษแบบเดิม',
      },
      {
        platform: 'PMCENTER',
        appLabel: 'PMCENTER WebApp',
        title: 'ระบบส่วนกลางจัดเก็บประวัติและสถานะพัสดุ',
        description: 'ซิงก์รายการพัสดุเข้าสู่ฐานข้อมูลโครงการ ตรวจสอบรายการค้างรับหรือประวัติย้อนหลังได้ทันที',
      },
      {
        platform: 'JEAB',
        appLabel: 'JEAB MobileApp',
        title: 'แจ้งเตือนตรงถึงสมาร์ทโฟนลูกบ้านทันที',
        description: 'ผู้อยู่อาศัยทราบทันทีเมื่อมีพัสดุมาส่ง เช็กรายละเอียดและสถานะพัสดุนอกเวลาทำการได้สะดวก',
      },
    ],
  },
  {
    id: 'security',
    title: 'ผู้มาติดต่อขอเข้าพบ & ประทับตรา e-Stamp',
    tag: 'Security',
    summary: 'ยกระดับความปลอดภัย ลดการใช้บัตรกระดาษและตราประทับแบบเดิม พร้อมประวัติตรวจสอบได้',
    stageTitle: 'เมื่อมีผู้มาติดต่อขอเข้าพบลูกบ้านภายในโครงการ',
    stageDescription: 'เสริมสร้างความปลอดภัยด้วยการยืนยันตัวตนและตราประทับอิเล็กทรอนิกส์ (e-Stamp)',
    steps: [
      {
        platform: 'JNITI',
        appLabel: 'JNITI / จุดดูแลความปลอดภัย',
        title: 'บันทึกข้อมูลผู้มาติดต่อและแจ้งเตือนห้องพัก',
        description: 'ส่งคำขอเข้าพบหรือแจ้งเตือนผู้มาติดต่อเข้าสู่ระบบนิติบุคคลแบบเรียลไทม์',
      },
      {
        platform: 'JEAB',
        appLabel: 'JEAB MobileApp',
        title: 'ลูกบ้านรับแจ้งเตือนและประทับตรา e-Stamp',
        description: 'เจ้าของห้องรับทราบทันทีที่มีผู้มาติดต่อ และกดประทับตราอิเล็กทรอนิกส์ผ่านแอปได้อย่างปลอดภัย',
      },
      {
        platform: 'PMCENTER',
        appLabel: 'PMCENTER WebApp',
        title: 'จัดเก็บประวัติเข้า-ออกเพื่อความโปร่งใส',
        description: 'สำนักงานนิติบุคคลเรียกดูรายงานสรุปผู้มาติดต่อเพื่อมาตรฐานความปลอดภัยของโครงการได้',
      },
    ],
  },
  {
    id: 'billing',
    title: 'แจ้งข่าวสารส่วนกลาง & รายการบิลค่าใช้จ่าย',
    tag: 'Billing & PR',
    summary: 'สื่อสารประกาศสำคัญและแจ้งบิลตรงถึงสมาร์ทโฟนลูกบ้าน ชำระสะดวกด้วยการคัดลอกเลขบัญชี',
    stageTitle: 'เมื่อนิติบุคคลออกประกาศสำคัญหรือแจ้งรายการบิล',
    stageDescription: 'ลดการใช้กระดาษติดบอร์ดและใบแจ้งหนี้สูญหาย ส่งข้อมูลตรงถึงเจ้าของร่วมทุกยูนิต',
    steps: [
      {
        platform: 'PMCENTER',
        appLabel: 'PMCENTER WebApp',
        title: 'ฝ่ายบริหารจัดทำประกาศและรายการบิลจากส่วนกลาง',
        description: 'ตั้งค่าข่าวสารประชาสัมพันธ์โครงการและข้อมูลบิลค่าใช้จ่ายรายยูนิตบนหน้าเว็บอย่างแม่นยำ',
      },
      {
        platform: 'JNITI',
        appLabel: 'JNITI MobileApp',
        title: 'เจ้าหน้าที่นิติฯ อัปเดตข่าวสารเร่งด่วนได้ทุกที่',
        description: 'กรณีมีแจ้งเตือนหน้างาน เช่น ปิดปรับปรุงน้ำ-ไฟชั่วคราว สามารถส่งแจ้งข่าวสารผ่านมือถือได้ทันที',
      },
      {
        platform: 'JEAB',
        appLabel: 'JEAB MobileApp',
        title: 'ลูกบ้านเปิดอ่านประกาศและคัดลอกเลขบัญชีชำระบิล',
        description: 'ตรวจสอบยอดบิลพร้อมกดคัดลอกเลขบัญชีธนาคารได้ในแตะเดียว สะดวกและลดความผิดพลาด',
      },
    ],
  },
  {
    id: 'service-ticket',
    title: 'ลูกบ้านเปิด Ticket แจ้งเรื่องถึงนิติบุคคล',
    tag: 'Service Ticket',
    summary: 'เปลี่ยนการแจ้งเรื่องทางแชตที่ตกหล่นง่าย ให้เป็นระบบ Ticket ที่ติดตามสถานะได้ทั้งสองฝ่าย',
    stageTitle: 'เมื่อลูกบ้านต้องการแจ้งเรื่องซ่อมบำรุงหรือประสานงานนิติฯ',
    stageDescription: 'จัดระเบียบคำร้องทุกเรื่องให้ติดตามสถานะได้ชัดเจน สร้างความประทับใจในการดูแลลูกบ้าน',
    steps: [
      {
        platform: 'JEAB',
        appLabel: 'JEAB MobileApp',
        title: 'ผู้อยู่อาศัยเปิดเรื่องผ่านเมนู Ticket',
        description: 'ส่งรายละเอียดเรื่องที่ต้องการแจ้งหรือขอความช่วยเหลือถึงนิติบุคคลได้ตลอดเวลาผ่านแอป',
      },
      {
        platform: 'JNITI',
        appLabel: 'JNITI MobileApp',
        title: 'ทีมนิติบุคคลรับเรื่องและเข้าตรวจสอบหน้างาน',
        description: 'เจ้าหน้าที่เห็นรายการแจ้งเรื่องและประสานงานแก้ไขได้อย่างฉับไวไม่ตกหล่น',
      },
      {
        platform: 'PMCENTER',
        appLabel: 'PMCENTER WebApp',
        title: 'ผู้จัดการโครงการติดตามภาพรวมการให้บริการ',
        description: 'รวบรวมประวัติการเปิด-ปิด Ticket เพื่อยกระดับคุณภาพการบริหารจัดการส่วนกลางในระยะยาว',
      },
    ],
  },
];

export const MASONRY_ITEMS: MasonryCardItem[] = [
  {
    id: 'm-1',
    title: 'จัดการพัสดุครบทุกช่วงเวลา',
    subtitle: 'แจ้งเตือนทันทีเมื่อพัสดุมาถึงโครงการ รองรับรายการพัสดุนอกเวลาทำการ',
    tag: 'Parcel Alert',
    platform: 'JNITI → JEAB',
    tone: 'amber',
    icon: 'parcel',
  },
  {
    id: 'm-2',
    title: 'Visitor Alert & e-Stamp',
    subtitle: 'แจ้งเตือนเจ้าของห้องทันทีเมื่อมีผู้มาติดต่อ พร้อมประทับตราอิเล็กทรอนิกส์ลดกระดาษ',
    tag: 'Security',
    platform: 'JGUARD → JEAB',
    tone: 'blue',
    icon: 'security',
  },
  {
    id: 'm-3',
    title: 'ไม่พลาดทุกประกาศสำคัญจากนิติฯ',
    subtitle: 'ข่าวสาร ซ่อมบำรุง และแจ้งเตือนเร่งด่วนส่งตรงถึงหน้าจอมือถือแบบเรียลไทม์',
    tag: 'Announcement',
    platform: 'PMCENTER → JEAB',
    tone: 'sky',
    icon: 'announcement',
  },
  {
    id: 'm-4',
    title: 'เช็กบิลและคัดลอกเลขบัญชีในแตะเดียว',
    subtitle: 'ลดความผิดพลาดในการโอนชำระค่าส่วนกลางและบริการต่าง ๆ ของโครงการ',
    tag: 'Billing',
    platform: 'PMCENTER → JEAB',
    tone: 'emerald',
    icon: 'billing',
  },
  {
    id: 'm-5',
    title: 'ระบบ Ticket ติดตามเรื่องไม่ตกหล่น',
    subtitle: 'ลูกบ้านเปิดเรื่องแจ้งซ่อมได้โดยตรง ทีมนิติฯ รับเรื่องและบริหารจัดการต่ออย่างเป็นระบบ',
    tag: 'Service Ticket',
    platform: 'JEAB → JNITI → PMCENTER',
    tone: 'blue',
    icon: 'ticket',
  },
  {
    id: 'm-6',
    title: 'คุ้มครองความเป็นส่วนตัวข้อมูลลูกบ้าน',
    subtitle: 'มาตรฐานการดูแลข้อมูลอย่างรัดกุม ไม่แบ่งปันข้อมูลส่วนบุคคลกับบุคคลที่สาม',
    tag: 'Privacy First',
    platform: 'Your Solution Ecosystem',
    tone: 'slate',
    icon: 'privacy',
  },
];

export const CONTACT_INFO = {
  phone: '063-336-0777',
  email: 'kanok.tsh@gmail.com',
};
