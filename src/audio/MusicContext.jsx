import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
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
  const isAvailable = cinematicScore.isAvailable;

  const toggleMusic = useCallback(async () => {
    if (!isAvailable) return;
    if (isPlaying) {
      cinematicScore.disable();
      setIsPlaying(false);
    } else {
      const started = await cinematicScore.enable();
      setIsPlaying(started);
    }
  }, [isAvailable, isPlaying]);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => !prev);
  }, []);

  const setStoryStage = useCallback((stage) => {
    cinematicScore.setStoryStage(stage);
  }, []);

  const playBookPop = useCallback(
    (index = 0) => {
      if (!sfxEnabled) return;
      cinematicScore.playBookPopSound(index);
    },
    [sfxEnabled]
  );

  const playRetroTVSwitch = useCallback(() => {
    if (!sfxEnabled) return;
    cinematicScore.playRetroTVSwitchSound();
  }, [sfxEnabled]);

  const playHistoryDeletion = useCallback(() => {
    if (!sfxEnabled) return;
    cinematicScore.playHistoryDeletionSound();
  }, [sfxEnabled]);

  const playLanguageFade = useCallback(
    (index = 0) => {
      if (!sfxEnabled) return;
      cinematicScore.playLanguageFadeSound(index);
    },
    [sfxEnabled]
  );

  const playScienceCollapse = useCallback(
    (index = 0) => {
      if (!sfxEnabled) return;
      cinematicScore.playScienceCollapseSound(index);
    },
    [sfxEnabled]
  );

  const playScienceError = useCallback(() => {
    if (!sfxEnabled) return;
    cinematicScore.playScienceErrorSound();
  }, [sfxEnabled]);

  const playThunder = useCallback(
    (intensity = 0.85) => {
      if (!sfxEnabled || !isPlaying) return;
      cinematicScore.playThunderSound(intensity);
    },
    [isPlaying, sfxEnabled]
  );

  const playBuildingCollapse = useCallback(() => {
    if (!sfxEnabled || !isPlaying) return;
    cinematicScore.playBuildingCollapseSound();
  }, [isPlaying, sfxEnabled]);

  const playDoorPortal = useCallback(() => {
    if (!sfxEnabled || !isPlaying) return;
    cinematicScore.playDoorPortalSound();
  }, [isPlaying, sfxEnabled]);

  const playLibraryRestore = useCallback(() => {
    if (!sfxEnabled) return;
    cinematicScore.playLibraryRestoreSound();
  }, [sfxEnabled]);

  const playLibraryPage = useCallback(() => {
    if (!sfxEnabled) return;
    cinematicScore.playLibraryPageSound();
  }, [sfxEnabled]);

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
