import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { UGANDA_TOWNS } from '../data/ugashopData';
import ScrollReveal from './ScrollReveal';

interface EarlyAccessSectionProps {
  selectedRole: 'buyer' | 'seller';
  onRoleChange: (role: 'buyer' | 'seller') => void;
  onDownloadApk: () => void;
}

interface SavedRegistration {
  role: 'buyer' | 'seller';
  fullName: string;
  phone: string;
  town: string;
  shopName?: string;
  submittedAt: string;
}

const STORAGE_KEY = 'ugashop_early_access_v1';

function normalizeUgandaPhone(raw: string): string {
  return raw.replace(/[\s()-]/g, '');
}

function isValidUgandaPhone(raw: string): boolean {
  const cleaned = normalizeUgandaPhone(raw);
  return /^(\+256|256|0)[7][0-9]{8}$/.test(cleaned);
}

export default function EarlyAccessSection({
  selectedRole,
  onRoleChange,
  onDownloadApk,
}: EarlyAccessSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+256 ');
  const [town, setTown] = useState(UGANDA_TOWNS[0]);
  const [shopName, setShopName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedRegistration | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSaved(JSON.parse(raw) as SavedRegistration);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedShop = shopName.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (!isValidUgandaPhone(phone)) {
      setError('Enter a valid Ugandan mobile number (for example, +256 772 123 456 or 0701 234 567).');
      return;
    }

    if (selectedRole === 'seller' && trimmedShop.length < 2) {
      setError('Please enter your shop name so buyers can recognize your business.');
      return;
    }

    setError(null);
    const entry: SavedRegistration = {
      role: selectedRole,
      fullName: trimmedName,
      phone: phone.trim(),
      town,
      ...(selectedRole === 'seller' ? { shopName: trimmedShop } : {}),
      submittedAt: new Date().toLocaleDateString('en-UG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // ignore storage quota failures
    }
    setSaved(entry);
  }

  function handleReset() {
    setSaved(null);
    setFullName('');
    setPhone('+256 ');
    setShopName('');
    setError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }

  return (
    <section id="access" className="bg-transparent py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 rounded-3xl bg-ugashop-ink p-6 text-white shadow-[0_24px_60px_-24px_rgba(20,23,26,0.35)] sm:p-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal variant="left" className="lg:col-span-5">
            <p className="text-sm font-semibold text-ugashop-orange-light">
              05. Get Ugashop
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-white">
              Install the Ugashop Android app or register your shop first.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Download the latest Android APK directly to browse local deals, compare UGX prices
              across towns, and chat with verified shops—or register your shop early.
            </p>

            <div className="mt-8 space-y-3 border-t border-white/15 pt-6 text-sm text-white/80">
              <p>Direct Android APK installation</p>
              <p>Priority seller verification for physical shops</p>
              <p>No spam—used only for Ugashop seller onboarding</p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={100} className="overflow-hidden rounded-2xl bg-ugashop-surface p-5 text-ugashop-ink sm:p-8 lg:col-span-7">
            {saved ? (
              <div className="flex flex-col items-start gap-4 py-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lowest-bg text-lowest">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-ugashop-ink">
                  You are on the list, {saved.fullName}.
                </h3>
                <p className="text-sm leading-relaxed text-ugashop-muted">
                  We saved your {saved.role === 'seller' ? `seller request for ${saved.shopName}` : 'Android app download notification'} in{' '}
                  <strong className="font-semibold text-ugashop-ink">{saved.town}</strong> using{' '}
                  <strong className="font-semibold text-ugashop-ink tabular-nums">{saved.phone}</strong>.
                </p>
                <p className="text-xs text-ugashop-muted">
                  Saved on {saved.submittedAt} in this browser. No account password required.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 inline-flex min-h-[42px] items-center rounded-lg border border-ugashop-border px-4 py-2 text-sm font-semibold text-ugashop-ink transition-colors hover:bg-ugashop-variant"
                >
                  Update details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div
                  className="relative grid grid-cols-2 rounded-xl bg-ugashop-variant p-1"
                  role="tablist"
                  aria-label="Registration type"
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-lg bg-ugashop-surface shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      selectedRole === 'seller' ? 'translate-x-full' : 'translate-x-0'
                    }`}
                  />
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedRole === 'buyer'}
                    onClick={() => {
                      onRoleChange('buyer');
                      setError(null);
                    }}
                    className={`relative z-10 flex min-h-[42px] min-w-0 items-center justify-center rounded-lg px-2 py-2 text-center text-xs font-semibold leading-tight transition-colors duration-150 sm:px-4 sm:text-sm ${
                      selectedRole === 'buyer'
                        ? 'text-ugashop-ink'
                        : 'text-ugashop-muted hover:text-ugashop-ink'
                    }`}
                  >
                    <span className="truncate">Buyer App</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedRole === 'seller'}
                    onClick={() => {
                      onRoleChange('seller');
                      setError(null);
                    }}
                    className={`relative z-10 flex min-h-[42px] min-w-0 items-center justify-center rounded-lg px-2 py-2 text-center text-xs font-semibold leading-tight transition-colors duration-150 sm:px-4 sm:text-sm ${
                      selectedRole === 'seller'
                        ? 'text-ugashop-ink'
                        : 'text-ugashop-muted hover:text-ugashop-ink'
                    }`}
                  >
                    <span className="truncate">Register Shop</span>
                  </button>
                </div>

                {selectedRole === 'buyer' ? (
                  <div className="space-y-5 pt-2">
                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-bold text-ugashop-ink">
                        Ready for Android
                      </h3>
                      <p className="text-sm leading-relaxed text-ugashop-muted">
                        Tap below to download and install the latest Ugashop Android APK. Browse
                        as a guest right away or sign in with your phone number or Google.
                      </p>
                    </div>

                    <ul className="divide-y divide-ugashop-border border-y border-ugashop-border text-sm text-ugashop-ink">
                      <li className="py-3">Compare prices in Kikuubo, Ntinda, Jinja, Gulu &amp; more</li>
                      <li className="py-3">Save liked items for travel arrival alerts</li>
                      <li className="py-3">Chat via voice notes or WhatsApp with verified shops</li>
                    </ul>

                    <button
                      type="button"
                      onClick={onDownloadApk}
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-ugashop-orange px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-ugashop-orange-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugashop-orange"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      Download Ugashop APK
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ugashop-name" className="block text-xs font-semibold text-ugashop-ink">
                          Full Name
                        </label>
                        <input
                          id="ugashop-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Mugisha Brian"
                          autoComplete="name"
                          className="mt-1.5 h-11 w-full rounded-lg border border-ugashop-border bg-ugashop-cream px-3.5 text-sm text-ugashop-ink placeholder:text-ugashop-muted/70 focus:border-ugashop-orange focus:outline-none focus:ring-2 focus:ring-ugashop-orange/20"
                        />
                      </div>

                      <div>
                        <label htmlFor="ugashop-phone" className="block text-xs font-semibold text-ugashop-ink">
                          Mobile / WhatsApp Number
                        </label>
                        <input
                          id="ugashop-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+256 772 123 456"
                          autoComplete="tel"
                          className="mt-1.5 h-11 w-full rounded-lg border border-ugashop-border bg-ugashop-cream px-3.5 text-sm text-ugashop-ink tabular-nums placeholder:text-ugashop-muted/70 focus:border-ugashop-orange focus:outline-none focus:ring-2 focus:ring-ugashop-orange/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ugashop-shop" className="block text-xs font-semibold text-ugashop-ink">
                        Shop Name
                      </label>
                      <input
                        id="ugashop-shop"
                        type="text"
                        value={shopName}
                        onChange={(e) => setShopName(e.target.value)}
                        placeholder="e.g. TechHub UG, Kikuubo"
                        className="mt-1.5 h-11 w-full rounded-lg border border-ugashop-border bg-ugashop-cream px-3.5 text-sm text-ugashop-ink placeholder:text-ugashop-muted/70 focus:border-ugashop-orange focus:outline-none focus:ring-2 focus:ring-ugashop-orange/20"
                      />
                    </div>

                    <div>
                      <label htmlFor="ugashop-town" className="block text-xs font-semibold text-ugashop-ink">
                        Town or Area
                      </label>
                      <select
                        id="ugashop-town"
                        value={town}
                        onChange={(e) => setTown(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-lg border border-ugashop-border bg-ugashop-cream px-3.5 text-sm text-ugashop-ink focus:border-ugashop-orange focus:outline-none focus:ring-2 focus:ring-ugashop-orange/20"
                      >
                        {UGANDA_TOWNS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    {error && (
                      <p role="alert" className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-ugashop-orange px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-ugashop-orange-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugashop-orange"
                    >
                      Save Early Seller Request
                    </button>
                  </>
                )}
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
