import { useEffect, useState } from 'react';

function getTier(width) {
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

export function useResponsiveTier() {
  const [tier, setTier] = useState(() => {
    if (typeof window === 'undefined') return 'desktop';
    return getTier(window.innerWidth);
  });

  useEffect(() => {
    const handleResize = () => {
      const next = getTier(window.innerWidth);
      setTier((prev) => (prev === next ? prev : next));
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return tier;
}
