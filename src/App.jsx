import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MusicProvider, useCinematicMusic } from './audio/MusicContext';
import { NavigationHUD } from './components/layout/NavigationHUD';
import { Footer } from './components/layout/Footer';
import { LibraryBackdrop } from './components/scenes/LibraryBackdrop';
import { Step1HeroWorld } from './components/scenes/Step1HeroWorld';
import { Step2Books } from './components/scenes/Step2Books';
import { Step3History } from './components/scenes/Step3History';
import { Step4Languages } from './components/scenes/Step4Languages';
import { Step5Science } from './components/scenes/Step5Science';
import { Step6Discovery } from './components/scenes/Step6Discovery';
import { SanctuaryLanding } from './components/scenes/SanctuaryLanding';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

function StoryPage({ activeChapter, onChapterChange }) {
  const { setStoryStage } = useCinematicMusic();
  const prevChapterRef = useRef(activeChapter);
  const [storyResetSignal, setStoryResetSignal] = useState(0);

  useEffect(() => {
    const step2 = document.getElementById('step-2-anchor');
    const step3 = document.getElementById('step-3-anchor');
    const step4 = document.getElementById('step-4-anchor');
    const step5 = document.getElementById('step-5-anchor');
    const step6 = document.getElementById('step-6-anchor');
    if (!step2 || !step3 || !step4 || !step5 || !step6) return undefined;

    let scrollRafId = null;
    const evaluateChapter = () => {
      scrollRafId = null;
      const triggerY = window.innerHeight * 0.45;
      if (step6.getBoundingClientRect().top <= triggerY) {
        onChapterChange('06');
      } else if (step5.getBoundingClientRect().top <= triggerY) {
        onChapterChange('05');
      } else if (step4.getBoundingClientRect().top <= triggerY) {
        onChapterChange('04');
      } else if (step3.getBoundingClientRect().top <= triggerY) {
        onChapterChange('03');
      } else if (step2.getBoundingClientRect().top <= triggerY) {
        onChapterChange('02');
      } else {
        onChapterChange('01');
      }
    };

    const handleScroll = () => {
      if (scrollRafId !== null) return;
      scrollRafId = window.requestAnimationFrame(evaluateChapter);
    };

    evaluateChapter();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const syncTimer = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 180);

    let fontsCancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!fontsCancelled) {
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        }
      });
    }

    let resizeTimer = null;
    const handleRefresh = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 220);
    };
    window.addEventListener('resize', handleRefresh, { passive: true });
    window.addEventListener('orientationchange', handleRefresh, { passive: true });

    return () => {
      fontsCancelled = true;
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleRefresh);
      window.removeEventListener('orientationchange', handleRefresh);
      if (scrollRafId !== null) window.cancelAnimationFrame(scrollRafId);
      window.clearTimeout(syncTimer);
      window.clearTimeout(resizeTimer);
    };
  }, [onChapterChange]);

  useEffect(() => {
    if (prevChapterRef.current !== activeChapter) {
      if (activeChapter === '06') {
        setStoryStage('discovery-flood');
      } else if (activeChapter === '05') {
        setStoryStage('science-active');
      } else if (activeChapter === '04') {
        setStoryStage('lang-abundant');
      } else if (activeChapter === '03') {
        setStoryStage('history-memories');
      } else if (activeChapter === '02') {
        setStoryStage('books-abundant');
      } else if (activeChapter === '01') {
        setStoryStage('title');
      }
      prevChapterRef.current = activeChapter;
    }
  }, [activeChapter, setStoryStage]);

  const libraryVisibility =
    activeChapter === '06'
      ? 0
      : activeChapter === '05'
        ? 0.14
        : activeChapter === '04'
          ? 0.095
          : activeChapter === '03'
            ? 0.085
            : activeChapter === '02'
              ? 0.068
              : 0.05;

  return (
    <main>
      <LibraryBackdrop visibility={libraryVisibility} />
      <Step1HeroWorld onReplaySequence={() => setStoryResetSignal((n) => n + 1)} />
      <Step2Books
        isActiveChapter={activeChapter === '02'}
        resetSignal={storyResetSignal}
      />
      <Step3History
        isActiveChapter={activeChapter === '03'}
        resetSignal={storyResetSignal}
      />
      <Step4Languages
        isActiveChapter={activeChapter === '04'}
        resetSignal={storyResetSignal}
      />
      <Step5Science
        isActiveChapter={activeChapter === '05'}
        resetSignal={storyResetSignal}
      />
      <Step6Discovery isActiveChapter={activeChapter === '06'} />
    </main>
  );
}

function AppShell() {
  const location = useLocation();
  const [activeChapter, setActiveChapter] = useState('01');
  const { setStoryStage } = useCinematicMusic();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveChapter('01');
    }
    if (prevPathRef.current === '/collections' && location.pathname !== '/collections') {
      setStoryStage(location.state?.fromPortal ? 'discovery-doors' : 'title');
    }
    prevPathRef.current = location.pathname;
  }, [location.pathname, location.state, setStoryStage]);

  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <NavigationHUD activeChapter={activeChapter} />
      <Routes>
        <Route
          path="/"
          element={
            <StoryPage
              activeChapter={activeChapter}
              onChapterChange={setActiveChapter}
            />
          }
        />
        <Route path="/collections" element={<SanctuaryLanding />} />
        <Route
          path="*"
          element={
            <StoryPage
              activeChapter={activeChapter}
              onChapterChange={setActiveChapter}
            />
          }
        />
      </Routes>
      {location.pathname !== '/collections' && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <MusicProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MusicProvider>
  );
}
