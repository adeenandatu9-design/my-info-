import { HOST_INFO } from '../data/homestayData';
import { NavTab } from '../types/homestay';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
  onDownloadPrd: () => void;
}

export function Footer({ onSelectTab, onDownloadPrd }: FooterProps) {
  return (
    <footer className="border-t border-sage-border bg-surface mt-20">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="max-w-sm">
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              className="font-display font-bold text-xl text-ink hover:text-sage-primary transition-colors cursor-pointer"
            >
              {HOST_INFO.brandName}
            </button>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {HOST_INFO.location}
            </p>
            <p className="mt-2 text-sm text-ink-subtle tabular-nums">
              โทร {HOST_INFO.phone} · LINE {HOST_INFO.lineId}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm font-medium text-ink-muted">
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              className="hover:text-sage-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              หน้าหลัก
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('houses')}
              className="hover:text-sage-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              บ้านพักและจอง
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('bookings')}
              className="hover:text-sage-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              การจองของฉัน
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('contact')}
              className="hover:text-sage-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              ช่องทางติดต่อ
            </button>
            <button
              type="button"
              onClick={onDownloadPrd}
              className="hover:text-sage-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              ดาวน์โหลด PRD
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-sage-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-subtle">
          <p>© 2026 โต้งย่างโฮมสเตย์ · เอกสารวางแผนและต้นแบบเว็บไซต์จองตรง</p>
          <p>โทนสีเขียวอ่อนเซจผสานเหลืองแสงเช้านวล</p>
        </div>
      </div>
    </footer>
  );
}
