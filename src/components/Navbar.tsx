import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NavTab } from '../types/homestay';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onDownloadPrd: () => void;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string }> = [
  { id: 'home', label: 'หน้าหลัก' },
  { id: 'houses', label: 'บ้านพักและจอง' },
  { id: 'bookings', label: 'การจองของฉัน' },
  { id: 'contact', label: 'ช่องทางติดต่อ' },
];

export function Navbar({ activeTab, onSelectTab, onDownloadPrd }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-sage-border">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display font-bold text-[19px] sm:text-[21px] tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer hover:text-sage-primary transition-colors"
        >
          โต้งย่างโฮมสเตย์
        </button>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-sage-primary font-semibold'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-sage-primary rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onDownloadPrd}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>ดาวน์โหลด PRD</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-ink hover:bg-sage-tint cursor-pointer transition-colors shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-sage-border bg-surface px-5 py-4">
          <nav aria-label="เมนูมือถือ" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-[15px] font-medium cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-sage-tint text-sage-primary font-semibold'
                      : 'text-ink-muted hover:bg-canvas hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-3 mt-2 border-t border-sage-border">
              <button
                type="button"
                onClick={() => {
                  onDownloadPrd();
                  setMobileOpen(false);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sage-primary hover:bg-sage-hover text-white text-[14px] font-medium cursor-pointer transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>ดาวน์โหลด PRD</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
