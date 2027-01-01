import { useState } from 'react';
import { Check } from 'lucide-react';
import { APP_SCREENS } from '../data/ugashopData';
import PhonePreview from './PhonePreview';
import ScrollParallax from './ScrollParallax';
import ScrollReveal from './ScrollReveal';

export default function AppScreensSection() {
  const [activeId, setActiveId] = useState(APP_SCREENS[0].id);
  const current = APP_SCREENS.find((screen) => screen.id === activeId) ?? APP_SCREENS[0];

  return (
    <section id="screens" className="border-b border-ugashop-border/60 bg-transparent py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <ScrollReveal variant="text" className="max-w-xl">
            <p className="text-sm font-semibold text-ugashop-orange-dark">
              03. Inside the Ugashop App
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-ugashop-ink">
              Designed for quick browsing on every screen size.
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={80}>
            <div
              className="flex flex-wrap items-center gap-1 rounded-xl bg-ugashop-variant p-1"
              role="tablist"
              aria-label="Ugashop app screens"
            >
              {APP_SCREENS.map((screen) => {
                const isActive = screen.id === activeId;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(screen.id)}
                    className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                      isActive
                        ? 'bg-ugashop-surface text-ugashop-ink shadow-sm'
                        : 'text-ugashop-muted hover:text-ugashop-ink'
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-12 rounded-3xl border border-ugashop-border bg-white/92 p-6 shadow-sm backdrop-blur-sm sm:p-10 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <ScrollParallax speed={-24} className="w-full max-w-[290px]">
              <ScrollReveal variant="image" delay={60}>
                <PhonePreview
                  key={current.id}
                  src={current.image}
                  alt={current.alt}
                  cropMode={current.cropMode}
                  className="product-card-enter"
                />
              </ScrollReveal>
            </ScrollParallax>
          </div>

          <ScrollReveal variant="right" delay={120} className="flex flex-col lg:col-span-7">
            <div key={current.id} className="product-card-enter">
              <p className="text-xs font-semibold text-ugashop-orange-dark">
                {current.label} · Android Preview
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ugashop-ink sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ugashop-muted">
                {current.summary}
              </p>

              <ul className="mt-8 divide-y divide-ugashop-border border-y border-ugashop-border">
                {current.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 py-3.5 text-sm text-ugashop-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lowest" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs text-ugashop-muted">
                Note: Screenshots reflect the actual Ugashop Android UI design from the repository.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
