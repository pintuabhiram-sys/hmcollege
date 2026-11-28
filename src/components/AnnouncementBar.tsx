import React, { useState } from 'react';
import { Bell, Pause, Play, ArrowRight } from 'lucide-react';

export interface AnnouncementItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  onSelect: () => void;
}

interface AnnouncementBarProps {
  items: AnnouncementItem[];
  onViewAll: () => void;
}

export default function AnnouncementBar({ items, onViewAll }: AnnouncementBarProps) {
  const [isPaused, setIsPaused] = useState(false);

  if (items.length === 0) return null;

  const renderGroup = (isClone: boolean) => (
    <div
      className="flex items-center shrink-0"
      aria-hidden={isClone ? 'true' : undefined}
    >
      {items.map((item) => (
        <div key={`${isClone ? 'clone' : 'main'}-${item.id}`} className="flex items-center shrink-0">
          <button
            type="button"
            tabIndex={isClone ? -1 : 0}
            onClick={item.onSelect}
            className="group inline-flex items-center gap-2 px-4 py-2 bg-transparent border-0 text-left text-white cursor-pointer whitespace-nowrap hover:text-[#f5c86c] transition-colors focus-visible:outline-offset-[-3px]"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#f5c86c]">
              {item.tag}
            </span>
            <span className="text-white/40" aria-hidden="true">
              /
            </span>
            <span className="text-[13px] sm:text-[13.5px] font-semibold text-white group-hover:text-[#f5c86c] transition-colors">
              {item.title}:
            </span>
            <span className="text-[13px] sm:text-[13.5px] font-normal text-gray-200 group-hover:text-white transition-colors">
              {item.summary}
            </span>
          </button>
          <span className="text-[#f5c86c]/60 text-xs select-none px-1" aria-hidden="true">
            •
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Campus announcements and latest news"
      className="announcement-bar w-full bg-[#0d3d31] text-white border-b border-[#092b22] overflow-hidden"
    >
      <div className="flex items-stretch h-[42px] w-full">
        {/* News Label */}
        <div className="bg-[#e0502d] text-white px-3.5 sm:px-5 flex items-center gap-2 shrink-0">
          <Bell className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span
            className="text-[11.5px] sm:text-xs font-bold uppercase tracking-[0.06em] whitespace-nowrap"
            style={{ fontFamily: '"Bricolage Grotesque", Figtree, sans-serif' }}
          >
            Announcements
          </span>
        </div>

        {/* Scrolling News Ticker */}
        <div className="flex-1 min-w-0 overflow-hidden flex items-center">
          <div className={`announcement-marquee-track ${isPaused ? 'is-paused' : ''}`}>
            {renderGroup(false)}
            {renderGroup(true)}
          </div>
        </div>

        {/* Controls */}
        <div className="bg-[#092b22] px-2.5 sm:px-4 flex items-center gap-2 shrink-0 border-l border-white/15">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume announcements ticker' : 'Pause announcements ticker'}
            aria-pressed={isPaused}
            title={isPaused ? 'Resume news ticker' : 'Pause news ticker'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 text-white border-0 cursor-pointer transition-colors"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onViewAll}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-transparent hover:bg-white/10 text-[#f5c86c] hover:text-white text-xs font-semibold border-0 cursor-pointer whitespace-nowrap transition-colors"
          >
            <span>All Notices</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
