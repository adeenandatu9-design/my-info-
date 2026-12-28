import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  Users,
  XCircle,
} from 'lucide-react';
import { BookingRecord, BookingStatus } from '../types/homestay';
import { SafeImage } from './SafeImage';

interface MyBookingsViewProps {
  bookings: BookingRecord[];
  onUpdateStatus: (id: string, status: BookingStatus) => void;
  onCopyText: (text: string, label: string) => void;
  onGoToHouses: () => void;
}

type StatusFilter = 'all' | BookingStatus;

const STATUS_META: Record<
  BookingStatus,
  { label: string; colorClass: string; Icon: typeof Clock }
> = {
  pending: {
    label: 'รอยืนยันจากเจ้าบ้าน',
    colorClass: 'bg-morning-cream border-morning-border text-ink',
    Icon: Clock,
  },
  confirmed: {
    label: 'ยืนยันการจองแล้ว',
    colorClass: 'bg-sage-tint border-sage-primary/30 text-sage-primary',
    Icon: CheckCircle2,
  },
  cancelled: {
    label: 'ยกเลิกแล้ว',
    colorClass: 'bg-canvas border-sage-border text-ink-subtle',
    Icon: XCircle,
  },
};

export function MyBookingsView({
  bookings,
  onUpdateStatus,
  onCopyText,
  onGoToHouses,
}: MyBookingsViewProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  const filteredBookings = useMemo(() => {
    if (statusFilter === 'all') return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  const counts = useMemo(
    () => ({
      all: bookings.length,
      pending: bookings.filter((b) => b.status === 'pending').length,
      confirmed: bookings.filter((b) => b.status === 'confirmed').length,
      cancelled: bookings.filter((b) => b.status === 'cancelled').length,
    }),
    [bookings]
  );

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm text-ink-subtle">ติดตามสถานะคำขอจองตรง</p>
          <h1 className="mt-2 font-display font-bold text-[30px] sm:text-[38px] leading-tight text-ink">
            การจองของฉัน
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted">
            รายการทดลองจองทั้งหมดจะถูกเก็บไว้ในเบราว์เซอร์ของคุณ
            สามารถคัดลอกรหัสการจอง ทดลองยืนยัน หรือขอยกเลิกได้จากหน้านี้
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToHouses}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-sm font-medium whitespace-nowrap cursor-pointer transition-colors self-start sm:self-auto"
        >
          <span>จองบ้านพักเพิ่ม</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Status filter tabs */}
      <div className="mt-8 flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-sage-tint w-fit">
        {(
          [
            { id: 'all', label: `ทั้งหมด (${counts.all})` },
            { id: 'pending', label: `รอยืนยัน (${counts.pending})` },
            { id: 'confirmed', label: `ยืนยันแล้ว (${counts.confirmed})` },
            { id: 'cancelled', label: `ยกเลิก (${counts.cancelled})` },
          ] as Array<{ id: StatusFilter; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setStatusFilter(tab.id)}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap tabular-nums cursor-pointer transition-colors ${
              statusFilter === tab.id
                ? 'bg-surface text-sage-primary shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Booking list or empty state */}
      <div className="mt-8 space-y-5">
        {filteredBookings.length === 0 ? (
          <div className="bg-surface rounded-2xl border border-sage-border p-10 sm:p-14 text-center">
            <Calendar className="w-10 h-10 text-sage-primary/50 mx-auto" />
            <h2 className="mt-4 font-display font-semibold text-xl text-ink">
              {bookings.length === 0
                ? 'ยังไม่มีรายการจองในขณะนี้'
                : 'ไม่พบรายการจองในสถานะนี้'}
            </h2>
            <p className="mt-2 text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
              {bookings.length === 0
                ? 'ลองเลือกวันเข้าพักบ้านพักโต้งย่าง และส่งคำขอจองตรงเพื่อดูขั้นตอนการออกรหัสการจองและการจัดการสถานะ'
                : 'ลองสลับตัวกรองสถานะด้านบนเพื่อดูรายการจองอื่นของคุณ'}
            </p>
            {bookings.length === 0 && (
              <button
                type="button"
                onClick={onGoToHouses}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-sm font-medium cursor-pointer transition-colors"
              >
                <span>ดูบ้านพักและทดลองจอง</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        ) : (
          filteredBookings.map((booking) => {
            const meta = STATUS_META[booking.status];
            const StatusIcon = meta.Icon;
            const isConfirmingCancel = confirmCancelId === booking.id;

            return (
              <article
                key={booking.id}
                className="bg-surface rounded-2xl border border-sage-border overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-3 aspect-[4/3] md:aspect-auto bg-sage-tint overflow-hidden">
                    <SafeImage
                      src={booking.houseImage}
                      alt={booking.houseName}
                      fallbackTitle={booking.houseName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="md:col-span-9 p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-sage-border">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-sm font-semibold text-ink">
                              {booking.code}
                            </span>
                            <button
                              type="button"
                              onClick={() => onCopyText(booking.code, 'คัดลอกรหัสการจองแล้ว')}
                              className="inline-flex items-center gap-1 text-xs text-sage-primary hover:text-sage-hover cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                              <span>คัดลอกรหัส</span>
                            </button>
                          </div>
                          <h2 className="mt-1 font-display font-bold text-xl text-ink">
                            {booking.houseName}
                          </h2>
                        </div>

                        <div
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap self-start sm:self-auto ${meta.colorClass}`}
                        >
                          <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>{meta.label}</span>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-xs text-ink-subtle">วันที่เข้าพัก</p>
                          <p className="mt-0.5 text-ink font-medium tabular-nums">
                            {booking.checkIn} – {booking.checkOut}
                          </p>
                          <p className="text-xs text-ink-subtle tabular-nums">
                            {booking.nights} คืน
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-ink-subtle">ผู้จองและผู้เข้าพัก</p>
                          <p className="mt-0.5 text-ink font-medium">{booking.guestName}</p>
                          <p className="text-xs text-ink-subtle inline-flex items-center gap-1 tabular-nums">
                            <Users className="w-3 h-3" />
                            <span>{booking.guests} ท่าน · {booking.guestPhone}</span>
                          </p>
                        </div>
                        <div className="sm:text-right">
                          <p className="text-xs text-ink-subtle">ยอดรวมสุทธิ (ค่าธรรมเนียม 0 บาท)</p>
                          <p className="mt-0.5 font-display font-bold text-xl text-sage-primary tabular-nums">
                            {booking.totalPrice.toLocaleString('th-TH')} บาท
                          </p>
                        </div>
                      </div>

                      {(booking.addOns.length > 0 || booking.specialNote) && (
                        <div className="mt-4 pt-3 border-t border-sage-border/70 text-xs text-ink-muted space-y-1">
                          {booking.addOns.length > 0 && (
                            <p>
                              <strong className="text-ink font-medium">บริการเสริม:</strong>{' '}
                              {booking.addOns.map((a) => `${a.name} × ${a.quantity}`).join(' · ')}
                            </p>
                          )}
                          {booking.specialNote && (
                            <p>
                              <strong className="text-ink font-medium">หมายเหตุ:</strong>{' '}
                              {booking.specialNote}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Action row */}
                    {booking.status !== 'cancelled' && (
                      <div className="pt-4 border-t border-sage-border flex flex-wrap items-center justify-end gap-2.5">
                        {isConfirmingCancel ? (
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs text-ink-muted mr-1">
                              ยืนยันการยกเลิกคำขอจองนี้หรือไม่?
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateStatus(booking.id, 'cancelled');
                                setConfirmCancelId(null);
                              }}
                              className="px-3.5 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-medium cursor-pointer transition-colors"
                            >
                              ยืนยันยกเลิก
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmCancelId(null)}
                              className="px-3.5 py-2 rounded-lg bg-canvas border border-sage-border text-ink text-xs font-medium hover:bg-sage-tint cursor-pointer transition-colors"
                            >
                              เก็บการจองไว้
                            </button>
                          </div>
                        ) : (
                          <>
                            {booking.status === 'pending' && (
                              <button
                                type="button"
                                onClick={() => onUpdateStatus(booking.id, 'confirmed')}
                                className="px-4 py-2 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-xs font-medium cursor-pointer transition-colors"
                              >
                                ทดลองยืนยันการจอง
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setConfirmCancelId(booking.id)}
                              className="px-4 py-2 rounded-lg bg-canvas hover:bg-sage-tint border border-sage-border text-ink-muted hover:text-ink text-xs font-medium cursor-pointer transition-colors"
                            >
                              ยกเลิกการจอง
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
