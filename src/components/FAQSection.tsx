'use client';

import { useState } from "react";

const faqs = [
  {
    q: "What is the difference between price and value?",
    a: "Price refers to the in-game currency cost (Belis or Robux) of a fruit from the Blox Fruit Dealer. Value refers to its trading worth within the community — what other players are willing to trade for it. A fruit can have a low price but high trade value if it is rare or in high demand.",
  },
  {
    q: "What's the difference between perm values and physical values?",
    a: "Permanent (perm) fruits are purchased with Robux and never expire when eaten. Physical fruits are found in-game and are consumed on use. Perm values are typically higher because they represent a permanent unlock, while physical fruit values fluctuate based on supply from grinding and stock rotations.",
  },
  {
    q: 'What does "Trend" mean?',
    a: "Trend shows how a fruit's value has changed recently. Upward trend means the value is rising (often due to reworks, buffs, or increased demand). Downward trend means falling value (nerfs, supply increase, or reduced demand). Stable means little to no change.",
  },
  {
    q: "How does demand affect value and trading?",
    a: "Demand is the biggest factor in trade value. A fruit with high demand can trade for more than its listed value because multiple buyers compete for it. Low-demand fruits often trade below value or require overpays. Demand shifts with game updates, tier lists, and content creator opinions.",
  },
  {
    q: "Why do some fruits have the same value but different demands?",
    a: "Two fruits can share the same estimated value but have different demand ratings because value is a rough benchmark while demand reflects real trading activity. A fruit that is harder to find in trades (even at the same value tier) will have higher demand. Utility in PvP, grinding, or raids also affects demand independently of value.",
  },
  {
    q: "How do I report a bug?",
    a: "If you find incorrect values, broken features, or any bug, please report it on our Discord server or open an issue on our GitHub repository. Include screenshots if possible and mention which fruit or item has incorrect data. We review and update values regularly based on community reports.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="px-6 pb-16 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">FAQ</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-gray-500">Everything you need to know about Blox Fruits trading values.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#0e121b]/60 transition hover:border-white/20"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
                aria-controls={`faqsection-panel-${i}`}
                id={`faqsection-trigger-${i}`}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="pr-4 text-sm font-medium text-gray-200">{faq.q}</span>
                <svg
                  className={`h-4 w-4 flex-shrink-0 text-gray-500 transition ${openIndex === i ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div id={`faqsection-panel-${i}`} role="region" aria-labelledby={`faqsection-trigger-${i}`} className="border-t border-white/[0.06] px-6 py-4">
                  <p className="text-sm leading-relaxed text-gray-400">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
