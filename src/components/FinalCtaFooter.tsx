import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/quoteCalculator';

export default function FinalCtaFooter() {
  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Hello Nola & Bloom! I would like to inquire about styling an upcoming gathering in Bulawayo.'
  );

  return (
    <div>
      {/* Editorial Final CTA */}
      <section className="bg-[#3B0D1E] py-20 text-[#F8F6F4] sm:py-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Ready to style your next{' '}
            <span className="inline-block pl-0.5 font-serif text-[1.12em] font-normal italic text-[#F2B5C7]">
              moment?
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E7D4DB]">
            Lock in a date in two minutes or send us your inspiration board directly on WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#FBF0F3] px-7 py-3 text-sm font-semibold text-[#3B0D1E] whitespace-nowrap transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B5C7]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Start WhatsApp Chat</span>
            </a>

            <a
              href="#quote-builder"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full border border-[#F2B5C7]/40 px-7 py-3 text-sm font-medium text-[#F8F6F4] whitespace-nowrap transition-colors duration-150 hover:border-[#F2B5C7] hover:bg-[#4C1328] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B5C7]"
            >
              Back to Estimator
            </a>
          </div>
        </div>
      </section>

      {/* Clean Single-Row Footer */}
      <footer className="border-t border-[#5A1B33] bg-[#2C0916] text-[#DECBD2]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-7 text-xs sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-white">Nola &amp; Bloom</span>
            <span aria-hidden="true" className="text-[#8E4A62]">·</span>
            <span>Suburbs, Bulawayo, Zimbabwe</span>
            <span aria-hidden="true" className="text-[#8E4A62]">·</span>
            <span>Mon–Sun, 08:00–19:00</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="#services"
              className="transition-colors hover:text-white"
            >
              Services
            </a>
            <a
              href="#quote-builder"
              className="transition-colors hover:text-white"
            >
              Estimator
            </a>
            <a
              href="#lookbook"
              className="transition-colors hover:text-white"
            >
              Lookbook
            </a>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              WhatsApp
            </a>
            <span aria-hidden="true" className="hidden text-[#6E2942] sm:inline">
              |
            </span>
            <span>© 2026 Nola &amp; Bloom</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
