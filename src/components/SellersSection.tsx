import { useState } from 'react';
import { ArrowRight, Store } from 'lucide-react';
import { ASSETS, SELLER_STEPS } from '../data/ugashopData';
import PhonePreview from './PhonePreview';
import ScrollParallax from './ScrollParallax';
import ScrollReveal from './ScrollReveal';

interface SellersSectionProps {
  onOpenAccess: (role: 'buyer' | 'seller') => void;
}

export default function SellersSection({ onOpenAccess }: SellersSectionProps) {
  const [bannerFailed, setBannerFailed] = useState(false);

  return (
    <section id="sellers" className="border-b border-ugashop-border/60 bg-transparent py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal variant="image">
          <div className="relative overflow-hidden rounded-3xl bg-ugashop-ink">
            {bannerFailed ? (
              <div className="flex h-64 items-center justify-center bg-gradient-to-br from-[#23272c] to-ugashop-ink text-white/70 sm:h-80">
                <Store className="h-12 w-12" />
              </div>
            ) : (
              <ScrollParallax speed={22}>
                <img
                  src={ASSETS.kampalaShopPhoto}
                  alt="Shopkeeper handing a wrapped order to a customer inside a bright electronics shop in Kampala"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerFailed(true)}
                  className="h-64 w-full scale-110 object-cover object-center sm:h-80 lg:h-[360px]"
                />
              </ScrollParallax>
            )}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <ScrollReveal variant="text" delay={120}>
                <p className="text-xs font-semibold text-ugashop-orange-light">
                  For Ugandan Shop Owners
                </p>
                <h2 className="mt-2 max-w-2xl font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold leading-tight text-white">
                  Reach ready buyers in your town without paying for a storefront billboard.
                </h2>
              </ScrollReveal>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ScrollReveal variant="text">
              <p className="text-sm font-semibold text-ugashop-orange-dark">
                04. Verified Seller Onboarding
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ugashop-ink sm:text-3xl">
                Four clear steps from sign-up to verified shop.
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ugashop-muted">
                Every Ugashop seller completes identity and payout matching so genuine shop owners
                stand out with a blue verification badge and buyers know who they are paying.
              </p>
            </ScrollReveal>

            <ol className="mt-8 divide-y divide-ugashop-border border-y border-ugashop-border">
              {SELLER_STEPS.map((step, index) => (
                <li key={step.number}>
                  <ScrollReveal variant="left" delay={index * 65} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                    <span className="font-display text-sm font-bold text-ugashop-orange-dark tabular-nums sm:col-span-2">
                      {step.number}.
                    </span>
                    <div className="sm:col-span-10">
                      <h4 className="font-display text-base font-bold text-ugashop-ink">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-ugashop-muted">
                        {step.description}
                      </p>
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ol>

            <ScrollReveal variant="text" delay={140}>
              <button
                type="button"
                onClick={() => onOpenAccess('seller')}
                className="mt-8 inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-ugashop-ink px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-ugashop-orange-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugashop-ink"
              >
                Apply as a Verified Seller
                <ArrowRight className="h-4 w-4" />
              </button>
            </ScrollReveal>
          </div>

          <div className="flex flex-col items-center lg:col-span-5 lg:items-end">
            <ScrollParallax speed={-28} className="w-full max-w-[300px]">
              <ScrollReveal variant="image" delay={120}>
                <PhonePreview
                  src={ASSETS.sellerScreen}
                  alt="Ugashop Become a Seller screen showing Kikuubo map pin, National ID scan, and MTN MoMo name matching"
                  cropMode="full-phone"
                />
              </ScrollReveal>
            </ScrollParallax>
            <ScrollReveal variant="fade" delay={180}>
              <p className="mt-4 max-w-[300px] text-center text-xs leading-relaxed text-ugashop-muted lg:text-right">
                Real Become a Seller verification screen with live GPS pin, National ID name check, and Mobile Money match.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
