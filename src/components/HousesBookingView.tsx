import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { BOOKING_ADDONS, HOUSES } from '../data/homestayData';
import { BookingRecord, HouseCategory } from '../types/homestay';
import { SafeImage } from './SafeImage';

interface HousesBookingViewProps {
  initialHouseId?: string;
  onCreateBooking: (booking: BookingRecord) => void;
  onGoToBookings: () => void;
  onCopyText: (text: string, label: string) => void;
}

const FILTER_OPTIONS: Array<{ id: HouseCategory; label: string }> = [
  { id: 'all', label: 'ทั้งหมด (4)' },
  { id: 'couple', label: 'สำหรับคู่รัก (2 ท่าน)' },
  { id: 'family', label: 'ครอบครัว / กลุ่ม (4–8 ท่าน)' },
  { id: 'paddy', label: 'วิวทุ่งนา' },
  { id: 'bamboo', label: 'วิวป่าไผ่' },
];

function formatDateInput(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDefaultDates() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const checkOut = new Date();
  checkOut.setDate(checkOut.getDate() + 3);
  return {
    checkIn: formatDateInput(tomorrow),
    checkOut: formatDateInput(checkOut),
  };
}

function calcNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}

function generateBookingCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `TYH-2026-${suffix}`;
}

export function HousesBookingView({
  initialHouseId,
  onCreateBooking,
  onGoToBookings,
  onCopyText,
}: HousesBookingViewProps) {
  const defaultDates = useMemo(() => getDefaultDates(), []);
  const [filter, setFilter] = useState<HouseCategory>('all');
  const [selectedHouseId, setSelectedHouseId] = useState<string>(initialHouseId || HOUSES[0].id);
  const [checkIn, setCheckIn] = useState(defaultDates.checkIn);
  const [checkOut, setCheckOut] = useState(defaultDates.checkOut);
  const [guests, setGuests] = useState(2);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestLineId, setGuestLineId] = useState('');
  const [specialNote, setSpecialNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState<BookingRecord | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (initialHouseId) {
      setSelectedHouseId(initialHouseId);
    }
  }, [initialHouseId]);

  const selectedHouse = useMemo(
    () => HOUSES.find((h) => h.id === selectedHouseId) || HOUSES[0],
    [selectedHouseId]
  );

  // Clamp guest count when switching to a smaller house
  useEffect(() => {
    if (guests > selectedHouse.maxGuests) {
      setGuests(selectedHouse.maxGuests);
    }
  }, [selectedHouse.maxGuests, guests]);

  const filteredHouses = useMemo(() => {
    if (filter === 'all') return HOUSES;
    return HOUSES.filter((house) => house.categoryTags.includes(filter));
  }, [filter]);

  const nights = useMemo(() => calcNights(checkIn, checkOut), [checkIn, checkOut]);
  const roomSubtotal = nights * selectedHouse.pricePerNight;

  const computedAddOns = useMemo(() => {
    return selectedAddOns
      .map((id) => {
        const addon = BOOKING_ADDONS.find((item) => item.id === id);
        if (!addon) return null;
        const quantity = id === 'breakfast-set' ? guests * Math.max(1, nights) : 1;
        return {
          id: addon.id,
          name: addon.name,
          price: addon.price,
          quantity,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [selectedAddOns, guests, nights]);

  const addOnSubtotal = useMemo(
    () => computedAddOns.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [computedAddOns]
  );

  const totalPrice = roomSubtotal + addOnSubtotal;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectHouse = (houseId: string) => {
    setSelectedHouseId(houseId);
    setSubmittedBooking(null);
    setFormError('');
    const formEl = document.getElementById('booking-form-panel');
    if (formEl && window.innerWidth < 1024) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!checkIn || !checkOut || nights <= 0) {
      setFormError('กรุณาเลือกวันเช็กเอาต์ให้อยู่หลังวันเช็กอินอย่างน้อย 1 คืน');
      return;
    }

    const trimmedName = guestName.trim();
    if (trimmedName.length < 2) {
      setFormError('กรุณากรอกชื่อ–นามสกุลผู้จอง');
      return;
    }

    const cleanPhone = guestPhone.replace(/[\s-]/g, '');
    if (!/^0\d{8,9}$/.test(cleanPhone)) {
      setFormError('กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้อง (เช่น 0812345678)');
      return;
    }

    const booking: BookingRecord = {
      id: `${Date.now()}`,
      code: generateBookingCode(),
      houseId: selectedHouse.id,
      houseName: selectedHouse.name,
      houseImage: selectedHouse.image,
      checkIn,
      checkOut,
      nights,
      guests,
      pricePerNight: selectedHouse.pricePerNight,
      roomSubtotal,
      addOns: computedAddOns,
      addOnSubtotal,
      totalPrice,
      guestName: trimmedName,
      guestPhone: guestPhone.trim(),
      guestLineId: guestLineId.trim(),
      specialNote: specialNote.trim(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    onCreateBooking(booking);
    setSubmittedBooking(booking);
    setGuestName('');
    setGuestPhone('');
    setGuestLineId('');
    setSpecialNote('');
    setSelectedAddOns([]);
  };

  const handleCopyBookingCode = (code: string) => {
    onCopyText(code, 'คัดลอกรหัสการจองแล้ว');
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2000);
  };

  const todayStr = formatDateInput(new Date());

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
      {/* Page header */}
      <div className="max-w-2xl">
        <p className="text-sm text-ink-subtle">จองตรงกับเจ้าบ้าน · ค่าธรรมเนียมตัวกลาง 0%</p>
        <h1 className="mt-2 font-display font-bold text-[30px] sm:text-[38px] leading-tight text-ink">
          บ้านพักและทดลองจอง
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted">
          เลือกชมบ้านพักทั้ง 4 หลัง กรองตามบรรยากาศหรือจำนวนผู้เข้าพัก
          แล้วทดลองคำนวณราคาและส่งคำขอจองตรงได้ทางด้านขวา
        </p>
      </div>

      {/* Interactive category filter controls */}
      <div className="mt-8 flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-sage-tint w-fit">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setFilter(opt.id)}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
              filter === opt.id
                ? 'bg-surface text-sage-primary shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Main split: Houses list (7) + Sticky booking form (5) */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {filteredHouses.map((house) => {
            const isSelected = house.id === selectedHouse.id;
            return (
              <article
                key={house.id}
                className={`bg-surface rounded-2xl border overflow-hidden transition-colors ${
                  isSelected
                    ? 'border-sage-primary ring-1 ring-sage-primary/20'
                    : 'border-sage-border hover:border-sage-primary/50'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-sage-tint overflow-hidden">
                    <SafeImage
                      src={house.image}
                      alt={`${house.name} — ${house.subtitle}`}
                      fallbackTitle={house.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-ink-subtle">
                          {house.code} <span aria-hidden="true">·</span> {house.viewLabel}
                        </p>
                        <h2 className="mt-0.5 font-display font-semibold text-xl text-ink">
                          {house.name}
                        </h2>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-display font-bold text-lg text-sage-primary tabular-nums whitespace-nowrap">
                          {house.pricePerNight.toLocaleString('th-TH')} บาท
                        </p>
                        <p className="text-xs text-ink-subtle">ต่อคืน</p>
                      </div>
                    </div>

                    <p className="mt-2 text-xs text-ink-subtle">
                      สูงสุด {house.maxGuests} ท่าน <span aria-hidden="true">·</span>{' '}
                      {house.bedrooms} ห้องนอน <span aria-hidden="true">·</span>{' '}
                      {house.bathrooms} ห้องน้ำ <span aria-hidden="true">·</span>{' '}
                      {house.areaSqm} ตร.ม.
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {house.description}
                    </p>

                    <ul className="mt-3.5 space-y-1 text-xs text-ink-muted">
                      {house.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-sage-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-sage-border flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-ink-subtle">
                        สิ่งอำนวยความสะดวก {house.amenities.length} รายการ
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectHouse(house.id)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-morning-cream border border-morning-border text-ink'
                            : 'bg-sage-primary hover:bg-sage-hover text-white'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-4 h-4 text-sage-primary" />
                            <span>กำลังเลือกจองหลังนี้</span>
                          </>
                        ) : (
                          <span>เลือกบ้านหลังนี้</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Booking form panel */}
        <aside
          id="booking-form-panel"
          className="lg:col-span-5 lg:sticky lg:top-[92px] bg-surface rounded-2xl border border-sage-border p-6"
        >
          {submittedBooking ? (
            <div className="py-2">
              <div className="w-12 h-12 rounded-full bg-sage-tint flex items-center justify-center text-sage-primary">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="mt-4 font-display font-bold text-2xl text-ink">
                บันทึกคำขอจองเรียบร้อย
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                เจ้าบ้านได้รับข้อมูลการจอง <strong className="text-ink">{submittedBooking.houseName}</strong>{' '}
                แล้ว และจะติดต่อกลับเพื่อยืนยันวันว่างผ่านเบอร์ {submittedBooking.guestPhone} ภายใน 2 ชั่วโมง
              </p>

              <div className="mt-5 p-4 rounded-xl bg-morning-cream border border-morning-border">
                <p className="text-xs text-ink-subtle">รหัสการจองของคุณ</p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="font-mono font-semibold text-lg text-ink tracking-wide">
                    {submittedBooking.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyBookingCode(submittedBooking.code)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-morning-border text-xs font-medium text-ink hover:bg-canvas cursor-pointer transition-colors"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-sage-primary" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'คัดลอกแล้ว' : 'คัดลอก'}</span>
                  </button>
                </div>
              </div>

              <dl className="mt-5 divide-y divide-sage-border text-sm">
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-ink-subtle">วันเข้าพัก</dt>
                  <dd className="text-ink font-medium tabular-nums">
                    {submittedBooking.checkIn} ถึง {submittedBooking.checkOut} ({submittedBooking.nights} คืน)
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-ink-subtle">ผู้เข้าพัก</dt>
                  <dd className="text-ink font-medium tabular-nums">{submittedBooking.guests} ท่าน</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-ink-subtle">ยอดรวมสุทธิ</dt>
                  <dd className="text-sage-primary font-display font-bold tabular-nums">
                    {submittedBooking.totalPrice.toLocaleString('th-TH')} บาท
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onGoToBookings}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-sm font-medium cursor-pointer transition-colors"
                >
                  <span>ไปดูหน้าการจองของฉัน</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedBooking(null)}
                  className="w-full px-5 py-2.5 rounded-lg bg-canvas hover:bg-sage-tint border border-sage-border text-ink text-sm font-medium cursor-pointer transition-colors"
                >
                  ทดลองจองรายการใหม่
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="pb-4 border-b border-sage-border">
                <p className="text-xs text-ink-subtle">แบบฟอร์มจองตรง (ทดลองระบบ)</p>
                <h2 className="mt-1 font-display font-bold text-xl text-ink">
                  {selectedHouse.name}
                </h2>
                <p className="mt-0.5 text-sm text-sage-primary font-semibold tabular-nums">
                  {selectedHouse.pricePerNight.toLocaleString('th-TH')} บาท{' '}
                  <span className="font-normal text-ink-subtle">/ คืน · สูงสุด {selectedHouse.maxGuests} ท่าน</span>
                </p>
              </div>

              {/* House selector */}
              <div>
                <label htmlFor="house-select" className="block text-sm font-medium text-ink mb-1.5">
                  เลือกบ้านพัก
                </label>
                <select
                  id="house-select"
                  value={selectedHouse.id}
                  onChange={(e) => setSelectedHouseId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm focus:border-sage-primary focus:outline-none"
                >
                  {HOUSES.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name} — {h.pricePerNight.toLocaleString('th-TH')} บาท/คืน (สูงสุด {h.maxGuests} ท่าน)
                    </option>
                  ))}
                </select>
              </div>

              {/* Date range */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="check-in" className="flex items-center gap-1.5 text-sm font-medium text-ink mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-ink-subtle" />
                    <span>วันเช็กอิน</span>
                  </label>
                  <input
                    id="check-in"
                    type="date"
                    min={todayStr}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm tabular-nums focus:border-sage-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="check-out" className="flex items-center gap-1.5 text-sm font-medium text-ink mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-ink-subtle" />
                    <span>วันเช็กเอาต์</span>
                  </label>
                  <input
                    id="check-out"
                    type="date"
                    min={checkIn || todayStr}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm tabular-nums focus:border-sage-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Guest counter */}
              <div className="flex items-center justify-between gap-4 py-2">
                <div className="flex items-center gap-2 text-sm font-medium text-ink">
                  <Users className="w-4 h-4 text-ink-subtle" />
                  <span>จำนวนผู้เข้าพัก</span>
                  <span className="text-xs font-normal text-ink-subtle">
                    (สูงสุด {selectedHouse.maxGuests})
                  </span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="ลดจำนวนผู้เข้าพัก"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    disabled={guests <= 1}
                    className="w-9 h-9 rounded-lg border border-sage-border bg-canvas flex items-center justify-center text-ink hover:bg-sage-tint disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-display font-semibold text-base tabular-nums">
                    {guests}
                  </span>
                  <button
                    type="button"
                    aria-label="เพิ่มจำนวนผู้เข้าพัก"
                    onClick={() => setGuests((g) => Math.min(selectedHouse.maxGuests, g + 1))}
                    disabled={guests >= selectedHouse.maxGuests}
                    className="w-9 h-9 rounded-lg border border-sage-border bg-canvas flex items-center justify-center text-ink hover:bg-sage-tint disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Optional add-ons */}
              <div className="pt-2 border-t border-sage-border">
                <p className="text-sm font-medium text-ink mb-2.5">บริการเสริม (ไม่บังคับ)</p>
                <div className="space-y-2">
                  {BOOKING_ADDONS.map((addon) => {
                    const checked = selectedAddOns.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-sage-tint border-sage-primary/50'
                            : 'bg-canvas/60 border-sage-border hover:bg-sage-tint/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddOn(addon.id)}
                          className="mt-1 accent-[#3b6246] w-4 h-4 shrink-0"
                        />
                        <div className="min-w-0 flex-1 text-xs">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-medium text-ink text-[13px]">{addon.name}</span>
                            <span className="text-sage-primary font-semibold tabular-nums whitespace-nowrap shrink-0">
                              +{addon.price.toLocaleString('th-TH')} บาท
                            </span>
                          </div>
                          <p className="mt-0.5 text-ink-subtle leading-snug">{addon.unitLabel}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Guest details */}
              <div className="pt-2 border-t border-sage-border space-y-3">
                <div>
                  <label htmlFor="guest-name" className="block text-sm font-medium text-ink mb-1">
                    ชื่อ–นามสกุลผู้จอง <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    placeholder="เช่น สมชาย ใจดี"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm focus:border-sage-primary focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="guest-phone" className="block text-sm font-medium text-ink mb-1">
                      เบอร์โทรศัพท์ <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      placeholder="0812345678"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm tabular-nums focus:border-sage-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="guest-line" className="block text-sm font-medium text-ink mb-1">
                      LINE ID (ถ้ามี)
                    </label>
                    <input
                      id="guest-line"
                      type="text"
                      placeholder="@yourline"
                      value={guestLineId}
                      onChange={(e) => setGuestLineId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm focus:border-sage-primary focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="special-note" className="block text-sm font-medium text-ink mb-1">
                    หมายเหตุถึงเจ้าบ้าน
                  </label>
                  <textarea
                    id="special-note"
                    rows={2}
                    placeholder="เช่น เวลาเดินทางถึงโดยประมาณ อาหารที่แพ้ หรือสัตว์เลี้ยง"
                    value={specialNote}
                    onChange={(e) => setSpecialNote(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-sage-border bg-canvas text-ink text-sm focus:border-sage-primary focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Price summary */}
              <div className="p-4 rounded-xl bg-morning-cream/75 border border-morning-border space-y-2 text-sm">
                <div className="flex justify-between gap-2 text-ink-muted">
                  <span>
                    ค่าบ้านพัก ({nights > 0 ? nights : 0} คืน ×{' '}
                    {selectedHouse.pricePerNight.toLocaleString('th-TH')})
                  </span>
                  <span className="tabular-nums font-medium text-ink">
                    {roomSubtotal.toLocaleString('th-TH')} บาท
                  </span>
                </div>
                {computedAddOns.map((item) => (
                  <div key={item.id} className="flex justify-between gap-2 text-ink-muted text-xs">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="tabular-nums">
                      {(item.price * item.quantity).toLocaleString('th-TH')} บาท
                    </span>
                  </div>
                ))}
                <div className="flex justify-between gap-2 text-sage-primary text-xs">
                  <span>ค่าธรรมเนียมตัวกลาง (จองตรงกับเจ้าบ้าน)</span>
                  <span className="tabular-nums font-medium">0 บาท</span>
                </div>
                <div className="pt-2 border-t border-morning-border flex items-baseline justify-between gap-2">
                  <span className="font-display font-semibold text-ink">ยอดรวมสุทธิ</span>
                  <span className="font-display font-bold text-xl text-sage-primary tabular-nums">
                    {totalPrice.toLocaleString('th-TH')} บาท
                  </span>
                </div>
              </div>

              {formError && (
                <p role="alert" className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-6 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-[15px] font-medium cursor-pointer transition-colors"
              >
                ส่งคำขอจองตรงกับเจ้าบ้าน
              </button>
              <p className="text-xs text-center text-ink-subtle">
                ยังไม่หักชำระเงิน · ข้อมูลการทดลองจองจะบันทึกไว้ในหน้า &ldquo;การจองของฉัน&rdquo;
              </p>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
}
