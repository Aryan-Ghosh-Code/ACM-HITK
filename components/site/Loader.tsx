'use client';

import { EASE_OUT } from '@/components/motion';
import { markSiteReady } from '@/lib/site-ready';
import { AnimatePresence, animate, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const MIN_DURATION = 1.5; // seconds the counter takes, at minimum

/**
 * Intro loader: the chapter's diamond mark draws itself while a counter
 * runs to 100, then the curtain lifts in two layers.
 */
export function Loader() {
	const [visible, setVisible] = useState(true);
	const [count, setCount] = useState(0);

	useEffect(() => {
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce) {
			setVisible(false);
			markSiteReady();
			return;
		}

		document.documentElement.style.overflow = 'hidden';
		let cancelled = false;

		const fontsReady = Promise.race([
			(document as Document & { fonts?: FontFaceSet }).fonts?.ready ?? Promise.resolve(),
			new Promise((r) => setTimeout(r, 2500)),
		]);

		const counter = animate(0, 100, {
			duration: MIN_DURATION,
			ease: [0.6, 0, 0.2, 1],
			onUpdate: (v) => setCount(Math.round(v)),
		});

		Promise.all([counter, fontsReady]).then(() => {
			if (cancelled) return;
			setTimeout(() => {
				setVisible(false);
				document.documentElement.style.overflow = '';
				setTimeout(markSiteReady, 250);
			}, 180);
		});

		return () => {
			cancelled = true;
			counter.stop();
			document.documentElement.style.overflow = '';
		};
	}, []);

	return (
		<AnimatePresence>
			{visible && (
				<motion.div
					key="loader"
					className="site-loader fixed inset-0 z-[100]"
					aria-hidden
					exit={{ transition: { duration: 1.1 } }}
				>
					{/* Second curtain layer (brand blue) trails the first */}
					<motion.div
						className="absolute inset-0 bg-primary"
						exit={{ y: '-100%' }}
						transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.12 }}
					/>
					<motion.div
						className="absolute inset-0 flex flex-col bg-ink text-ink-foreground"
						exit={{ y: '-100%' }}
						transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
					>
						<div className="absolute inset-0 bg-dots opacity-[0.12] [--border:0_0%_100%]" />

						{/* Top row */}
						<div className="relative flex items-center justify-between px-6 pt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-foreground/50 sm:px-10 sm:pt-8">
							<span>Est. 2011</span>
							<span>Kolkata, IN</span>
						</div>

						{/* Mark */}
						<div className="relative flex flex-1 items-center justify-center">
							<svg
								viewBox="0 0 200 200"
								className="h-40 w-40 sm:h-52 sm:w-52"
								fill="none"
								strokeLinecap="round"
							>
								{/* orbiting shapes */}
								<g className="loader-orbit">
									<circle cx="100" cy="8" r="5" fill="hsl(var(--highlight))" />
									<rect
										x="187"
										y="95"
										width="10"
										height="10"
										fill="none"
										stroke="hsl(var(--primary))"
										strokeWidth="2"
									/>
									<path
										d="M100 186 l6 10 h-12 z"
										fill="none"
										stroke="currentColor"
										strokeOpacity="0.6"
										strokeWidth="2"
									/>
								</g>
								<path
									d="M100 22 L178 100 L100 178 L22 100 Z"
									pathLength={1}
									className="loader-draw"
									stroke="hsl(var(--primary))"
									strokeWidth="3"
								/>
								<circle
									cx="100"
									cy="100"
									r="44"
									pathLength={1}
									className="loader-draw"
									style={{ animationDelay: '0.35s' }}
									stroke="currentColor"
									strokeOpacity="0.9"
									strokeWidth="2"
								/>
								<g className="loader-pop" style={{ animationDelay: '0.75s' }}>
									<text
										x="100"
										y="103"
										textAnchor="middle"
										fill="currentColor"
										style={{
											font: '700 32px var(--font-display), system-ui, sans-serif',
											letterSpacing: '-1px',
										}}
									>
										acm
									</text>
									<text
										x="101"
										y="124"
										textAnchor="middle"
										fill="hsl(var(--primary))"
										style={{
											font: '600 12px var(--font-mono), ui-monospace, monospace',
											letterSpacing: '4px',
										}}
									>
										HITK
									</text>
								</g>
							</svg>
						</div>

						{/* Bottom row */}
						<div className="relative flex items-end justify-between gap-6 px-6 pb-8 sm:px-10 sm:pb-10">
							<div className="overflow-hidden">
								<motion.p
									initial={{ y: '100%' }}
									animate={{ y: 0 }}
									transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
									className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] text-ink-foreground/50 sm:text-[11px] sm:tracking-[0.25em]"
								>
									Heritage Institute of Technology
								</motion.p>
								<motion.p
									initial={{ y: '110%' }}
									animate={{ y: 0 }}
									transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 }}
									className="mt-1 font-display text-xl font-semibold sm:text-2xl"
								>
									ACM Student Chapter
								</motion.p>
							</div>
							<div className="font-mono text-5xl font-medium tabular-nums leading-none sm:text-7xl">
								{String(count).padStart(3, '0')}
							</div>
						</div>

						{/* Progress rule */}
						<div className="relative h-[3px] w-full bg-ink-foreground/10">
							<div
								className="h-full bg-primary"
								style={{ width: `${count}%`, transition: 'width 80ms linear' }}
							/>
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
