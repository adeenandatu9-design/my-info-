import { useState } from 'react';
import { ArrowRight, Check, Copy, Download } from 'lucide-react';
import {
  ACTIVITIES,
  ACTIVITY_COFFEE_IMAGE,
  HERO_IMAGE,
  HERO_SECONDARY_IMAGE,
  HOUSES,
  PRD_MARKDOWN,
} from '../data/homestayData';
import { NavTab } from '../types/homestay';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onSelectTab: (tab: NavTab) => void;
  onBookHouse: (houseId: string) => void;
  onCopyPrd: () => void;
  onDownloadPrd: () => void;
  prdCopied: boolean;
}

type PrdTab = 'overview' | 'houses' | 'tokens' | 'markdown';

const PALETTE_TOKENS = [
  { name: 'พื้นหลังหลัก (Canvas)', hex: '#F9FAF5', usage: 'พื้นหลังหน้าเว็บและพื้นที่ว่าง', swatch: 'bg-[#f9faf5]' },
  { name: 'เขียวเซจหลัก (Primary Sage)', hex: '#3B6246', usage: 'ปุ่มหลัก หัวข้อเน้น และขีดเส้นใต้เมนู', swatch: 'bg-[#3b6246]' },
  { name: 'เขียวเซจจาง (Sage Tint)', hex: '#EFF3EA', usage: 'พื้นหลังสลับส่วนและแท็บที่เลือก', swatch: 'bg-[#eff3ea]' },
  { name: 'เหลืองแสงเช้านวล (Morning Cream)', hex: '#FEF9DC', usage: 'ปุ่มรองและกล่องเน้นข้อมูลสำคัญ', swatch: 'bg-[#fef9dc]' },
  { name: 'เส้นขอบนุ่ม (Sage Border)', hex: '#DCE4D5', usage: 'เส้นคั่นรายการและการ์ดระดับเดียว', swatch: 'bg-[#dce4d5]' },
  { name: 'สีตัวอักษรหลัก (Ink)', hex: '#1F2921', usage: 'หัวข้อและข้อความที่ต้องการความชัดเจน', swatch: 'bg-[#1f2921]' },
];

export function HomeView({
  onSelectTab,
  onBookHouse,
  onCopyPrd,
  onDownloadPrd,
  prdCopied,
}: HomeViewProps) {
  const [prdTab, setPrdTab] = useState<PrdTab>('overview');

  return (
    <div className="bg-canvas">
      {/* Hero section faithfully matching the reference layout */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 lg:pt-16 pb-12">
        <div className="max-w-3xl">
          <p className="text-[14px] text-ink-subtle tracking-normal">
            เอกสารกำหนดความต้องการผลิตภัณฑ์ <span aria-hidden="true">·</span> ธันวาคม 2026
          </p>

          <h1 className="mt-4 font-display font-bold tracking-tight text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.18] text-ink">
            บ้านเช่า <span className="text-sage-primary">โต้งย่างโฮมสเตย์</span>
          </h1>

          <p className="mt-5 max-w-[580px] text-[16px] sm:text-[17.5px] leading-[1.72] text-ink-muted">
            ยินดีต้อนรับสู่บ้านเช่า โต้งย่างโฮมสเตย์ ท่ามกลางวิวภูเขาและแนวป่าไผ่แสนร่มรื่น
            เหมาะสำหรับทั้งคู่รัก ครอบครัว และกลุ่มเพื่อน จองตรงกับเจ้าบ้านได้ง่ายๆ
            <br className="hidden sm:inline" /> บรรยากาศเงียบสงบและกิจกรรมพักผ่อนรอบบ้าน
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onSelectTab('houses')}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-[15px] font-medium whitespace-nowrap cursor-pointer transition-colors"
            >
              <span>ดูบ้านพักและทดลองจอง</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onCopyPrd}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-morning-cream hover:bg-morning-hover border border-morning-border text-ink text-[15px] font-medium whitespace-nowrap cursor-pointer transition-colors"
            >
              {prdCopied ? (
                <>
                  <Check className="w-4 h-4 shrink-0 text-sage-primary" />
                  <span>คัดลอก PRD แล้ว</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0 text-ink-muted" />
                  <span>คัดลอก PRD (Markdown)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hero photographs (user-provided real homestay photos) */}
        <div className="mt-11 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="rounded-2xl overflow-hidden border border-sage-border bg-sage-tint aspect-[4/3]">
            <SafeImage
              src={HERO_IMAGE}
              alt="บรรยากาศบ้านพักโต้งย่างโฮมสเตย์พร้อมวิวภูเขาและท้องฟ้าเปิด"
              fallbackTitle="โต้งย่างโฮมสเตย์"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-sage-border bg-sage-tint aspect-[4/3]">
            <SafeImage
              src={HERO_SECONDARY_IMAGE}
              alt="บ้านพักแฝดสีขาวโอบล้อมด้วยกอไผ่เขียวร่มรื่นที่โต้งย่างโฮมสเตย์"
              fallbackTitle="บ้านพักท่ามกลางป่าไผ่"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Quiet 4-column summary strip */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-sage-border divide-y lg:divide-y-0 lg:divide-x divide-sage-border">
          <div className="py-6 lg:pr-6">
            <p className="font-display font-bold text-2xl sm:text-[26px] text-sage-primary">
              เป็นส่วนตัว
            </p>
            <p className="mt-1 text-sm text-ink-muted">บ้านพักแยกสัดส่วนท่ามกลางธรรมชาติ</p>
          </div>
          <div className="py-6 lg:px-6 pl-4 sm:pl-6">
            <p className="font-display font-bold text-2xl sm:text-[26px] text-sage-primary tabular-nums">
              0%
            </p>
            <p className="mt-1 text-sm text-ink-muted">ค่าธรรมเนียมตัวกลางเมื่อจองตรง</p>
          </div>
          <div className="py-6 lg:px-6">
            <p className="font-display font-bold text-2xl sm:text-[26px] text-sage-primary">
              วิวป่าไผ่
            </p>
            <p className="mt-1 text-sm text-ink-muted">อากาศเย็นสบาย เงียบสงบตลอดวัน</p>
          </div>
          <div className="py-6 lg:pl-6 pl-4 sm:pl-6">
            <p className="font-display font-bold text-2xl sm:text-[26px] text-sage-primary">
              โดยตรง
            </p>
            <p className="mt-1 text-sm text-ink-muted">ติดต่อและยืนยันวันว่างกับเจ้าบ้าน</p>
          </div>
        </div>
      </section>

      {/* Single House showcase section */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
          <div>
            <p className="text-sm text-ink-subtle">ที่พักส่วนตัวของเรา</p>
            <h2 className="mt-1.5 font-display font-bold text-[26px] sm:text-[32px] text-ink">
              บ้านพักของเรา
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('houses')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sage-primary hover:text-sage-hover cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <span>ดูรายละเอียดและทดลองจอง</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {HOUSES.map((house) => (
            <article
              key={house.id}
              className="group bg-surface rounded-2xl border border-sage-border overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch"
            >
              <button
                type="button"
                onClick={() => onBookHouse(house.id)}
                className="md:col-span-5 block w-full aspect-[3/4] md:aspect-auto md:max-h-[520px] overflow-hidden bg-sage-tint cursor-pointer text-left"
              >
                <SafeImage
                  src={house.image}
                  alt={`${house.name} — ${house.subtitle}`}
                  fallbackTitle={house.name}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-ink-subtle">
                    {house.code} <span aria-hidden="true">·</span> {house.viewLabel}{' '}
                    <span aria-hidden="true">·</span> สูงสุด {house.maxGuests} ท่าน{' '}
                    <span aria-hidden="true">·</span> {house.areaSqm} ตร.ม.
                  </p>

                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display font-bold text-2xl sm:text-[28px] text-ink">
                      {house.name}
                    </h3>
                    <span className="font-display font-semibold text-xl text-sage-primary tabular-nums whitespace-nowrap shrink-0">
                      {house.pricePerNight.toLocaleString('th-TH')} บาท
                      <span className="text-sm font-normal text-ink-subtle"> / คืน</span>
                    </span>
                  </div>

                  <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
                    {house.subtitle} — {house.description}
                  </p>

                  <ul className="mt-6 space-y-2 text-sm text-ink-muted">
                    {house.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-sage-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-sage-border flex flex-wrap items-center justify-between gap-4">
                  <span className="text-sm text-ink-subtle">
                    {house.bedrooms} ห้องนอน <span aria-hidden="true">·</span> {house.bathrooms} ห้องน้ำ{' '}
                    <span aria-hidden="true">·</span> สิ่งอำนวยความสะดวก {house.amenities.length} รายการ
                  </span>
                  <button
                    type="button"
                    onClick={() => onBookHouse(house.id)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-sm font-medium cursor-pointer whitespace-nowrap transition-colors"
                  >
                    <span>เลือกจองหลังนี้</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Activities section with split photo + numbered list */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <p className="text-sm text-ink-subtle">ใช้เวลาอย่างช้าๆ</p>
            <h2 className="mt-1.5 font-display font-bold text-[26px] sm:text-[32px] text-ink">
              กิจกรรมรอบบ้าน
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
              เราออกแบบกิจกรรมง่ายๆ ตามจังหวะของชนบท ตั้งแต่จิบกาแฟดริปยามเช้า
              ปั่นจักรยานเลียบคันนา ไปจนถึงนั่งผิงไฟดูดาวในคืนที่อากาศเย็น
            </p>
            <div className="mt-6 flex-1 min-h-[260px] rounded-2xl overflow-hidden border border-sage-border bg-sage-tint">
              <SafeImage
                src={ACTIVITY_COFFEE_IMAGE}
                alt="กิจกรรมดริปกาแฟยามเช้าบนระเบียงไม้ชมวิวภูเขาและทุ่งนา"
                fallbackTitle="กิจกรรมรอบบ้าน"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="divide-y divide-sage-border border-y border-sage-border">
              {ACTIVITIES.map((act) => (
                <div key={act.id} className="py-5 sm:py-6 flex gap-5">
                  <span className="font-display font-semibold text-base text-sage-primary tabular-nums shrink-0 pt-0.5">
                    {act.number}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="font-display font-semibold text-[18px] text-ink">
                        {act.title}
                      </h3>
                      <span className="text-xs text-ink-subtle whitespace-nowrap shrink-0 tabular-nums">
                        {act.timeRange}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">
                      {act.description}
                    </p>
                    <p className="mt-2 text-xs text-sage-primary font-medium">
                      {act.feeLabel} <span aria-hidden="true" className="text-ink-subtle font-normal">·</span>{' '}
                      <span className="text-ink-subtle font-normal">{act.duration}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive PRD specification section */}
      <section id="prd-section" className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24">
        <div className="bg-surface rounded-2xl border border-sage-border p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-sage-border">
            <div className="max-w-2xl">
              <p className="text-sm text-ink-subtle">สรุปแผนการพัฒนาเว็บไซต์</p>
              <h2 className="mt-1.5 font-display font-bold text-[24px] sm:text-[28px] text-ink">
                เอกสารกำหนดความต้องการผลิตภัณฑ์ (PRD)
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                รวมขอบเขตฟีเจอร์ โครงสร้างข้อมูลบ้านพัก และระบบสีเขียวเซจ–เหลืองแสงเช้า
                พร้อมคัดลอกหรือดาวน์โหลดเป็นไฟล์ Markdown เพื่อนำไปใช้งานต่อได้ทันที
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onCopyPrd}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-morning-cream hover:bg-morning-hover border border-morning-border text-ink text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
              >
                {prdCopied ? <Check className="w-4 h-4 text-sage-primary" /> : <Copy className="w-4 h-4 text-ink-muted" />}
                <span>{prdCopied ? 'คัดลอกแล้ว' : 'คัดลอก Markdown'}</span>
              </button>
              <button
                type="button"
                onClick={onDownloadPrd}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>ดาวน์โหลด .md</span>
              </button>
            </div>
          </div>

          {/* Segmented tabs */}
          <div className="mt-6 inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-sage-tint">
            {[
              { id: 'overview' as PrdTab, label: 'ภาพรวมและเป้าหมาย' },
              { id: 'houses' as PrdTab, label: 'ตารางบ้านพัก' },
              { id: 'tokens' as PrdTab, label: 'ชุดสีและการออกแบบ' },
              { id: 'markdown' as PrdTab, label: 'ไฟล์ Markdown' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPrdTab(tab.id)}
                className={`px-3.5 py-2 rounded-md text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  prdTab === tab.id
                    ? 'bg-surface text-sage-primary shadow-sm'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="mt-6">
            {prdTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                <div>
                  <h3 className="font-display font-semibold text-base text-ink">
                    01. เป้าหมายหลัก
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    เปิดช่องทางจองตรงกับเจ้าบ้านสำหรับบ้านพักโต้งย่าง ลดค่าธรรมเนียมตัวกลางเหลือ 0%
                    และเล่าเรื่องบรรยากาศบ้านสวนอย่างจริงใจ
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-base text-ink">
                    02. ประสบการณ์การจอง
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    ผู้เข้าพักเลือกบ้าน กรอกวันเช็กอิน–เช็กเอาต์ เลือกบริการเสริมอย่างอาหารเช้าหรือชุดปิ้งย่าง
                    เห็นราคาสุทธิทันที และได้รับรหัสการจองบันทึกไว้ในหน้า &ldquo;การจองของฉัน&rdquo;
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-base text-ink">
                    03. ขอบเขตหน้าเว็บ
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    ประกอบด้วย 4 หน้าหลัก: หน้าหลัก, บ้านพักและจอง, การจองของฉัน และช่องทางติดต่อ
                    ออกแบบให้ใช้งานสะดวกทั้งบนคอมพิวเตอร์และโทรศัพท์มือถือ
                  </p>
                </div>
              </div>
            )}

            {prdTab === 'houses' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-sage-border text-ink-subtle font-medium">
                      <th className="py-3 pr-4 whitespace-nowrap">รหัส</th>
                      <th className="py-3 px-4 whitespace-nowrap">ชื่อบ้านพัก</th>
                      <th className="py-3 px-4 whitespace-nowrap">มุมมอง</th>
                      <th className="py-3 px-4 whitespace-nowrap text-right">ผู้เข้าพัก</th>
                      <th className="py-3 px-4 whitespace-nowrap text-right">พื้นที่</th>
                      <th className="py-3 pl-4 whitespace-nowrap text-right">ราคา / คืน</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sage-border text-ink">
                    {HOUSES.map((house) => (
                      <tr key={house.id} className="hover:bg-canvas/70 transition-colors">
                        <td className="py-3.5 pr-4 font-mono text-xs text-ink-subtle">{house.code}</td>
                        <td className="py-3.5 px-4 font-medium whitespace-nowrap">{house.name}</td>
                        <td className="py-3.5 px-4 text-ink-muted whitespace-nowrap">{house.viewLabel}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums whitespace-nowrap">
                          {house.maxGuests} ท่าน
                        </td>
                        <td className="py-3.5 px-4 text-right tabular-nums whitespace-nowrap">
                          {house.areaSqm} ตร.ม.
                        </td>
                        <td className="py-3.5 pl-4 text-right font-semibold text-sage-primary tabular-nums whitespace-nowrap">
                          {house.pricePerNight.toLocaleString('th-TH')} บาท
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {prdTab === 'tokens' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
                {PALETTE_TOKENS.map((token) => (
                  <div
                    key={token.hex}
                    className="flex items-start gap-3.5 py-2"
                  >
                    <div
                      className={`w-12 h-12 rounded-lg border border-sage-border shrink-0 ${token.swatch}`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{token.name}</p>
                      <p className="text-xs font-mono text-ink-subtle mt-0.5">{token.hex}</p>
                      <p className="text-xs text-ink-muted mt-1">{token.usage}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {prdTab === 'markdown' && (
              <pre className="p-5 rounded-xl bg-canvas border border-sage-border overflow-x-auto text-[13px] leading-relaxed font-mono text-ink max-h-[380px]">
                {PRD_MARKDOWN}
              </pre>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
