# PMCENTER • JNITI • JEAB — Smart Property Ecosystem

เว็บไซต์แนะนำแพลตฟอร์มบริหารจัดการโครงการที่อยู่อาศัยและนิติบุคคลครบวงจร เชื่อมต่อการทำงานระหว่างสำนักงานนิติบุคคล (**PMCENTER WebApp**), เจ้าหน้าที่ภาคสนาม (**JNITI MobileApp**) และผู้อยู่อาศัย (**JEAB MobileApp**)

## Handoff สำหรับ Claude

สถานะล่าสุด ณ 7 ธันวาคม 2026:

- หน้าเว็บเรียงลำดับส่วนหลักเป็น **Hero → Feature Carousel → Why choose this ecosystem → FAQ → CTA → Footer** (`src/App.tsx`)
- ปุ่ม Demo ใน Hero ใช้ `href="#cta"` เพื่อเลื่อนไปยัง CTA section
- Hero showcase จำลองหน้าต่าง Safari และมีแผนภาพการเชื่อมต่อ PMCENTER ไปยัง JEAB และ JNITI
- เส้นเชื่อมบนจอ `md` ขึ้นไปใช้คอมโพเนนต์ `AnimatedBeamFanOut` (`src/components/shadcn-space/animated-beam/animated-beam-05.tsx` และ `animated-beam-05.css`) วาดเส้นประโค้ง SVG จากกึ่งกลางขอบล่าง `PMCENTER` ไปยังกึ่งกลางขอบบนของ `JEAB` และ `JNITI` โดยเส้นประไหลลงอย่างต่อเนื่องตามสีของแต่ละแพลตฟอร์ม
- Animation ของ beam รองรับ `reducedMotion` prop และ `@media (prefers-reduced-motion: reduce)`
- รองรับ path alias `@/*` ไปยัง `./src/*` ใน `tsconfig.json` และ `vite.config.ts`
- เนื้อหาและข้อมูลแบบมีโครงสร้างให้แก้ที่ `src/data/ecosystemData.ts` แทนการ hardcode ใน component
- หากเปลี่ยนโครงสร้างของ section ให้ปรับ skeleton คู่กันใน `src/components/Skeletons.tsx`

การตรวจสอบล่าสุด: `npm run build` ผ่านแล้ว (มีเพียงคำเตือน Vite ว่า bundle หลักขนาดเกิน 500 kB ซึ่งไม่ทำให้ build ล้มเหลว)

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

- **Section-by-Section Skeleton Loading:** แสดง Skeleton ที่สอดคล้องกับเลย์เอาต์ของแต่ละ Section (`NavbarSkeleton`, `HeroSkeleton`, `FeatureCarouselSkeleton`, `EcosystemBenefitsSkeleton`, `FaqSkeleton`, `CtaMasonrySkeleton`, `FooterSkeleton`) พร้อมปุ่ม **"จำลอง Skeleton Loading"** ที่มุมขวาล่างสำหรับทดสอบซ้ำได้ตลอดเวลา
- **Floating Navbar:** แถบนำทางแบบลอยกึ่งกลาง ซ่อนอัตโนมัติเมื่อเลื่อนลงและแสดงกลับเมื่อเลื่อนขึ้น แสดงเฉพาะโลโก้ PMCENTER พร้อมเมนู Responsive บนมือถือ
- **Hero Section & Typewriter:** พาดหัวหลักพร้อมแอนิเมชันพิมพ์สลับคำ `PMCENTER` → `JNITI` → `JEAB` จัดกึ่งกลางหน้าจอ กรอบ Hero จำลอง Safari และแสดงเส้นประไหลเชื่อม PMCENTER ไปยัง JEAB/JNITI แบบ Real-Time
- **3-Category Apple Cards Carousel:** แบ่งหมวดหมู่แพลตฟอร์มตาม WAI-ARIA `tablist`
  - **PMCENTER:** การ์ด UI Mockup สำหรับงานบริหารส่วนกลางบนเว็บ
  - **JNITI:** การ์ดภาพหน้าจอแอปจริง 6 ฟีเจอร์ (`/images/carousel/jniti-1.webp` – `jniti-6.webp`)
  - **JEAB:** การ์ดภาพหน้าจอแอปจริง 5 ฟีเจอร์ (`/images/carousel/jeab-1.webp` – `jeab-5.webp`)
  - คลิกการ์ดแต่ละใบเพื่อเปิด Modal ดูขั้นตอนการทำงานเชื่อมโยง 3 ขั้นตอนและประโยชน์หลัก
- **Why choose this ecosystem:** การ์ดประโยชน์ของระบบ แยกออกจาก CTA และวางถัดจาก Feature Carousel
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
    EcosystemBenefitsSection.tsx # Why choose this ecosystem
    FaqSection.tsx         # คำถามที่พบบ่อย (Accordion)
    FeatureCarouselSection.tsx # แท็บ 3 หมวดหมู่ + Apple Cards Carousel + Modal
    FloatingNavbar.tsx     # แถบนำทาง Floating Pill
    FooterSection.tsx      # ส่วนท้าย Centered with Logo
    HeroSection.tsx        # ส่วนแนะนำหลัก + Ecosystem Diagram
    Skeletons.tsx          # Skeleton Loading ของทุก Section
    TextGenerateTypewriter.tsx # คอมโพเนนต์ Typewriter สลับคำ
    shadcn-space/
      animated-beam/
        animated-beam-05.tsx # SVG Connector Beam จาก PMCENTER ไปยัง JEAB/JNITI
        animated-beam-05.css # Keyframes ของลำแสงและวงแหวนปลายทาง
  data/
    ecosystemData.ts       # ข้อมูลเนื้อหา แพลตฟอร์ม การ์ด FAQ และช่องทางติดต่อ
  lib/
    utils.ts               # ยูทิลิตี cn()
  App.tsx                  # Root layout, loading state และ MotionConfig
  index.css                # Tailwind v4 @theme tokens และ custom utilities
  main.tsx                 # จุดเริ่มต้นของแอป
```

## Language URLs

- `/` redirects to `/th`; the two locale URLs share a single React app and have independent HTML entries.
- `/en` uses English copy for all page sections, carousel details, and the demo form. Existing product screenshots are unchanged and may show Thai. The demo form is a local preview with no submission service.
- Shared records, links and assets live in `src/data/ecosystemData.ts`. English data-driven copy is overlaid by stable IDs in `src/i18n/ecosystem-content.ts`.
- Keep the English preview out of search indexes until publication review. When the public domain is confirmed, add canonical and reciprocal hreflang links before indexing.
- To check the production build locally, run `npm run build` and `npm run preview`, then open `/th` and `/en` directly.
