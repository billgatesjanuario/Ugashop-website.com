import { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import AnimatedWaveBackground from './components/AnimatedWaveBackground';
import AppScreensSection from './components/AppScreensSection';
import CapabilitiesBento from './components/CapabilitiesBento';
import CommunitySection from './components/CommunitySection';
import EarlyAccessSection from './components/EarlyAccessSection';
import FaqChatWidget from './components/FaqChatWidget';
import FeaturedProductsSection from './components/FeaturedProductsSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import PriceCompareSection from './components/PriceCompareSection';
import SellersSection from './components/SellersSection';
import { COMPARE_PRODUCTS, triggerApkDownload } from './data/ugashopData';

export default function App() {
  const [accessRole, setAccessRole] = useState<'buyer' | 'seller'>('buyer');
  const [compareProductId, setCompareProductId] = useState(COMPARE_PRODUCTS[0].id);
  const [downloadNotice, setDownloadNotice] = useState(false);
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  function handleDownloadApk() {
    triggerApkDownload();
    setDownloadNotice(true);
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setDownloadNotice(false);
    }, 3500);
  }

  function handleOpenAccess(role: 'buyer' | 'seller') {
    setAccessRole(role);
    const el = document.getElementById('access');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleCompareProduct(productId: string) {
    setCompareProductId(productId);
    const el = document.getElementById('compare');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <>
      <AnimatedWaveBackground />
      <div className="min-h-screen text-ugashop-ink">
        <Navbar onDownloadApk={handleDownloadApk} />
        <main className="overflow-x-clip">
          <HeroSection
            onDownloadApk={handleDownloadApk}
            onOpenAccess={handleOpenAccess}
          />
          <FeaturedProductsSection
            onCompareProduct={handleCompareProduct}
            onDownloadApk={handleDownloadApk}
          />
          <PriceCompareSection
            activeProductId={compareProductId}
            onProductChange={setCompareProductId}
          />
          <CapabilitiesBento />
          <AppScreensSection />
          <SellersSection onOpenAccess={handleOpenAccess} />
          <EarlyAccessSection
            selectedRole={accessRole}
            onRoleChange={setAccessRole}
            onDownloadApk={handleDownloadApk}
          />
          <CommunitySection />
        </main>
        <Footer />

        <FaqChatWidget
          onDownloadApk={handleDownloadApk}
          onOpenAccess={handleOpenAccess}
        />

        {downloadNotice && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-22 left-1/2 z-50 flex w-[calc(100vw-2rem)] max-w-sm -translate-x-1/2 items-center justify-center gap-2.5 rounded-xl bg-ugashop-ink px-4 py-3 text-sm font-medium text-white shadow-lg sm:bottom-5 sm:w-auto"
          >
            <Download className="h-4 w-4 shrink-0 text-ugashop-orange-light" />
            <span>Starting Ugashop APK download...</span>
          </div>
        )}
      </div>
    </>
  );
}
