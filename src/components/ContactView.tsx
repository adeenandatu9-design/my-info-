import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { FAQS, HOST_INFO } from '../data/homestayData';
import { InquiryRecord } from '../types/homestay';

interface ContactViewProps {
  inquiries: InquiryRecord[];
  onCreateInquiry: (inquiry: InquiryRecord) => void;
  onCopyText: (text: string, label: string) => void;
}

export function ContactView({
  inquiries,
  onCreateInquiry,
  onCopyText,
}: ContactViewProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('สอบถามวันว่างและราคา');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('กรุณากรอกชื่อผู้ติดต่อ');
      return;
    }
    if (contact.trim().length < 5) {
      setError('กรุณากรอกเบอร์โทรศัพท์ LINE ID หรืออีเมลสำหรับติดต่อกลับ');
      return;
    }
    if (message.trim().length < 6) {
      setError('กรุณาพิมพ์ข้อความสอบถามเพิ่มเติมเล็กน้อย');
      return;
    }

    onCreateInquiry({
      id: `${Date.now()}`,
      name: name.trim(),
      contact: contact.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    });

    setName('');
    setContact('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
      <div className="max-w-2xl">
        <p className="text-sm text-ink-subtle">คุยตรงกับเจ้าบ้านได้ทุกวัน {HOST_INFO.hours}</p>
        <h1 className="mt-2 font-display font-bold text-[30px] sm:text-[38px] leading-tight text-ink">
          ช่องทางติดต่อ
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted">
          สอบถามวันว่าง การเดินทาง อาหารพื้นบ้าน หรือความต้องการพิเศษสำหรับครอบครัว
          เราตอบกลับด้วยตัวเองทุกข้อความโดยไม่ผ่านตัวกลาง
        </p>
      </div>

      {/* Contact grid + direct message form */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-surface rounded-2xl border border-sage-border p-6 space-y-5">
            <h2 className="font-display font-semibold text-xl text-ink">ข้อมูลการติดต่อ</h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-sage-border">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-sage-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-ink-subtle">โทรศัพท์</p>
                    <p className="font-medium text-ink tabular-nums mt-0.5">{HOST_INFO.phone}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onCopyText(HOST_INFO.phone, 'คัดลอกเบอร์โทรศัพท์แล้ว')}
                  className="inline-flex items-center gap-1 text-xs text-sage-primary hover:text-sage-hover cursor-pointer shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>คัดลอก</span>
                </button>
              </div>

              <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-sage-border">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-sage-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-ink-subtle">LINE Official</p>
                    <p className="font-medium text-ink mt-0.5">{HOST_INFO.lineId}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onCopyText(HOST_INFO.lineId, 'คัดลอก LINE ID แล้ว')}
                  className="inline-flex items-center gap-1 text-xs text-sage-primary hover:text-sage-hover cursor-pointer shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>คัดลอก</span>
                </button>
              </div>

              <div className="flex items-start gap-3 pb-3.5 border-b border-sage-border">
                <Mail className="w-4 h-4 text-sage-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-ink-subtle">อีเมล</p>
                  <p className="font-medium text-ink mt-0.5 break-all">{HOST_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pb-3.5 border-b border-sage-border">
                <Clock className="w-4 h-4 text-sage-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-ink-subtle">เวลาเช็กอิน / เช็กเอาต์</p>
                  <p className="font-medium text-ink mt-0.5 tabular-nums">
                    เช็กอิน 14:00 น. · เช็กเอาต์ 11:30 น.
                  </p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sage-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-ink-subtle">ที่อยู่โฮมสเตย์</p>
                    <p className="text-ink mt-0.5 leading-relaxed">{HOST_INFO.location}</p>
                    <p className="text-xs font-mono text-ink-subtle mt-1">{HOST_INFO.gps}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onCopyText(HOST_INFO.gps, 'คัดลอกพิกัดแล้ว')}
                  className="inline-flex items-center gap-1 text-xs text-sage-primary hover:text-sage-hover cursor-pointer shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>พิกัด</span>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-morning-cream rounded-2xl border border-morning-border p-6">
            <h3 className="font-display font-semibold text-base text-ink">การเดินทางโดยย่อ</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              ขับรถจากตัวเมืองเชียงใหม่ประมาณ 35 นาที ใช้เส้นทางหลวงหมายเลข 107 (เชียงใหม่–แม่ริม)
              เลี้ยวซ้ายเข้าซอยบ้านโต้งมีป้ายไม้บอกทางเข้าบ้านพักตลอดแนว มีที่จอดรถส่วนตัวฟรีสำหรับทุกหลัง
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="bg-surface rounded-2xl border border-sage-border p-6 sm:p-8">
            <h2 className="font-display font-semibold text-xl text-ink">
              ส่งข้อความสอบถามเจ้าบ้าน
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              กรอกข้อมูลด้านล่าง เราจะบันทึกข้อความและติดต่อกลับโดยเร็วที่สุด
            </p>

            {submitted && (
              <div className="mt-5 p-4 rounded-xl bg-sage-tint border border-sage-primary/30 flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-sage-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sage-deep">ส่งข้อความเรียบร้อยแล้ว</p>
                  <p className="text-ink-muted mt-0.5">
                    ขอบคุณที่ติดต่อโต้งย่างโฮมสเตย์ เจ้าบ้านจะตอบกลับตามช่องทางที่คุณระบุไว้ครับ
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-sm font-medium text-ink mb-1.5">
                    ชื่อผู้ติดต่อ <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    placeholder="ชื่อเล่นหรือชื่อจริง"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm focus:border-sage-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="inq-contact" className="block text-sm font-medium text-ink mb-1.5">
                    เบอร์โทร / LINE ID / อีเมล <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="inq-contact"
                    type="text"
                    placeholder="เช่น 081-xxx-xxxx หรือ @line"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm focus:border-sage-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-topic" className="block text-sm font-medium text-ink mb-1.5">
                  หัวข้อที่ต้องการสอบถาม
                </label>
                <select
                  id="inq-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm focus:border-sage-primary focus:outline-none"
                >
                  <option>สอบถามวันว่างและราคา</option>
                  <option>สอบถามการเข้าพักสำหรับครอบครัวหรือกลุ่ม</option>
                  <option>สอบถามกิจกรรมรอบบ้านและอาหาร</option>
                  <option>ขอข้อมูลการเดินทางและรถรับ–ส่ง</option>
                  <option>เรื่องอื่นๆ</option>
                </select>
              </div>

              <div>
                <label htmlFor="inq-message" className="block text-sm font-medium text-ink mb-1.5">
                  ข้อความ <span className="text-red-700">*</span>
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  placeholder="ระบุวันที่คาดว่าจะเข้าพัก จำนวนผู้เข้าพัก หรือคำถามที่อยากให้เจ้าบ้านช่วยดูแล..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm focus:border-sage-primary focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-sm font-medium cursor-pointer transition-colors"
              >
                ส่งข้อความถึงเจ้าบ้าน
              </button>
            </form>

            {inquiries.length > 0 && (
              <div className="mt-8 pt-6 border-t border-sage-border">
                <h3 className="text-sm font-semibold text-ink mb-3">
                  ข้อความที่คุณส่งไว้ ({inquiries.length})
                </h3>
                <div className="space-y-3">
                  {inquiries.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-canvas border border-sage-border text-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-ink">{item.topic}</span>
                        <span className="text-xs text-ink-subtle tabular-nums">
                          {new Date(item.createdAt).toLocaleDateString('th-TH')}
                        </span>
                      </div>
                      <p className="mt-1 text-ink-muted text-xs leading-relaxed">{item.message}</p>
                      <p className="mt-1 text-xs text-ink-subtle">
                        โดย {item.name} · ติดต่อกลับที่ {item.contact}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FAQ accordion */}
      <section className="mt-16 pt-12 border-t border-sage-border">
        <div className="max-w-3xl">
          <p className="text-sm text-ink-subtle">ข้อมูลก่อนเข้าพัก</p>
          <h2 className="mt-1.5 font-display font-bold text-[26px] text-ink">
            คำถามที่พบบ่อย
          </h2>

          <div className="mt-6 divide-y divide-sage-border border-y border-sage-border">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display font-medium text-[16px] text-ink group-hover:text-sage-primary transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-ink-subtle shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-sage-primary' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-[14.5px] leading-relaxed text-ink-muted max-w-2xl">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
