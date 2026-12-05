'use client';

import { useSyncExternalStore } from 'react';

/**
 * Tiny global flag flipped once the intro loader has finished, so that
 * entrance animations (hero headline etc.) play after the curtain lifts
 * rather than behind it.
 */
let ready = false;
const listeners = new Set<() => void>();

export function markSiteReady() {
	if (ready) return;
	ready = true;
	listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

export function useSiteReady() {
	return useSyncExternalStore(
		subscribe,
		() => ready,
		() => false
	);
}

/** Non-reactive read, for animation loops. */
export function isSiteReady() {
	return ready;
}
