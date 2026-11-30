'use client';

import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {FaqItem} from '../data/businessInfo';

interface FaqAccordionProps {
  items: FaqItem[];
  dark?: boolean;
}

export default function FaqAccordion({items, dark = false}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div
      className={`border-t divide-y ${
        dark
          ? 'border-white/15 divide-white/15'
          : 'border-[#141820]/15 divide-[#141820]/15'
      }`}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-4 sm:py-5">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 text-left cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E69F00]"
            >
              <span
                className={`font-display text-base sm:text-lg font-semibold ${
                  dark ? 'text-white' : 'text-[#141820]'
                }`}
              >
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-150 ${
                  dark ? 'text-[#E69F00]' : 'text-[#1B3B6F]'
                } ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {isOpen && (
              <p
                className={`mt-3 text-sm sm:text-[15px] leading-[1.65] max-w-2xl ${
                  dark ? 'text-[#B8C2D1]' : 'text-[#141820]/75'
                }`}
              >
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
