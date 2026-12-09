import React from 'react';

interface MarqueeDividerProps {
  items?: string[];
}

const DEFAULT_ITEMS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Data Science',
  'BCA Graduate',
  'Predictive Modeling',
  'Full-Stack Systems',
];

export const MarqueeDivider: React.FC<MarqueeDividerProps> = ({ items = DEFAULT_ITEMS }) => {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-y border-[#1C1C22] bg-[#08080A] py-3 select-none"
    >
      <div className="animate-marquee flex items-center">
        {repeated.map((label, idx) => (
          <div key={idx} className="flex items-center shrink-0">
            <span className="font-display text-sm md:text-base font-medium tracking-wide text-[#A1A1AA] px-6 whitespace-nowrap">
              {label}
            </span>
            <span className="text-[#F2B705]/60 text-xs">·</span>
          </div>
        ))}
      </div>
    </div>
  );
};
