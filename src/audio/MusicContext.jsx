import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { cinematicScore } from './cinematicScore';

const MusicContext = createContext({
  isAvailable: false,
  isPlaying: false,
  sfxEnabled: true,
  toggleMusic: () => {},
  toggleSfx: () => {},
  setStoryStage: () => {},
  playBookPop: () => {},
  playRetroTVSwitch: () => {},
  playHistoryDeletion: () => {},
  playLanguageFade: () => {},
  playScienceCollapse: () => {},
  playScienceError: () => {},
  playThunder: () => {},
  playBuildingCollapse: () => {},
  playDoorPortal: () => {},
  playLibraryRestore: () => {},
  playLibraryPage: () => {},
});

export function MusicProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const isPlayingRef = useRef(false);
  const sfxEnabledRef = useRef(true);
  const isAvailable = cinematicScore.isAvailable;

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    sfxEnabledRef.current = sfxEnabled;
  }, [sfxEnabled]);

  const toggleMusic = useCallback(async () => {
    if (!isAvailable) return;
    if (isPlayingRef.current) {
      cinematicScore.disable();
      isPlayingRef.current = false;
      setIsPlaying(false);
    } else {
      const started = await cinematicScore.enable();
      isPlayingRef.current = started;
      setIsPlaying(started);
    }
  }, [isAvailable]);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      sfxEnabledRef.current = next;
      return next;
    });
  }, []);

  const setStoryStage = useCallback((stage) => {
    cinematicScore.setStoryStage(stage);
  }, []);

  const playBookPop = useCallback((index = 0) => {
    if (!sfxEnabledRef.current) return;
    cinematicScore.playBookPopSound(index);
  }, []);

  const playRetroTVSwitch = useCallback(() => {
    if (!sfxEnabledRef.current) return;
    cinematicScore.playRetroTVSwitchSound();
  }, []);

  const playHistoryDeletion = useCallback(() => {
    if (!sfxEnabledRef.current) return;
    cinematicScore.playHistoryDeletionSound();
  }, []);

  const playLanguageFade = useCallback((index = 0) => {
    if (!sfxEnabledRef.current) return;
    cinematicScore.playLanguageFadeSound(index);
  }, []);

  const playScienceCollapse = useCallback((index = 0) => {
    if (!sfxEnabledRef.current) return;
    cinematicScore.playScienceCollapseSound(index);
  }, []);

  const playScienceError = useCallback(() => {
    if (!sfxEnabledRef.current) return;
    cinematicScore.playScienceErrorSound();
  }, []);

  const playThunder = useCallback((intensity = 0.85) => {
    if (!sfxEnabledRef.current || !isPlayingRef.current) return;
    cinematicScore.playThunderSound(intensity);
  }, []);

  const playBuildingCollapse = useCallback(() => {
    if (!sfxEnabledRef.current || !isPlayingRef.current) return;
    cinematicScore.playBuildingCollapseSound();
  }, []);

  const playDoorPortal = useCallback(() => {
    if (!sfxEnabledRef.current || !isPlayingRef.current) return;
    cinematicScore.playDoorPortalSound();
  }, []);

  const playLibraryRestore = useCallback(() => {
    if (!sfxEnabledRef.current) return;
    cinematicScore.playLibraryRestoreSound();
  }, []);

  const playLibraryPage = useCallback(() => {
    if (!sfxEnabledRef.current) return;
    cinematicScore.playLibraryPageSound();
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      if (!cinematicScore.ctx || !cinematicScore.masterGain || !cinematicScore.isEnabled) return;
      const now = cinematicScore.ctx.currentTime;
      cinematicScore.masterGain.gain.cancelScheduledValues(now);
      if (document.hidden) {
        cinematicScore.masterGain.gain.setTargetAtTime(0.0001, now, 0.12);
      } else {
        cinematicScore.ensureResumed().catch(() => {});
        const target = cinematicScore.isCompactDevice() ? 0.34 : 0.38;
        cinematicScore.masterGain.gain.setTargetAtTime(target, now, 0.35);
      }
    };

    const handlePageHide = () => {
      if (cinematicScore.ctx && cinematicScore.isEnabled && cinematicScore.ctx.state === 'running') {
        cinematicScore.ctx.suspend().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
      cinematicScore.dispose();
    };
  }, []);

  const value = useMemo(
    () => ({
      isAvailable,
      isPlaying,
      sfxEnabled,
      toggleMusic,
      toggleSfx,
      setStoryStage,
      playBookPop,
      playRetroTVSwitch,
      playHistoryDeletion,
      playLanguageFade,
      playScienceCollapse,
      playScienceError,
      playThunder,
      playBuildingCollapse,
      playDoorPortal,
      playLibraryRestore,
      playLibraryPage,
    }),
    [
      isAvailable,
      isPlaying,
      sfxEnabled,
      toggleMusic,
      toggleSfx,
      setStoryStage,
      playBookPop,
      playRetroTVSwitch,
      playHistoryDeletion,
      playLanguageFade,
      playScienceCollapse,
      playScienceError,
      playThunder,
      playBuildingCollapse,
      playDoorPortal,
      playLibraryRestore,
      playLibraryPage,
    ]
  );

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useCinematicMusic() {
  return useContext(MusicContext);
}
