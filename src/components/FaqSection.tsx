import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/studioData';
import { buildWhatsAppUrl } from '../utils/quoteCalculator';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const quickQuestionUrl = buildWhatsAppUrl(
    'Hello Nola & Bloom! I have a quick question before locking in a Bulawayo booking date.'
  );

  return (
    <section id="faq" className="scroll-mt-24 bg-[#F8F6F4] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 5 cols: Sticky Intro + Direct Studio Contact Card */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#1B1417] sm:text-4xl">
              Practical answers before you book
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6A5D62]">
              Deposits, Bulawayo weather backup plans, garden venue clearance, and how setup timing works.
            </p>

            <div className="mt-8 rounded-2xl border border-[#E5DDD8] bg-white p-6">
              <p className="text-sm font-semibold text-[#1B1417]">
                Planning around a specific venue or dietary request?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6A5D62]">
                Message our Suburbs studio directly on WhatsApp—we typically reply within 30 minutes between 08:00 and 19:00.
              </p>
              <a
                href={quickQuestionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#1B1417] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#C83E6B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right 7 cols: Accordion Stack */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#EAE4E0] rounded-2xl border border-[#E5DDD8] bg-white">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F8F6F4]/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C83E6B]"
                    >
                      <span className="text-base font-semibold text-[#1B1417]">
                        {item.question}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? 'bg-[#FBF0F3] text-[#C83E6B]'
                            : 'bg-[#F8F6F4] text-[#6A5D62]'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="px-6 pr-12 pb-6 text-sm leading-relaxed text-[#6A5D62]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
