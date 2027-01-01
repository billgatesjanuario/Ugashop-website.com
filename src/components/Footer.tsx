import { ASSETS } from '../data/ugashopData';
import {
  DiscordLogo,
  FacebookLogo,
  InstagramLogo,
  TikTokLogo,
  WhatsAppLogo,
  XLogo,
} from './SocialBrandIcons';

const FOOTER_SOCIALS = [
  { name: 'WhatsApp', Icon: WhatsAppLogo },
  { name: 'X', Icon: XLogo },
  { name: 'Instagram', Icon: InstagramLogo },
  { name: 'Facebook', Icon: FacebookLogo },
  { name: 'TikTok', Icon: TikTokLogo },
  { name: 'Discord', Icon: DiscordLogo },
];

export default function Footer() {
  return (
    <footer className="border-t border-ugashop-border/70 bg-white/75 py-12 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="relative flex h-11 w-11 shrink-0 overflow-hidden rounded-xl">
                <img
                  src={ASSETS.logo}
                  alt="Ugashop logo"
                  referrerPolicy="no-referrer"
                  className="absolute top-1/2 left-1/2 h-[192%] w-[192%] max-w-none -translate-x-1/2 -translate-y-[36%] mix-blend-multiply select-none"
                />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-ugashop-ink">
                Ugashop
              </span>
            </a>
            <p className="mt-3 text-sm text-ugashop-muted">
              Shop Smart. Live Better. Built to make trading goods across Uganda simple, fast, and
              trustworthy.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {FOOTER_SOCIALS.map(({ name, Icon }) => (
                <a
                  key={name}
                  href="#community"
                  aria-label={`Join Ugashop on ${name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-ugashop-border bg-white transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            <div>
              <h3 className="text-xs font-bold text-ugashop-ink">Explore</h3>
              <ul className="mt-3 space-y-2 text-sm text-ugashop-muted">
                <li>
                  <a href="#compare" className="transition-colors hover:text-ugashop-ink">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#features" className="transition-colors hover:text-ugashop-ink">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#screens" className="transition-colors hover:text-ugashop-ink">
                    App Screens
                  </a>
                </li>
                <li>
                  <a href="#sellers" className="transition-colors hover:text-ugashop-ink">
                    For Sellers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-ugashop-ink">Key Markets</h3>
              <ul className="mt-3 space-y-2 text-sm text-ugashop-muted">
                <li>Kampala &amp; Kikuubo</li>
                <li>Jinja &amp; Mbale</li>
                <li>Gulu &amp; Lira</li>
                <li>Mbarara &amp; Rubirizi</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-ugashop-border pt-6 text-xs text-ugashop-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2027 Ugashop Marketplace. All rights reserved.</p>
          <p>Prices in UGX · MTN MoMo, Airtel Money &amp; Cash supported</p>
        </div>
      </div>
    </footer>
  );
}
