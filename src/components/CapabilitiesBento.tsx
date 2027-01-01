import { BellRing, MapPin, MessageCircle, Mic, ShieldCheck } from 'lucide-react';
import { ASSETS } from '../data/ugashopData';
import PhonePreview from './PhonePreview';
import ScrollParallax from './ScrollParallax';
import ScrollReveal from './ScrollReveal';

function MtnBadge() {
  return (
    <svg
      viewBox="0 0 64 40"
      className="h-9 w-14 shrink-0"
      role="img"
      aria-label="MTN MoMo"
    >
      <rect width="64" height="40" rx="8" fill="#FFCB05" />
      <ellipse
        cx="32"
        cy="17"
        rx="22"
        ry="9"
        fill="none"
        stroke="#004F71"
        strokeWidth="2.4"
      />
      <text
        x="32"
        y="21"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill="#004F71"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        MTN
      </text>
      <text
        x="32"
        y="34"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill="#004F71"
        fontFamily="DM Sans, sans-serif"
      >
        MoMo
      </text>
    </svg>
  );
}

function AirtelBadge() {
  return (
    <svg
      viewBox="0 0 64 46"
      className="h-11 w-[62px] shrink-0"
      role="img"
      aria-label="Airtel Money"
    >
      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="44.5"
        rx="8"
        fill="#FFFFFF"
        stroke="#EAE5DE"
        strokeWidth="1.5"
      />
      {/* Signature Airtel red loop mark */}
      <path
        d="M22.2 15.8C22.4 10.6 29.8 5.2 37.3 5.8C41.8 6.2 44.3 9.2 43.2 13.4C41.9 18.2 36.2 22.1 30.8 21.8C27.5 21.6 25.9 19.6 27.1 17.4C28.1 15.6 30.8 14.3 33.4 14.8C32.2 15.8 31.1 17.3 32 18.1C33.3 19.3 37 16.9 38.2 13.8C39.2 11.3 38.3 9.4 35.8 9.2C32.4 9 28.4 11.6 26.8 14.4C25.3 17 22.1 18.4 22.2 15.8Z"
        fill="#E40000"
      />
      <text
        x="32"
        y="31.5"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="-0.3"
        fill="#E40000"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        airtel
      </text>
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fontSize="7"
        fontWeight="600"
        fill="#E40000"
        fontFamily="DM Sans, sans-serif"
      >
        Money
      </text>
    </svg>
  );
}

export default function CapabilitiesBento() {
  return (
    <section id="features" className="border-b border-ugashop-border/60 bg-transparent py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal variant="text" className="max-w-2xl">
          <p className="text-sm font-semibold text-ugashop-orange-dark">
            02. Built Around How Uganda Trades
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-ugashop-ink">
            Practical tools designed for local markets, travel, and trust.
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ScrollReveal variant="left" delay={40} className="lg:col-span-2">
          <article className="flex h-full flex-col justify-between rounded-2xl border border-ugashop-border bg-ugashop-surface p-7">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ugashop-peach text-ugashop-orange">
                <BellRing className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ugashop-ink">
                Smart Arrival Alerts for Travelers
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ugashop-muted sm:text-base">
                Like an item while browsing in Rubirizi, Mbarara, or Entebbe? When your phone
                arrives in another town like Kampala or Jinja, Ugashop notifies you about nearby
                shops carrying that exact item and how far away they are.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-ugashop-border pt-6 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-ugashop-ink">Saved items work offline</p>
                <p className="mt-1 text-xs leading-relaxed text-ugashop-muted">
                  Liked products stay cached on your phone even when network coverage drops on the road.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-ugashop-ink">Distance-aware matching</p>
                <p className="mt-1 text-xs leading-relaxed text-ugashop-muted">
                  Alerts highlight the trading centre, category, and approximate distance in kilometres.
                </p>
              </div>
            </div>
          </article>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={100}>
          <article className="flex h-full flex-col justify-between rounded-2xl border border-ugashop-border bg-ugashop-surface p-7">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8FBF0] text-whatsapp-dark">
                <Mic className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ugashop-ink">
                Voice Notes &amp; WhatsApp Chat
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ugashop-muted">
                Skip slow typing on the go. Record quick voice notes inside Ugashop or jump straight
                to the seller’s WhatsApp to confirm stock, warranty, or final price.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-ugashop-border pt-5 text-xs font-medium text-whatsapp-dark">
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Direct buyer-to-shop messaging</span>
            </div>
          </article>
          </ScrollReveal>

          <ScrollReveal variant="left" delay={60}>
          <article className="flex h-full flex-col justify-between rounded-2xl border border-ugashop-border bg-ugashop-surface p-7">
            <div>
              <div className="flex items-center gap-3">
                <MtnBadge />
                <AirtelBadge />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ugashop-ink">
                Mobile Money &amp; Cash Ready
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ugashop-muted">
                Check out using MTN MoMo, Airtel Money, or pay cash on pickup and delivery. Seller
                payout names are checked against their National ID to reduce fraud.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-ugashop-border pt-5 text-xs font-medium text-ugashop-ink">
              <ShieldCheck className="h-4 w-4 shrink-0 text-lowest" />
              <span>ID-matched Mobile Money payouts</span>
            </div>
          </article>
          </ScrollReveal>

          <ScrollReveal variant="image" delay={120} className="lg:col-span-2">
          <article className="grid h-full grid-cols-1 items-center gap-8 rounded-2xl border border-ugashop-border bg-ugashop-surface p-7 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ugashop-peach text-ugashop-orange">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ugashop-ink">
                Market &amp; Trading Centre Filter
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ugashop-muted sm:text-base">
                Pick specific areas instead of searching an entire district. Ugashop covers
                downtown hubs like Kikuubo, Namirembe, Kawempe, Ntinda, Najjera, Kira, Wandegeya,
                and Kansanga—plus GPS detection with one tap.
              </p>
              <p className="mt-5 border-t border-ugashop-border pt-4 text-xs text-ugashop-muted">
                Kikuubo · Ntinda · Namirembe · Wandegeya · Jinja · Gulu · Mbale · Mbarara
              </p>
            </div>

            <div className="flex justify-center sm:col-span-5">
              <ScrollParallax speed={-22} className="w-full max-w-[205px]">
                <PhonePreview
                  src={ASSETS.locationScreen}
                  alt="Ugashop location dropdown showing Kampala neighborhoods and GPS option"
                  cropMode="framed"
                />
              </ScrollParallax>
            </div>
          </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
