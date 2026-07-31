'use client';

import { useState } from "react";

const faqItems = [
  {
    q: "How are the values calculated?",
    a: "Our values are calculated using a blend of real-world trade data collected from our Discord community, in-game market monitoring, and demand analysis from veteran traders.",
  },
  {
    q: 'What does "WFL" mean?',
    a: 'WFL stands for Win, Fair, or Loss. It is a standard community term used to evaluate the fairness of a completed trade.',
  },
  {
    q: "Is this site official?",
    a: "BloxFruitsWorth is a fan-made project and is not affiliated with the official Blox Fruits development team or Roblox.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full px-6 lg:px-8 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-headline-lg text-on-surface mb-10 sm:mb-12 text-center">Frequently Asked</h2>
        <div className="space-y-4">
          {faqItems.map((item, i) => (
            <div key={i} className="group bg-white/5 rounded-2xl overflow-hidden border border-white/5 transition-colors hover:bg-white/[0.07]">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-panel-${i}`}
                id={`faq-trigger-${i}`}
                className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer min-h-11"
              >
                <span className="text-body-md sm:text-body-lg text-on-surface">{item.q}</span>
                <span
                  className={`material-symbols-outlined transition-transform duration-300 text-on-surface-variant shrink-0 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              {openIndex === i && (
                <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-trigger-${i}`} className="px-5 sm:px-6 pb-5 sm:pb-6 text-on-surface-variant text-body-md animate-fade-in">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
