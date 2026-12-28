/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { HousesBookingView } from './components/HousesBookingView';
import { MyBookingsView } from './components/MyBookingsView';
import { Navbar } from './components/Navbar';
import { PRD_MARKDOWN } from './data/homestayData';
import {
  BookingRecord,
  BookingStatus,
  InquiryRecord,
  NavTab,
} from './types/homestay';

const BOOKINGS_KEY = 'tongyang_bookings_v1';
const INQUIRIES_KEY = 'tongyang_inquiries_v1';

function readStorageArray<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [preselectedHouseId, setPreselectedHouseId] = useState<string | undefined>(undefined);
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    readStorageArray<BookingRecord>(BOOKINGS_KEY)
  );
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() =>
    readStorageArray<InquiryRecord>(INQUIRIES_KEY)
  );
  const [prdCopied, setPrdCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiries]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const copyToClipboard = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
        return true;
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) showToast(label);
        return ok;
      }
    },
    [showToast]
  );

  const handleCopyPrd = useCallback(async () => {
    const ok = await copyToClipboard(PRD_MARKDOWN, 'คัดลอก PRD (Markdown) แล้ว');
    if (ok) {
      setPrdCopied(true);
      window.setTimeout(() => setPrdCopied(false), 2200);
    }
  }, [copyToClipboard]);

  const handleDownloadPrd = useCallback(() => {
    const blob = new Blob([PRD_MARKDOWN], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'tongyang-homestay-prd.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('ดาวน์โหลดไฟล์ tongyang-homestay-prd.md แล้ว');
  }, [showToast]);

  const handleSelectTab = useCallback((tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBookHouse = useCallback((houseId: string) => {
    setPreselectedHouseId(houseId);
    setActiveTab('houses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCreateBooking = useCallback(
    (booking: BookingRecord) => {
      setBookings((prev) => [booking, ...prev]);
      showToast(`บันทึกคำขอจอง ${booking.code} เรียบร้อย`);
    },
    [showToast]
  );

  const handleUpdateBookingStatus = useCallback(
    (id: string, status: BookingStatus) => {
      setBookings((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      if (status === 'confirmed') showToast('จำลองการยืนยันการจองแล้ว');
      if (status === 'cancelled') showToast('ยกเลิกรายการจองเรียบร้อย');
    },
    [showToast]
  );

  const handleCreateInquiry = useCallback(
    (inquiry: InquiryRecord) => {
      setInquiries((prev) => [inquiry, ...prev]);
      showToast('ส่งข้อความถึงเจ้าบ้านเรียบร้อย');
    },
    [showToast]
  );

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onDownloadPrd={handleDownloadPrd}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            onSelectTab={handleSelectTab}
            onBookHouse={handleBookHouse}
            onCopyPrd={handleCopyPrd}
            onDownloadPrd={handleDownloadPrd}
            prdCopied={prdCopied}
          />
        )}

        {activeTab === 'houses' && (
          <HousesBookingView
            initialHouseId={preselectedHouseId}
            onCreateBooking={handleCreateBooking}
            onGoToBookings={() => handleSelectTab('bookings')}
            onCopyText={(text, label) => {
              void copyToClipboard(text, label);
            }}
          />
        )}

        {activeTab === 'bookings' && (
          <MyBookingsView
            bookings={bookings}
            onUpdateStatus={handleUpdateBookingStatus}
            onCopyText={(text, label) => {
              void copyToClipboard(text, label);
            }}
            onGoToHouses={() => handleSelectTab('houses')}
          />
        )}

        {activeTab === 'contact' && (
          <ContactView
            inquiries={inquiries}
            onCreateInquiry={handleCreateInquiry}
            onCopyText={(text, label) => {
              void copyToClipboard(text, label);
            }}
          />
        )}
      </main>

      <Footer onSelectTab={handleSelectTab} onDownloadPrd={handleDownloadPrd} />

      {/* Subtle non-blocking confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sage-deep text-white text-sm font-medium shadow-lg whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-morning-cream shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
