'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

type Mode = 'default' | 'link' | 'view' | 'text' | 'hidden';

/**
 * A trailing ring that follows the pointer and reacts to what it's over:
 * grows on links/buttons, shows "View" over gallery images. The native
 * cursor stays visible; the ring is purely decorative.
 */
export function Cursor() {
	const [enabled, setEnabled] = useState(false);
	const [mode, setMode] = useState<Mode>('hidden');
	const x = useMotionValue(-100);
	const y = useMotionValue(-100);
	const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
	const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

	useEffect(() => {
		const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!fine || reduce) return;
		setEnabled(true);

		const onMove = (e: PointerEvent) => {
			x.set(e.clientX);
			y.set(e.clientY);
			const el = e.target as HTMLElement | null;
			const explicit = el?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor as
				Mode | undefined;
			if (explicit) setMode(explicit);
			else if (el?.closest('a, button, [role="button"], select, label, summary'))
				setMode('link');
			else if (el?.closest('input, textarea')) setMode('text');
			else setMode('default');
		};
		const onLeave = () => setMode('hidden');

		window.addEventListener('pointermove', onMove, { passive: true });
		document.documentElement.addEventListener('pointerleave', onLeave);
		return () => {
			window.removeEventListener('pointermove', onMove);
			document.documentElement.removeEventListener('pointerleave', onLeave);
		};
	}, [x, y]);

	if (!enabled) return null;

	const size = mode === 'view' ? 84 : mode === 'link' ? 48 : mode === 'text' ? 6 : 28;

	return (
		<motion.div
			aria-hidden
			className="cursor-ring pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full mix-blend-difference"
			style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
			animate={{
				width: size,
				height: size,
				opacity: mode === 'hidden' ? 0 : 1,
				backgroundColor: mode === 'view' ? 'rgb(255,255,255)' : 'rgba(255,255,255,0)',
				borderWidth: mode === 'view' ? 0 : 1.5,
			}}
			transition={{ type: 'spring', stiffness: 400, damping: 30 }}
		>
			<div
				className="absolute inset-0 rounded-full border-[1.5px] border-white"
				style={{ opacity: mode === 'view' ? 0 : 1 }}
			/>
			{mode === 'view' && (
				<span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-black">
					View
				</span>
			)}
		</motion.div>
	);
}
