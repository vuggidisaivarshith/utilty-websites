import React, { useState, useId } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  children,
  defaultOpen = false
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="border border-[#E9E7DF] dark:border-[#273541] rounded-[10px] bg-white dark:bg-[#1A242D] overflow-hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-3 text-left flex items-center justify-between text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2]/60 dark:hover:bg-[#121A21]/60 transition-colors motion-standard min-h-[44px]"
      >
        <span>{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#52616B] transition-transform motion-medium ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div
          id={panelId}
          className="px-4 pb-4 pt-1 text-xs sm:text-sm text-[#52616B] dark:text-[#94A3B8] border-t border-[#E9E7DF] dark:border-[#273541]"
        >
          {children}
        </div>
      )}
    </div>
  );
};

interface TabsProps {
  tabs: Array<{ id: string; label: string }>;
  activeId: string;
  onChange: (id: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeId, onChange }) => {
  return (
    <div
      role="tablist"
      className="inline-flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-[10px] border border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm font-semibold"
    >
      {tabs.map((tab) => {
        const selected = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={`px-3.5 py-2 rounded-[8px] transition-colors motion-standard min-h-[38px] ${
              selected
                ? 'bg-[#347568] text-white shadow-subtle'
                : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A] dark:hover:text-[#F2F4F7]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
