import { useEffect, useState } from 'react';
import { ArrowUpRight, BadgeCheck, Heart, MapPin, Truck } from 'lucide-react';
import {
  FEATURED_CATEGORIES,
  FEATURED_PRODUCTS,
  type ProductCategory,
  formatUgx,
} from '../data/ugashopData';
import ScrollReveal from './ScrollReveal';

interface FeaturedProductsSectionProps {
  onCompareProduct: (compareProductId: string) => void;
  onDownloadApk: () => void;
}

const LIKED_KEY = 'ugashop_liked_products_v1';

export default function FeaturedProductsSection({
  onCompareProduct,
  onDownloadApk,
}: FeaturedProductsSectionProps) {
  const [category, setCategory] = useState<ProductCategory>('All');
  const [likedIds, setLikedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LIKED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setLikedIds(parsed.filter((id): id is string => typeof id === 'string'));
        }
      }
    } catch {
      // ignore storage failures
    }
  }, []);

  function toggleLike(id: string) {
    setLikedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(LIKED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage failures
      }
      return next;
    });
  }

  const visibleProducts =
    category === 'All'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((item) => item.category === category);

  return (
    <section id="products" className="border-b border-ugashop-border/60 bg-transparent py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <ScrollReveal variant="text" className="max-w-xl">
            <p className="text-sm font-semibold text-ugashop-orange-dark">
              Featured Listings · UGX
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-ugashop-ink">
              Popular picks from verified shops near you.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ugashop-muted">
              Switch categories to explore everyday electronics, fashion, and groceries—or save an
              item for arrival alerts when you travel between towns.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={90}>
            <div
              className="flex flex-wrap items-center gap-1 rounded-xl bg-ugashop-variant p-1"
              role="tablist"
              aria-label="Filter featured products by category"
            >
            {FEATURED_CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    active
                      ? 'bg-ugashop-surface text-ugashop-ink shadow-sm'
                      : 'text-ugashop-muted hover:text-ugashop-ink'
                  }`}
                >
                  {item}
                </button>
              );
            })}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="image" delay={80}>
        <div
          key={category}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProducts.map((product, index) => {
            const isLiked = likedIds.includes(product.id);
            const hasDiscount =
              typeof product.oldPriceUgx === 'number' && product.oldPriceUgx > product.priceUgx;

            return (
              <article
                key={product.id}
                style={{ animationDelay: `${index * 55}ms` }}
                className="product-card-enter group flex flex-col overflow-hidden rounded-2xl border border-ugashop-border bg-ugashop-surface transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_38px_-18px_rgba(20,23,26,0.16)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ugashop-variant">
                  <img
                    src={product.image}
                    alt={product.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />

                  <button
                    type="button"
                    onClick={() => toggleLike(product.id)}
                    aria-label={isLiked ? `Remove ${product.title} from saved items` : `Save ${product.title}`}
                    aria-pressed={isLiked}
                    className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ugashop-ink shadow-sm transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugashop-orange"
                  >
                    <Heart
                      className={`h-4 w-4 transition-colors duration-150 ${
                        isLiked ? 'fill-ugashop-orange text-ugashop-orange' : 'text-ugashop-muted'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ugashop-muted">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.lowestPrice ? 'Lowest Price' : 'Verified Quote'}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ugashop-ink">
                    {product.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="font-display text-xl font-extrabold text-ugashop-orange-dark tabular-nums">
                      {formatUgx(product.priceUgx)}
                    </span>
                    {hasDiscount && product.oldPriceUgx && (
                      <span className="text-xs text-ugashop-muted line-through tabular-nums">
                        {formatUgx(product.oldPriceUgx)}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ugashop-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      {product.city} · {product.area}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-ugashop-ink">
                      {product.shopName}
                      {product.verified && (
                        <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-verified" aria-label="Verified shop" />
                      )}
                    </span>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-ugashop-border pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ugashop-muted">
                      {product.freeDelivery ? (
                        <>
                          <Truck className="h-3.5 w-3.5 text-lowest" />
                          <span className="text-lowest">Free delivery</span>
                        </>
                      ) : (
                        <span>Pickup or boda delivery</span>
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        product.compareProductId
                          ? onCompareProduct(product.compareProductId)
                          : onDownloadApk()
                      }
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-ugashop-ink transition-colors duration-150 hover:text-ugashop-orange-dark"
                    >
                      {product.compareProductId ? 'Compare prices' : 'View in app'}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        </ScrollReveal>

        <ScrollReveal variant="fade" delay={120}>
          <p className="mt-6 text-xs text-ugashop-muted">
            {likedIds.length > 0
              ? `${likedIds.length} item${likedIds.length === 1 ? '' : 's'} saved in this browser for sample preview.`
              : 'Tap the heart on any item to preview saving listings for travel arrival alerts.'}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
