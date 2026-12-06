import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCinematicMusic } from '../../audio/MusicContext';
import './NavigationHUD.css';

const CHAPTERS = [
  { id: '01', label: 'World of Knowledge', targetId: 'step-1-hero', ready: true },
  { id: '02', label: 'Disappearing Books', targetId: 'step-2-anchor', ready: true },
  { id: '03', label: 'Lost History', targetId: 'step-3-anchor', ready: true },
  { id: '04', label: 'Forgotten Languages', targetId: 'step-4-anchor', ready: true },
  { id: '05', label: 'Lost Science & Tech', targetId: 'step-5-anchor', ready: true },
  { id: '06', label: 'The Discovery', targetId: 'step-6-anchor', ready: true },
];

export function NavigationHUD({ activeChapter = '01' }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAvailable, isPlaying, toggleMusic } = useCinematicMusic();

  const isStoryPage = location.pathname === '/';
  const isCollectionsPage = location.pathname.startsWith('/collections');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleChapterClick = (chapter) => {
    if (!chapter.targetId) return;
    setMenuOpen(false);
    const el = document.getElementById(chapter.targetId);
    if (el) {
      const targetTop = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY));
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      window.scrollTo({ top: targetTop, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <header className={`hud-header ${scrolled ? 'hud-header--scrolled' : ''}`}>
        <Link to="/" className="hud-brand" aria-label="The Last Human Library Home">
          <span className="hud-brand-mark" aria-hidden="true">
            ◆
          </span>
          <span className="hud-brand-text">THE LAST HUMAN LIBRARY</span>
        </Link>

        <div className="hud-right-group">
          <nav className="hud-nav" aria-label="Primary Navigation">
            <Link
              to="/"
              className={`hud-link ${isStoryPage ? 'hud-link--active' : ''}`}
            >
              {isStoryPage && <span className="hud-active-diamond" aria-hidden="true" />}
              <span>The Story</span>
            </Link>
            <Link
              to="/collections"
              className={`hud-link ${isCollectionsPage ? 'hud-link--active' : ''}`}
            >
              {isCollectionsPage && <span className="hud-active-diamond" aria-hidden="true" />}
              <span>Preserved Collections</span>
            </Link>
          </nav>

          {isAvailable && (
            <div className="hud-music-wrap">
              <button
                type="button"
                className={`hud-music-btn ${isPlaying ? 'hud-music-btn--on' : ''}`}
                onClick={toggleMusic}
                aria-pressed={isPlaying}
                aria-label={isPlaying ? 'Turn background music off' : 'Turn background music on'}
              >
                <span className="hud-music-bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="hud-music-label">
                  {isPlaying ? 'MUSIC ON' : 'MUSIC OFF'}
                </span>
              </button>
              {!isPlaying && !menuOpen && (
                <span className="hud-music-tip" aria-hidden="true">
                  <span className="hud-music-tip-arrow">↑</span>
                  <span>CLICK HERE</span>
                </span>
              )}
            </div>
          )}

          <button
            type="button"
            className="hud-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-sanctuary-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Atmospheric Drawer */}
      <div
        id="mobile-sanctuary-menu"
        className={`hud-mobile-overlay ${menuOpen ? 'hud-mobile-overlay--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="hud-mobile-nav" aria-label="Mobile Navigation">
          <p className="hud-mobile-eyebrow">CHRONICLE // NAVIGATION</p>
          <Link
            to="/"
            className={`hud-mobile-link ${isStoryPage ? 'hud-mobile-link--active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            The Story
          </Link>
          <Link
            to="/collections"
            className={`hud-mobile-link ${isCollectionsPage ? 'hud-mobile-link--active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Preserved Collections
          </Link>

          {isStoryPage && (
            <div className="hud-mobile-chapters" aria-label="Jump to Chapter">
              {CHAPTERS.filter((c) => c.ready).map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`hud-mobile-chapter-btn ${
                    ch.id === activeChapter ? 'hud-mobile-chapter-btn--active' : ''
                  }`}
                  onClick={() => handleChapterClick(ch)}
                >
                  <span>{ch.id}</span>
                  <span>{ch.label}</span>
                </button>
              ))}
            </div>
          )}
        </nav>
      </div>

      {/* Desktop Right-Edge Story Chapter Rail */}
      {isStoryPage && (
        <aside className="chapter-rail" aria-label="Story Chapters">
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapter;
            return (
              <button
                key={chapter.id}
                type="button"
                className={`chapter-rail-item ${isActive ? 'chapter-rail-item--active' : ''} ${
                  !chapter.ready ? 'chapter-rail-item--upcoming' : ''
                }`}
                onClick={() => handleChapterClick(chapter)}
                disabled={!chapter.ready}
                title={
                  chapter.ready
                    ? `Chapter ${chapter.id}: ${chapter.label}`
                    : `Chapter ${chapter.id}: ${chapter.label} (Next step)`
                }
                aria-label={`Chapter ${chapter.id}: ${chapter.label}`}
              >
                <span className="chapter-rail-num">{chapter.id}</span>
                <span className="chapter-rail-dot" aria-hidden="true" />
              </button>
            );
          })}
        </aside>
      )}
    </>
  );
}
