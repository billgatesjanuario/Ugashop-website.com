import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { ASSETS } from '../data/ugashopData';

interface FaqChatWidgetProps {
  onDownloadApk: () => void;
  onOpenAccess: (role: 'buyer' | 'seller') => void;
}

interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  action?: {
    label: string;
    type: 'apk' | 'seller' | 'compare' | 'community';
  };
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  action?: FaqEntry['action'];
}

const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'download',
    question: 'How do I download the Ugashop APK?',
    answer:
      'Tap "Get the App" at the top of this page or use the button below to download the latest Android APK directly. Once downloaded, open the file on your Android phone to install.',
    keywords: ['download', 'apk', 'install', 'android', 'app', 'get', 'phone', 'update', 'link'],
    action: { label: 'Download Ugashop APK', type: 'apk' },
  },
  {
    id: 'compare',
    question: 'How does price comparison work?',
    answer:
      'Ugashop groups identical products listed by shops across Kampala, Kikuubo, Ntinda, Jinja, Gulu, Mbale, Mbarara, and more. You can sort low-to-high and spot the Lowest Price badge in UGX instantly.',
    keywords: ['price', 'compare', 'cheapest', 'lowest', 'ugx', 'cost', 'deal', 'sort', 'discount'],
    action: { label: 'Try Price Comparison', type: 'compare' },
  },
  {
    id: 'seller',
    question: 'How do I become a verified seller?',
    answer:
      'Verification takes 4 quick steps inside the app: enter your Shop Info, pin your physical location & upload front/back photos of your Ugandan National ID, match your MTN MoMo or Airtel Money payout name to your ID, and pass review.',
    keywords: ['seller', 'sell', 'shop', 'verify', 'verification', 'national id', 'id', 'post', 'register', 'business', 'merchant'],
    action: { label: 'Register Your Shop', type: 'seller' },
  },
  {
    id: 'payments',
    question: 'Which payment methods are supported?',
    answer:
      'Ugashop supports MTN MoMo, Airtel Money, and Cash on pickup or delivery. To protect buyers and sellers, seller Mobile Money payout names must match their verified National ID.',
    keywords: ['pay', 'payment', 'momo', 'mtn', 'airtel', 'money', 'cash', 'checkout', 'payout', 'refund', 'currency'],
  },
  {
    id: 'chat',
    question: 'Can I chat or negotiate with sellers?',
    answer:
      'Yes. You can message shops inside Ugashop, record and send voice notes without typing, or jump straight to the seller’s WhatsApp to confirm stock, warranty, or final price.',
    keywords: ['chat', 'message', 'voice', 'note', 'audio', 'whatsapp', 'call', 'negotiate', 'bargain', 'contact'],
  },
  {
    id: 'alerts',
    question: 'How do travel arrival alerts work?',
    answer:
      'Save any product you like—liked items stay cached offline on your phone. When you travel into another Ugandan town like Kampala, Jinja, Mbarara, or Rubirizi, Ugashop alerts you about nearby shops selling that item and shows the distance.',
    keywords: ['alert', 'notification', 'travel', 'arrive', 'arrival', 'like', 'save', 'offline', 'gps', 'nearby', 'distance'],
  },
  {
    id: 'locations',
    question: 'Which towns and markets are covered?',
    answer:
      'Ugashop lets you filter down to trading centres such as Kikuubo, Namirembe, Kawempe, Ntinda, Najjera, Kira, Wandegeya, and Kansanga, plus major towns including Jinja, Gulu, Mbale, Mbarara, Entebbe, Mukono, and Rubirizi.',
    keywords: ['location', 'town', 'city', 'kampala', 'kikuubo', 'jinja', 'gulu', 'mbale', 'mbarara', 'ntinda', 'entebbe', 'rubirizi', 'mukono', 'where', 'area', 'market'],
  },
  {
    id: 'guest',
    question: 'Do I need an account to browse?',
    answer:
      'No—you can browse Ugashop as a guest anytime. You only need to sign up (phone number, Google, Facebook, or Apple) when ordering, saving synced items, sending voice notes, or opening a seller shop.',
    keywords: ['account', 'guest', 'signup', 'sign up', 'login', 'google', 'apple', 'facebook', 'free', 'register'],
  },
  {
    id: 'delivery',
    question: 'Is delivery free on Ugashop?',
    answer:
      'Many shops offer free local delivery (clearly marked on each listing). Others support pickup at the shop counter or arranging a boda delivery directly in chat.',
    keywords: ['delivery', 'deliver', 'shipping', 'boda', 'pickup', 'pick up', 'free'],
  },
  {
    id: 'community',
    question: 'Where can I join the Ugashop community?',
    answer:
      'You can connect with Ugashop buyers and sellers across WhatsApp, X, Instagram, Facebook, TikTok, and Discord in the Community section near the bottom of this page.',
    keywords: ['community', 'social', 'discord', 'tiktok', 'instagram', 'facebook', 'twitter', 'group', 'follow', 'help', 'support'],
    action: { label: 'View Community Channels', type: 'community' },
  },
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: 'Hi! Ask anything about Ugashop—APK download, prices in UGX, MTN MoMo / Airtel Money, seller verification, or pick a quick question below.',
};

const QUICK_FAQ_IDS = ['download', 'compare', 'seller', 'payments', 'alerts'];
const SAVED_QUERIES_KEY = 'ugashop_faq_queries_v1';

function findBestMatch(query: string): FaqEntry | null {
  const lower = query.toLowerCase().trim();
  if (!lower) return null;

  let bestEntry: FaqEntry | null = null;
  let bestScore = 0;

  for (const entry of FAQ_ENTRIES) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) {
        score += kw.includes(' ') ? 3 : 2;
      }
    }
    const qWords = entry.question.toLowerCase().split(/\W+/);
    for (const word of lower.split(/\W+/)) {
      if (word.length >= 3 && qWords.includes(word)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  return bestScore >= 2 ? bestEntry : null;
}

export default function FaqChatWidget({ onDownloadApk, onOpenAccess }: FaqChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => inputRef.current?.focus(), 160);
      return () => window.clearTimeout(timer);
    }
  }, [open, messages.length]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  function handleAction(action: NonNullable<FaqEntry['action']>) {
    if (action.type === 'apk') {
      onDownloadApk();
      return;
    }
    setOpen(false);
    if (action.type === 'seller') {
      onOpenAccess('seller');
      return;
    }
    const targetId = action.type === 'compare' ? 'compare' : 'community';
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function appendFaqReply(userText: string, matched: FaqEntry | null) {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: userText,
    };

    const botMsg: ChatMessage = matched
      ? {
          id: `b-${Date.now() + 1}`,
          sender: 'bot',
          text: matched.answer,
          action: matched.action,
        }
      : {
          id: `b-${Date.now() + 1}`,
          sender: 'bot',
          text: "I don't have an exact FAQ answer for that yet, so I saved your question locally for follow-up. You can also try asking about the APK, UGX prices, MTN MoMo, Airtel Money, or seller verification—or reach out through our Community channels.",
          action: { label: 'View Community Channels', type: 'community' },
        };

    if (!matched) {
      try {
        const existing = JSON.parse(localStorage.getItem(SAVED_QUERIES_KEY) ?? '[]');
        if (Array.isArray(existing)) {
          existing.push({ query: userText, createdAt: new Date().toISOString() });
          localStorage.setItem(SAVED_QUERIES_KEY, JSON.stringify(existing.slice(-20)));
        }
      } catch {
        // ignore storage errors
      }
    }

    setMessages((prev) => [...prev, userMsg, botMsg]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');
    appendFaqReply(trimmed, findBestMatch(trimmed));
  }

  function handleQuickFaq(entry: FaqEntry) {
    appendFaqReply(entry.question, entry);
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
    setInput('');
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-6 sm:bottom-6">
      {open && (
        <section
          role="dialog"
          aria-label="Ugashop Help and FAQs"
          className="product-card-enter mb-3 flex max-h-[min(560px,calc(100dvh-6rem))] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-ugashop-border bg-white shadow-[0_24px_60px_-18px_rgba(20,23,26,0.28)]"
        >
          <header className="flex items-center justify-between gap-3 bg-ugashop-orange px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-white">
                <img
                  src={ASSETS.logo}
                  alt="Ugashop"
                  referrerPolicy="no-referrer"
                  className="absolute top-1/2 left-1/2 h-[192%] w-[192%] max-w-none -translate-x-1/2 -translate-y-[36%] mix-blend-multiply select-none"
                />
              </span>
              <div className="min-w-0">
                <h2 className="truncate font-display text-sm font-bold leading-tight">
                  Ugashop Help &amp; FAQs
                </h2>
                <p className="truncate text-[11px] text-white/90">
                  Instant answers about the app
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset conversation"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close help chat"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-ugashop-cream p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col ${
                  message.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.sender === 'user'
                      ? 'rounded-br-sm bg-ugashop-ink text-white'
                      : 'rounded-bl-sm border border-ugashop-border bg-white text-ugashop-ink'
                  }`}
                >
                  {message.text}
                </div>

                {message.action && (
                  <button
                    type="button"
                    onClick={() => handleAction(message.action!)}
                    className="mt-1.5 inline-flex min-h-[34px] items-center rounded-lg bg-ugashop-peach px-3 py-1.5 text-xs font-semibold text-ugashop-orange-dark transition-colors hover:bg-ugashop-orange hover:text-white"
                  >
                    {message.action.label}
                  </button>
                )}
              </div>
            ))}

            {messages.length <= 2 && (
              <div className="pt-1">
                <p className="mb-2 text-[11px] font-semibold text-ugashop-muted">
                  Common questions
                </p>
                <div className="flex flex-col gap-1.5">
                  {FAQ_ENTRIES.filter((entry) => QUICK_FAQ_IDS.includes(entry.id)).map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => handleQuickFaq(entry)}
                      className="rounded-xl border border-ugashop-border bg-white px-3 py-2 text-left text-xs font-medium text-ugashop-ink transition-colors hover:border-ugashop-orange hover:text-ugashop-orange-dark"
                    >
                      {entry.question}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-ugashop-border bg-white p-3"
          >
            <label htmlFor="ugashop-faq-input" className="sr-only">
              Ask a question about Ugashop
            </label>
            <input
              ref={inputRef}
              id="ugashop-faq-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about prices, MoMo, APK..."
              className="h-10 min-w-0 flex-1 rounded-xl border border-ugashop-border bg-ugashop-cream px-3.5 text-sm text-ugashop-ink placeholder:text-ugashop-muted/75 focus:border-ugashop-orange focus:outline-none focus:ring-2 focus:ring-ugashop-orange/20"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send question"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ugashop-orange text-white transition-colors hover:bg-ugashop-orange-dark disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close Ugashop help chat' : 'Open Ugashop FAQs and help chat'}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-ugashop-orange text-white shadow-[0_12px_28px_-6px_rgba(233,78,27,0.55)] transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:bg-ugashop-orange-dark active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugashop-orange"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
