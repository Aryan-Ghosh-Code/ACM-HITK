'use client';

import { useEffect, useState } from 'react';

/**
 * Current time, resolved on the client only. The site is statically
 * exported, so "now" must never be frozen at build time. Returns null
 * during the first render to keep hydration deterministic.
 */
export function useNow(tickMs?: number) {
	const [now, setNow] = useState<number | null>(null);
	useEffect(() => {
		setNow(Date.now());
		if (!tickMs) return;
		const id = setInterval(() => setNow(Date.now()), tickMs);
		return () => clearInterval(id);
	}, [tickMs]);
	return now;
}
