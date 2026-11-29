import { ITEMS } from '../content/catalog';
import { READINGS } from '../content/readings';
import { useApp } from './AppState';

/** Which reading is "tonight": the next night of the sampler, then God's Dream for You. */
export function useTonight() {
  const { state, canAccess } = useApp();
  const samplerDone = state.progress.sampler ?? [];
  const dreamItem = ITEMS.find((i) => i.id === 'gods-dream')!;
  if (samplerDone.length >= 7 && canAccess(dreamItem)) {
    const done = state.progress['gods-dream'] ?? [];
    const n = Math.min(done.length + 1, 52);
    return { planId: 'gods-dream', night: n, reading: READINGS['gods-dream'].nights[n - 1] };
  }
  const n = Math.min(samplerDone.length + 1, 7);
  return { planId: 'sampler', night: n, reading: READINGS.sampler.nights[n - 1] };
}
