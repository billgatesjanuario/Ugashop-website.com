import { type ComponentType, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import {
  DiscordLogo,
  FacebookLogo,
  InstagramLogo,
  TikTokLogo,
  WhatsAppLogo,
  XLogo,
} from './SocialBrandIcons';

export interface CommunityChannel {
  id: string;
  name: string;
  subtitle: string;
  url?: string;
  Icon: ComponentType<{ className?: string }>;
}

export const COMMUNITY_CHANNELS: CommunityChannel[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    subtitle: 'Daily deals & buyer group',
    Icon: WhatsAppLogo,
  },
  {
    id: 'x',
    name: 'X',
    subtitle: 'Price drops & updates',
    Icon: XLogo,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    subtitle: 'Featured shops & reels',
    Icon: InstagramLogo,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    subtitle: 'Local Uganda marketplace hub',
    Icon: FacebookLogo,
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    subtitle: 'Quick finds & unboxings',
    Icon: TikTokLogo,
  },
  {
    id: 'discord',
    name: 'Discord',
    subtitle: 'Sellers & power shoppers',
    Icon: DiscordLogo,
  },
];

export default function CommunitySection() {
  const [selectedName, setSelectedName] = useState<string | null>(null);

  function handleSelect(channel: CommunityChannel) {
    if (channel.url) {
      const link = document.createElement('a');
      link.href = channel.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setSelectedName(channel.name);
  }

  return (
    <section id="community" className="bg-transparent py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <ScrollReveal variant="text" className="max-w-xl">
            <p className="text-sm font-semibold text-ugashop-orange-dark">
              06. Join the Community
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-tight text-ugashop-ink">
              Connect with Ugashop buyers and sellers everywhere.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ugashop-muted">
              Spot price drops first, swap trusted shop tips, and get help directly from fellow
              Ugandan shoppers across your favorite platforms.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_CHANNELS.map((channel, index) => {
            const { Icon } = channel;
            const isSelected = selectedName === channel.name;

            return (
              <ScrollReveal key={channel.id} variant="text" delay={index * 55}>
                <button
                  type="button"
                  onClick={() => handleSelect(channel)}
                  className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left backdrop-blur-sm transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(20,23,26,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugashop-orange ${
                    isSelected
                      ? 'border-ugashop-orange bg-white shadow-sm'
                      : 'border-ugashop-border bg-white/92 hover:border-ugashop-orange/40'
                  }`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ugashop-cream transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-7 w-7" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-base font-bold text-ugashop-ink">
                      {channel.name}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-ugashop-muted">
                      {channel.subtitle}
                    </span>
                  </span>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ugashop-muted transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ugashop-orange-dark" />
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        {selectedName && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ugashop-border bg-white/92 px-4 py-3 text-sm text-ugashop-ink backdrop-blur-sm"
          >
            <span>
              Official <strong>Ugashop {selectedName}</strong> community link will be published here
              shortly.
            </span>
            <button
              type="button"
              onClick={() => setSelectedName(null)}
              className="text-xs font-semibold text-ugashop-orange-dark underline underline-offset-4"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
