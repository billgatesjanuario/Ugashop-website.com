import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/ugashopData';
import PhonePreview from './PhonePreview';
import ScrollParallax from './ScrollParallax';
import ScrollReveal from './ScrollReveal';

interface HeroSectionProps {
  onDownloadApk: () => void;
  onOpenAccess: (role: 'buyer' | 'seller') => void;
}

const KEY_HIGHLIGHTS = [
  {
    value: '100% UGX',
    label: 'Transparent local pricing with no conversion guesswork',
  },
  {
    value: '4 Steps',
    label: 'Physical pin, National ID, and payout name verification',
  },
  {
    value: 'MoMo & Airtel',
    label: 'Built for MTN MoMo, Airtel Money, or cash on pickup',
  },
  {
    value: 'Voice & WhatsApp',
    label: 'Negotiate directly with real shops across Uganda',
  },
];

export default function HeroSection({ onDownloadApk, onOpenAccess }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-ugashop-border/60 bg-transparent">
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <ScrollReveal variant="text" delay={0}>
              <p className="mb-4 text-sm font-medium text-ugashop-orange-dark">
                Ugashop · Uganda Online Marketplace
              </p>
            </ScrollReveal>

            <ScrollReveal variant="text" delay={70}>
              <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-extrabold leading-[1.06] tracking-tight text-ugashop-ink">
                Compare real shop prices across Uganda before you buy.
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="text" delay={140}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ugashop-muted sm:text-lg">
                Find the lowest verified price in Kikuubo, Ntinda, Jinja, Gulu, Mbale, or Mbarara.
                Message sellers with voice notes or WhatsApp, and check out with MTN MoMo or Airtel
                Money.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="text" delay={210}>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onDownloadApk}
                  className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-ugashop-orange px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-ugashop-orange-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugashop-orange"
                >
                  Get the Android App
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenAccess('seller')}
                  className="inline-flex min-h-[44px] items-center whitespace-nowrap text-sm font-semibold text-ugashop-ink underline decoration-ugashop-border decoration-2 underline-offset-8 transition-colors duration-150 hover:text-ugashop-orange-dark hover:decoration-ugashop-orange"
                >
                  Register your shop
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade" delay={270}>
              <p className="mt-6 text-xs text-ugashop-muted">
                Free guest browsing · National ID verified shops · Arrival alerts for travelers
              </p>
            </ScrollReveal>
          </div>

          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <ScrollParallax speed={-30} className="w-full max-w-[300px] sm:max-w-[320px]">
              <ScrollReveal variant="image" delay={120}>
                <PhonePreview
                  src={ASSETS.homeScreen}
                  alt="Ugashop home screen displaying Kampala location selector, categories, and Lowest Price Picks"
                  cropMode="framed"
                />
              </ScrollReveal>
            </ScrollParallax>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-ugashop-border pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {KEY_HIGHLIGHTS.map((item, idx) => (
            <ScrollReveal key={item.value} variant="text" delay={idx * 65}>
              <div className="flex flex-col gap-1.5">
                <span className="font-display text-lg font-bold tracking-tight text-ugashop-ink tabular-nums">
                  {item.value}
                </span>
                <p className="text-sm leading-snug text-ugashop-muted">{item.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
