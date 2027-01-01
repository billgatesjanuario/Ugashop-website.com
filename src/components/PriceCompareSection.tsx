import { useMemo, useState } from 'react';
import { BadgeCheck, MapPin, Truck } from 'lucide-react';
import {
  ASSETS,
  COMPARE_PRODUCTS,
  TOWN_FILTERS,
  formatUgx,
} from '../data/ugashopData';
import PhonePreview from './PhonePreview';
import ScrollParallax from './ScrollParallax';
import ScrollReveal from './ScrollReveal';

interface PriceCompareSectionProps {
  activeProductId?: string;
  onProductChange?: (productId: string) => void;
}

export default function PriceCompareSection({
  activeProductId,
  onProductChange,
}: PriceCompareSectionProps) {
  const [internalProductId, setInternalProductId] = useState(COMPARE_PRODUCTS[0].id);
  const selectedProductId = activeProductId ?? internalProductId;
  const setSelectedProductId = (id: string) => {
    setInternalProductId(id);
    onProductChange?.(id);
  };
  const [selectedTown, setSelectedTown] = useState<(typeof TOWN_FILTERS)[number]>('All Towns');

  const product = useMemo(
    () => COMPARE_PRODUCTS.find((item) => item.id === selectedProductId) ?? COMPARE_PRODUCTS[0],
    [selectedProductId],
  );

  const visibleQuotes = useMemo(() => {
    const filtered =
      selectedTown === 'All Towns'
        ? product.quotes
        : product.quotes.filter((quote) => quote.city === selectedTown);
    return [...filtered].sort((a, b) => a.priceUgx - b.priceUgx);
  }, [product, selectedTown]);

  const lowestQuote = visibleQuotes[0];
  const highestQuote = visibleQuotes[visibleQuotes.length - 1];
  const savingsUgx =
    lowestQuote && highestQuote && visibleQuotes.length > 1
      ? highestQuote.priceUgx - lowestQuote.priceUgx
      : 0;

  return (
    <section id="compare" className="border-b border-ugashop-border/60 bg-transparent py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal variant="text" className="max-w-2xl">
          <p className="text-sm font-semibold text-ugashop-orange-dark">
            01. Cross-City Price Comparison
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-ugashop-ink">
            See the lowest verified price before you step into a shop.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ugashop-muted">
            Ugashop groups identical products across Ugandan towns and markets so you can compare
            real UGX prices side by side, check delivery terms, and buy from the best verified shop.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <ScrollReveal variant="left" delay={80} className="rounded-2xl border border-ugashop-border bg-white/92 p-5 shadow-sm backdrop-blur-sm sm:p-6 lg:col-span-8">
            <div className="flex flex-col gap-4 border-b border-ugashop-border pb-5">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sample products">
                {COMPARE_PRODUCTS.map((item) => {
                  const active = item.id === selectedProductId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedProductId(item.id);
                        setSelectedTown('All Towns');
                      }}
                      className={`min-h-[40px] whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                        active
                          ? 'bg-ugashop-ink text-white'
                          : 'bg-ugashop-surface text-ugashop-muted hover:text-ugashop-ink'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-ugashop-muted">
                  {product.category} · {product.specs}
                </p>

                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-ugashop-variant p-1">
                  {TOWN_FILTERS.map((town) => {
                    const active = selectedTown === town;
                    return (
                      <button
                        key={town}
                        type="button"
                        onClick={() => setSelectedTown(town)}
                        className={`min-h-[34px] whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition-colors duration-150 ${
                          active
                            ? 'bg-ugashop-orange text-white'
                            : 'text-ugashop-muted hover:text-ugashop-ink'
                        }`}
                      >
                        {town}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="divide-y divide-ugashop-border">
              {visibleQuotes.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm font-medium text-ugashop-ink">
                    No sample quotes listed in {selectedTown} for this item yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedTown('All Towns')}
                    className="mt-3 text-sm font-semibold text-ugashop-orange-dark underline underline-offset-4"
                  >
                    Show all Ugandan towns
                  </button>
                </div>
              ) : (
                visibleQuotes.map((quote, index) => {
                  const isLowest = index === 0;
                  return (
                    <div
                      key={quote.id}
                      className={`flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between ${
                        isLowest ? 'bg-lowest-bg/45 -mx-2 rounded-xl px-3 sm:-mx-3 sm:px-4' : ''
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-base font-bold text-ugashop-ink">
                            {quote.shopName}
                          </span>
                          {quote.verified && (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-sky-700">
                              <BadgeCheck className="h-4 w-4 text-verified" />
                              Verified
                            </span>
                          )}
                          {isLowest && (
                            <span className="text-xs font-bold text-lowest">
                              Lowest Price
                            </span>
                          )}
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ugashop-muted">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {quote.city} · {quote.area}
                          </span>
                          <span>{quote.condition}</span>
                          {quote.freeDelivery && (
                            <span className="inline-flex items-center gap-1 font-medium text-ugashop-ink">
                              <Truck className="h-3.5 w-3.5 text-lowest" />
                              Free delivery
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0 sm:text-right">
                        <p
                          className={`font-display text-lg font-extrabold tabular-nums ${
                            isLowest ? 'text-ugashop-orange-dark' : 'text-ugashop-ink'
                          }`}
                        >
                          {formatUgx(quote.priceUgx)}
                        </p>
                        {!isLowest && lowestQuote && (
                          <p className="text-xs text-ugashop-muted tabular-nums">
                            +{formatUgx(quote.priceUgx - lowestQuote.priceUgx)} more
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {savingsUgx > 0 && lowestQuote && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ugashop-border pt-4 text-sm">
                <span className="text-ugashop-muted">
                  Comparing {visibleQuotes.length} sample shop listings for {product.name}
                </span>
                <span className="font-semibold text-lowest tabular-nums">
                  Save up to {formatUgx(savingsUgx)} at {lowestQuote.area}
                </span>
              </div>
            )}

            <p className="mt-3 text-xs text-ugashop-muted">
              Illustrative comparison preview based on sample listings shown inside the Ugashop app design.
            </p>
          </ScrollReveal>

          <div className="flex flex-col items-center lg:col-span-4">
            <ScrollParallax speed={-28} className="w-full max-w-[270px]">
              <ScrollReveal variant="image" delay={140}>
                <PhonePreview
                  src={ASSETS.searchScreen}
                  alt="Ugashop search screen sorting smartphone prices low to high across Kampala and Jinja"
                  cropMode="framed"
                />
              </ScrollReveal>
            </ScrollParallax>
            <ScrollReveal variant="fade" delay={200}>
              <p className="mt-4 max-w-[270px] text-center text-xs leading-relaxed text-ugashop-muted">
                Actual Search &amp; Compare screen from the Ugashop Android app with live town filters and lowest-price sorting.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
