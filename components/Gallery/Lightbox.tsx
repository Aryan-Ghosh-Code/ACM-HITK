'use client';

import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export type Photo = { src: string; alt: string };

export function Lightbox({
	photos,
	index,
	title,
	subtitle,
	onClose,
	onIndexChange,
	autoplay = false,
}: {
	photos: Photo[];
	index: number | null;
	title: string;
	subtitle?: string;
	onClose: () => void;
	onIndexChange: (i: number) => void;
	autoplay?: boolean;
}) {
	const [dir, setDir] = useState(0);
	const [playing, setPlaying] = useState(autoplay);
	const thumbs = useRef<HTMLDivElement>(null);
	const [mounted, setMounted] = useState(false);
	const open = index !== null;
	useEffect(() => setMounted(true), []);

	useEffect(() => setPlaying(autoplay), [autoplay, open]);

	const go = useCallback(
		(delta: number) => {
			if (index === null) return;
			setDir(delta);
			onIndexChange((index + delta + photos.length) % photos.length);
		},
		[index, photos.length, onIndexChange]
	);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
			if (e.key === 'ArrowRight') go(1);
			if (e.key === 'ArrowLeft') go(-1);
			if (e.key === ' ') {
				e.preventDefault();
				setPlaying((p) => !p);
			}
		};
		window.addEventListener('keydown', onKey);
		document.body.style.overflow = 'hidden';
		return () => {
			window.removeEventListener('keydown', onKey);
			document.body.style.overflow = '';
		};
	}, [open, go, onClose]);

	useEffect(() => {
		if (!playing || !open) return;
		const id = setTimeout(() => go(1), 3500);
		return () => clearTimeout(id);
	}, [playing, open, index, go]);

	useEffect(() => {
		if (index === null) return;
		thumbs.current
			?.querySelector<HTMLElement>(`[data-thumb="${index}"]`)
			?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
	}, [index]);

	if (!mounted) return null;

	return createPortal(
		<AnimatePresence>
			{open && (
				<motion.div
					className="fixed inset-0 z-[80] flex flex-col bg-ink text-ink-foreground"
					initial={{ opacity: 0, scale: 0.98 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0.98 }}
					transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
					role="dialog"
					aria-modal="true"
					aria-label={`${title}, photo viewer`}
				>
					{/* Top bar */}
					<div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
						<div className="min-w-0">
							<p className="truncate font-display text-base font-semibold sm:text-lg">
								{title}
							</p>
							{subtitle && (
								<p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-foreground/50">
									{subtitle}
								</p>
							)}
						</div>
						<div className="flex shrink-0 items-center gap-2">
							<span className="mr-2 font-mono text-sm tabular-nums text-ink-foreground/70">
								{String(index + 1).padStart(2, '0')} /{' '}
								{String(photos.length).padStart(2, '0')}
							</span>
							<button
								type="button"
								onClick={() => setPlaying((p) => !p)}
								className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-foreground/20 transition-colors hover:bg-ink-foreground hover:text-ink"
								aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
							>
								{playing ? (
									<Pause className="h-4 w-4" />
								) : (
									<Play className="h-4 w-4" />
								)}
							</button>
							<button
								type="button"
								onClick={onClose}
								className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-foreground/20 transition-colors hover:bg-ink-foreground hover:text-ink"
								aria-label="Close viewer"
							>
								<X className="h-4 w-4" />
							</button>
						</div>
					</div>

					{/* Slideshow progress */}
					<div className="h-[2px] w-full bg-ink-foreground/10">
						{playing && (
							<motion.div
								key={index}
								className="h-full origin-left bg-primary"
								initial={{ scaleX: 0 }}
								animate={{ scaleX: 1 }}
								transition={{ duration: 3.5, ease: 'linear' }}
							/>
						)}
					</div>

					{/* Stage */}
					<div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-20">
						<AnimatePresence initial={false} custom={dir} mode="popLayout">
							<motion.img
								key={photos[index].src}
								src={photos[index].src}
								alt={photos[index].alt}
								custom={dir}
								variants={{
									enter: (d: number) => ({
										x: d >= 0 ? 80 : -80,
										opacity: 0,
										scale: 0.98,
									}),
									center: { x: 0, opacity: 1, scale: 1 },
									exit: (d: number) => ({
										x: d >= 0 ? -80 : 80,
										opacity: 0,
										scale: 0.98,
									}),
								}}
								initial="enter"
								animate="center"
								exit="exit"
								transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
								drag="x"
								dragConstraints={{ left: 0, right: 0 }}
								dragElastic={0.6}
								onDragEnd={(_, info) => {
									if (info.offset.x < -80) go(1);
									else if (info.offset.x > 80) go(-1);
								}}
								className="max-h-[calc(100svh-220px)] max-w-full cursor-grab select-none rounded-lg object-contain active:cursor-grabbing"
								draggable={false}
							/>
						</AnimatePresence>

						<button
							type="button"
							onClick={() => go(-1)}
							className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ink-foreground/20 bg-ink transition-colors hover:bg-ink-foreground hover:text-ink sm:inline-flex"
							aria-label="Previous photo"
						>
							<ChevronLeft className="h-5 w-5" />
						</button>
						<button
							type="button"
							onClick={() => go(1)}
							className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ink-foreground/20 bg-ink transition-colors hover:bg-ink-foreground hover:text-ink sm:inline-flex"
							aria-label="Next photo"
						>
							<ChevronRight className="h-5 w-5" />
						</button>
					</div>

					{/* Thumbnails */}
					<div
						ref={thumbs}
						className="flex gap-2 overflow-x-auto px-4 py-4 sm:px-6 [scrollbar-width:none]"
					>
						{photos.map((p, i) => (
							<button
								key={p.src}
								type="button"
								data-thumb={i}
								onClick={() => {
									setDir(i > index ? 1 : -1);
									onIndexChange(i);
								}}
								className={cn(
									'relative h-14 w-20 shrink-0 overflow-hidden rounded-md transition-all duration-300 sm:h-16 sm:w-24',
									i === index
										? 'opacity-100 ring-2 ring-primary ring-offset-2 ring-offset-ink'
										: 'opacity-40 hover:opacity-80'
								)}
								aria-label={`Show photo ${i + 1}`}
							>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img
									src={p.src}
									alt=""
									loading="lazy"
									className="h-full w-full object-cover"
								/>
							</button>
						))}
					</div>
				</motion.div>
			)}
		</AnimatePresence>,
		document.body
	);
}
