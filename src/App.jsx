import React, { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { ChevronUp } from 'lucide-react';
import { EnvelopeIntro } from './components/fx/EnvelopeIntro';
import { AdaptiveScrollbar } from './components/fx/AdaptiveScrollbar';
import { SmoothScroll, smoothScrollToTarget } from './components/fx/SmoothScroll';
import { Navbar } from './components/common/Navbar';
import { ClassicalMusicPlayer } from './components/common/ClassicalMusicPlayer';
import { Footer } from './components/common/Footer';
import { Toast } from './components/common/Toast';
import { HomePage } from './pages/HomePage';
import { parseInitialInviteState, syncBrowserUrl, syncDocumentMeta } from './utils/share';

const TheDayPage = lazy(() =>
  import('./pages/TheDayPage').then((m) => ({ default: m.TheDayPage }))
);
const TravelStayPage = lazy(() =>
  import('./pages/TravelStayPage').then((m) => ({ default: m.TravelStayPage }))
);
const GalleryGiftsPage = lazy(() =>
  import('./pages/GalleryGiftsPage').then((m) => ({ default: m.GalleryGiftsPage }))
);
const QnAPage = lazy(() => import('./pages/QnAPage').then((m) => ({ default: m.QnAPage })));
const RsvpModal = lazy(() =>
  import('./components/common/RsvpModal').then((m) => ({ default: m.RsvpModal }))
);
const ShareModal = lazy(() =>
  import('./components/common/ShareModal').then((m) => ({ default: m.ShareModal }))
);

/**
 * Root Multi-Page Wedding Hub Orchestrator
 */
export default function App() {
  const [initialInvite] = useState(() => parseInitialInviteState());
  const [introDone, setIntroDone] = useState(false);
  const [heroReveal, setHeroReveal] = useState(false);
  const [activePage, setActivePage] = useState(initialInvite.page);
  const [guestName] = useState(initialInvite.guestName);
  const [rsvpOpen, setRsvpOpen] = useState(initialInvite.openRsvp);
  const [shareOpen, setShareOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    syncDocumentMeta({ activePage, guestName });
    syncBrowserUrl(activePage, guestName);
  }, [activePage, guestName]);

  useEffect(() => {
    if (!introDone || !initialInvite.sectionHash || activePage !== 'Home') return;
    const timer = setTimeout(() => {
      smoothScrollToTarget(initialInvite.sectionHash);
    }, 180);
    return () => clearTimeout(timer);
  }, [introDone, activePage, initialInvite.sectionHash]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hide scrollbar completely until envelope seal is clicked and intro finishes
  useEffect(() => {
    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    if (!introDone) {
      htmlEl.style.overflow = 'hidden';
      bodyEl.style.overflow = 'hidden';
    } else {
      htmlEl.style.overflow = '';
      bodyEl.style.overflow = '';
    }
    return () => {
      htmlEl.style.overflow = '';
      bodyEl.style.overflow = '';
    };
  }, [introDone]);

  // Toast notification helper
  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3600);
  }, []);

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayIntro = () => {
    setActivePage('Home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setHeroReveal(false);
    setIntroDone(false);
  };

  return (
    <div
      className={`${
        introDone ? 'min-h-screen overflow-x-clip' : 'h-screen overflow-hidden'
      } w-full max-w-full bg-[#FAF8F5] text-[#1F1D1B] selection:bg-[#B89B72]/25 selection:text-[#1F1D1B]`}
    >
      {/* Luxury Smooth Inertia Scroll Controller & Adaptive Overlay Scroller Stick */}
      <SmoothScroll enabled={introDone} />
      <AdaptiveScrollbar enabled={introDone} />

      {/* 3D Envelope Intro Layer */}
      {!introDone && (
        <EnvelopeIntro
          guestName={guestName}
          onRevealHero={() => setHeroReveal(true)}
          onComplete={() => {
            setHeroReveal(true);
            setIntroDone(true);
          }}
        />
      )}

      {/* Global Top Navbar */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenRsvp={() => setRsvpOpen(true)}
        onOpenShare={() => setShareOpen(true)}
        onReplayIntro={handleReplayIntro}
      />

      {/* Active Page Viewport with Silk Page Transition */}
      <div key={activePage} className="panel-reveal">
        <Suspense fallback={null}>
          {activePage === 'Home' && (
            <HomePage
              introDone={introDone}
              heroReveal={heroReveal}
              guestName={guestName}
              onNavigate={handleNavigate}
              onOpenRsvp={() => setRsvpOpen(true)}
              onShowToast={showToast}
            />
          )}

          {activePage === 'The Day' && (
            <TheDayPage
              onNavigate={handleNavigate}
              onOpenRsvp={() => setRsvpOpen(true)}
              onShowToast={showToast}
            />
          )}

          {activePage === 'Travel & Stay' && (
            <TravelStayPage
              onNavigate={handleNavigate}
              onOpenRsvp={() => setRsvpOpen(true)}
              onShowToast={showToast}
            />
          )}

          {activePage === 'Gallery & Gifts' && (
            <GalleryGiftsPage
              onNavigate={handleNavigate}
              onOpenRsvp={() => setRsvpOpen(true)}
              onShowToast={showToast}
            />
          )}

          {activePage === 'Q+A' && (
            <QnAPage
              onNavigate={handleNavigate}
              onOpenRsvp={() => setRsvpOpen(true)}
              onShowToast={showToast}
            />
          )}
        </Suspense>
      </div>

      {/* Global Footer */}
      <Footer onReplayIntro={handleReplayIntro} onOpenShare={() => setShareOpen(true)} />

      {/* Floating Bottom-Right Action Cluster — Back to Top + Classical Wedding Music Player */}
      {introDone && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 flex items-center gap-2">
          <button
            type="button"
            onClick={() => smoothScrollToTarget(document.body)}
            aria-label="Scroll to top"
            className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#D4B47C]/55 bg-[#181716]/85 text-[#E8D4AE] shadow-[0_10px_24px_rgba(31,29,27,0.28)] backdrop-blur-md transition-all duration-500 hover:scale-105 hover:border-[#FAF0D7] hover:text-white ${
              showScrollTop
                ? 'translate-y-0 opacity-100 pointer-events-auto'
                : 'translate-y-4 opacity-0 pointer-events-none'
            }`}
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>

          <ClassicalMusicPlayer />
        </div>
      )}

      {/* RSVP & Open Graph Share Modals (Lazy Loaded on Demand) */}
      <Suspense fallback={null}>
        {rsvpOpen && (
          <RsvpModal
            isOpen={rsvpOpen}
            onClose={() => setRsvpOpen(false)}
            defaultGuestName={guestName}
            onSuccess={(name) => showToast(`Thank you, ${name}! Your RSVP has been received.`)}
          />
        )}

        {shareOpen && (
          <ShareModal
            isOpen={shareOpen}
            onClose={() => setShareOpen(false)}
            initialGuestName={guestName}
            onShowToast={showToast}
          />
        )}
      </Suspense>

      {/* Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}
