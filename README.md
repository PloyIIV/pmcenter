# PMCENTER • JNITI • JEAB — Smart Property Ecosystem

เว็บไซต์แนะนำแพลตฟอร์มบริหารจัดการโครงการที่อยู่อาศัยและนิติบุคคลครบวงจร เชื่อมต่อการทำงานระหว่างสำนักงานนิติบุคคล (**PMCENTER WebApp**), เจ้าหน้าที่ภาคสนาม (**JNITI MobileApp**) และผู้อยู่อาศัย (**JEAB MobileApp**)

## Tech Stack

- **Framework:** React 19 + Vite 6 + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation:** Framer Motion (`framer-motion`)
- **Icons:** Lucide React (`lucide-react`)
- **Typography:** Plus Jakarta Sans & Noto Sans Thai

## Getting Started

```bash
# 1. ติดตั้ง dependencies
npm install

# 2. รันเซิร์ฟเวอร์พัฒนา (Development)
npm run dev

# 3. ตรวจสอบ TypeScript และสร้าง Production Build
npm run build

# 4. พรีวิว Production Build
npm run preview
```

## Key Features

- **Section-by-Section Skeleton Loading:** แสดง Skeleton ที่สอดคล้องกับเลย์เอาต์ของแต่ละ Section (`NavbarSkeleton`, `HeroSkeleton`, `FeatureCarouselSkeleton`, `FaqSkeleton`, `CtaMasonrySkeleton`, `FooterSkeleton`) พร้อมปุ่ม **"จำลอง Skeleton Loading"** ที่มุมขวาล่างสำหรับทดสอบซ้ำได้ตลอดเวลา
- **Floating Navbar:** แถบนำทางแบบลอยกึ่งกลาง ซ่อนอัตโนมัติเมื่อเลื่อนลงและแสดงกลับเมื่อเลื่อนขึ้น แสดงเฉพาะโลโก้ PMCENTER พร้อมเมนู Responsive บนมือถือ
- **Hero Section & Typewriter:** พาดหัวหลักพร้อมแอนิเมชันพิมพ์สลับคำ `PMCENTER` → `JNITI` → `JEAB` จัดกึ่งกลางหน้าจอ และกรอบแสดงโครงสร้างการเชื่อมต่อแบบ Real-Time
- **3-Category Apple Cards Carousel:** แบ่งหมวดหมู่แพลตฟอร์มตาม WAI-ARIA `tablist`
  - **1. PMCENTER:** การ์ด UI Mockup สำหรับงานบริหารส่วนกลางบนเว็บ
  - **2. JNITI:** การ์ดภาพหน้าจอแอปจริง 6 ฟีเจอร์ (`/images/carousel/jniti-1.webp` – `jniti-6.webp`)
  - **3. JEAB:** การ์ดภาพหน้าจอแอปจริง 5 ฟีเจอร์ (`/images/carousel/jeab-1.webp` – `jeab-5.webp`)
  - คลิกการ์ดแต่ละใบเพื่อเปิด Modal ดูขั้นตอนการทำงานเชื่อมโยง 3 ขั้นตอนและประโยชน์หลัก
- **FAQ Accordion:** คำถามที่พบบ่อยพร้อมสถานะ `aria-expanded` / `aria-controls`
- **CTA Masonry Gallery & Demo Request Modal:** ปุ่มนัดหมายชมระบบ, ช่องทางติดต่อ, ลิงก์ดาวน์โหลด App Store / Google Play และแกลเลอรีจุดเด่นระบบแบบ Masonry
- **Centered Footer:** ส่วนท้ายจัดกึ่งกลางพร้อมโลโก้ทั้ง 3 แพลตฟอร์มและลิงก์นำทาง

## Project Structure

```text
public/
  images/carousel/         # ภาพหน้าจอแอป JNITI (6 ภาพ) และ JEAB (5 ภาพ)
src/
  components/
    BrandLogos.tsx         # โลโก้ PMCENTER, JNITI, JEAB พร้อม SVG fallback
    CardVisualMockup.tsx   # UI Mockup สำหรับการ์ดหมวด PMCENTER
    CtaMasonrySection.tsx  # CTA, App Store/Google Play และ Masonry Gallery
    DemoRequestModal.tsx   # Modal แบบฟอร์มนัดหมายชมระบบ (Request Demo)
    FaqSection.tsx         # คำถามที่พบบ่อย (Accordion)
    FeatureCarouselSection.tsx # แท็บ 3 หมวดหมู่ + Apple Cards Carousel + Modal
    FloatingNavbar.tsx     # แถบนำทาง Floating Pill
    FooterSection.tsx      # ส่วนท้าย Centered with Logo
    HeroSection.tsx        # ส่วนแนะนำหลัก + Ecosystem Diagram
    Skeletons.tsx          # Skeleton Loading ของทุก Section
    TextGenerateTypewriter.tsx # คอมโพเนนต์ Typewriter สลับคำ
  data/
    ecosystemData.ts       # ข้อมูลเนื้อหา แพลตฟอร์ม การ์ด FAQ และช่องทางติดต่อ
  lib/
    utils.ts               # ยูทิลิตี cn()
  App.tsx                  # Root layout, loading state และ MotionConfig
  index.css                # Tailwind v4 @theme tokens และ custom utilities
  main.tsx                 # จุดเริ่มต้นของแอป
```
# pmcenter
