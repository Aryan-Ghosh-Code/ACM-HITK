'use client';

import { Lightbox, Photo } from '@/components/Gallery/Lightbox';
import { EASE_OUT, Reveal } from '@/components/motion';
import { CtaBand, PageHeader } from '@/components/site/sections';
import { gallerySections } from '@/lib/gallery';
import { cn } from '@/lib/utils';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Check, Play, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

const sections = gallerySections;

const srcOf = (path: string, img: string) => `/webp/events${path}/${img}`;

function Tile({ photo, index, onOpen }: { photo: Photo; index: number; onOpen: () => void }) {
	const [loaded, setLoaded] = useState(false);
	const imgRef = useRef<HTMLImageElement>(null);
	// Images can finish loading before hydration attaches onLoad.
	useEffect(() => {
		if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoaded(true);
	}, []);
	return (
		<motion.button
			type="button"
			onClick={onOpen}
			data-cursor="view"
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.15 }}
			transition={{ duration: 0.7, ease: EASE_OUT, delay: (index % 3) * 0.08 }}
			className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-border bg-muted text-left"
			aria-label={`Open ${photo.alt}`}
		>
			{!loaded && <div className="aspect-[4/3] w-full animate-skeleton-pulse bg-muted" />}
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				ref={imgRef}
				src={photo.src}
				alt={photo.alt}
				loading={index < 6 ? 'eager' : 'lazy'}
				onLoad={() => setLoaded(true)}
				className={cn(
					'block h-auto w-full transition-all duration-700 ease-out group-hover:scale-[1.04]',
					loaded ? 'opacity-100' : 'absolute inset-0 opacity-0'
				)}
			/>
			<span className="absolute left-3 top-3 rounded-full bg-background px-2.5 py-1 font-mono text-[10px] text-foreground opacity-0 transition-all duration-300 group-hover:opacity-100">
				{String(index + 1).padStart(2, '0')}
			</span>
			<span className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-inset ring-primary transition-all duration-300 group-hover:ring-4" />
		</motion.button>
	);
}

function MobileFilter({
	yearIdx,
	albumIdx,
	onYear,
	onAlbum,
	albumRef,
}: {
	yearIdx: number;
	albumIdx: number;
	onYear: (i: number) => void;
	onAlbum: (i: number) => void;
	albumRef: React.RefObject<HTMLDivElement | null>;
}) {
	const [open, setOpen] = useState(false);
	const [summaryVisible, setSummaryVisible] = useState(true);
	const [albumVisible, setAlbumVisible] = useState(false);
	const summaryRef = useRef<HTMLButtonElement>(null);
	const section = sections[yearIdx];
	const album = section.events[albumIdx];

	// Floating pill: shown while browsing photos once the summary card is off-screen.
	useEffect(() => {
		const io1 = new IntersectionObserver(([e]) => setSummaryVisible(e.isIntersecting));
		const io2 = new IntersectionObserver(([e]) => setAlbumVisible(e.isIntersecting), {
			rootMargin: '0px 0px -30% 0px',
		});
		if (summaryRef.current) io1.observe(summaryRef.current);
		if (albumRef.current) io2.observe(albumRef.current);
		return () => {
			io1.disconnect();
			io2.disconnect();
		};
	}, [albumRef]);

	useEffect(() => {
		if (!open) return;
		const prev = document.documentElement.style.overflow;
		document.documentElement.style.overflow = 'hidden';
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
		window.addEventListener('keydown', onKey);
		return () => {
			document.documentElement.style.overflow = prev;
			window.removeEventListener('keydown', onKey);
		};
	}, [open]);

	const showPill = !open && !summaryVisible && albumVisible;

	return (
		<div className="md:hidden">
			{/* Summary: the album you are looking at */}
			<button
				ref={summaryRef}
				type="button"
				onClick={() => setOpen(true)}
				className="group relative flex w-full items-center gap-4 overflow-hidden rounded-3xl border border-border bg-card p-2.5 pr-3 text-left"
			>
				<span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src={srcOf(album.path, album.images[0])}
						alt=""
						className="h-full w-full object-cover"
					/>
				</span>
				<span className="min-w-0 flex-1">
					<span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
						<span className="h-1.5 w-1.5 rounded-full bg-primary" />
						Now viewing
					</span>
					<span className="mt-1 block truncate font-display text-lg font-semibold leading-tight tracking-tight">
						{album.name}
					</span>
					<span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
						{album.date ? `${section.year} · ${album.date}` : section.year}
					</span>
				</span>
				<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 group-active:scale-90">
					<SlidersHorizontal className="h-4 w-4" />
				</span>
			</button>

			{/* Floating quick-switch pill */}
			<AnimatePresence>
				{showPill && (
					<motion.button
						type="button"
						onClick={() => setOpen(true)}
						initial={{ y: 80, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						exit={{ y: 80, opacity: 0 }}
						transition={{ type: 'spring', stiffness: 380, damping: 32 }}
						className="fixed inset-x-0 bottom-5 z-40 mx-auto flex w-max max-w-[calc(100vw-2.5rem)] items-center gap-3 rounded-full bg-foreground py-2 pl-2 pr-5 text-background shadow-2xl"
					>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src={srcOf(album.path, album.images[0])}
							alt=""
							className="h-9 w-9 rounded-full object-cover"
						/>
						<span className="max-w-[46vw] truncate text-sm font-medium">
							{album.name}
						</span>
						<span className="flex items-center gap-1.5 border-l border-background/20 pl-3 font-mono text-[10px] uppercase tracking-[0.14em]">
							<SlidersHorizontal className="h-3.5 w-3.5" />
							Switch
						</span>
					</motion.button>
				)}
			</AnimatePresence>

			{/* Bottom sheet */}
			<AnimatePresence>
				{open && (
					<>
						<motion.div
							key="scrim"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={() => setOpen(false)}
							className="fixed inset-0 z-[60] bg-black/60"
						/>
						<motion.div
							key="sheet"
							role="dialog"
							aria-modal="true"
							aria-label="Browse albums"
							initial={{ y: '100%' }}
							animate={{ y: 0 }}
							exit={{ y: '100%' }}
							transition={{ type: 'spring', stiffness: 320, damping: 34 }}
							drag="y"
							dragConstraints={{ top: 0, bottom: 0 }}
							dragElastic={{ top: 0, bottom: 0.6 }}
							onDragEnd={(_, info) => {
								if (info.offset.y > 120 || info.velocity.y > 600) setOpen(false);
							}}
							className="fixed inset-x-0 bottom-0 z-[61] flex max-h-[88svh] flex-col rounded-t-[2rem] border-t border-border bg-card"
						>
							<div className="flex justify-center pb-1 pt-3">
								<span className="h-1.5 w-12 rounded-full bg-muted-foreground/30" />
							</div>
							<div className="flex items-center justify-between px-5 pb-4 pt-2">
								<div>
									<p className="eyebrow">Browse</p>
									<p className="mt-1 font-display text-2xl font-semibold tracking-tight">
										The archive
									</p>
								</div>
								<button
									type="button"
									onClick={() => setOpen(false)}
									className="flex h-10 w-10 items-center justify-center rounded-full border border-border"
									aria-label="Close"
								>
									<X className="h-4 w-4" />
								</button>
							</div>

							{/* Session segmented control */}
							<div className="px-5">
								<LayoutGroup id="sheet-years">
									<div className="grid grid-cols-4 gap-1 rounded-full bg-muted p-1">
										{sections.map((s, i) => {
											const active = i === yearIdx;
											return (
												<button
													key={s.year}
													type="button"
													onClick={() => onYear(i)}
													className={cn(
														'relative rounded-full py-2 font-mono text-[11px] font-medium transition-colors',
														active
															? 'text-background'
															: 'text-muted-foreground'
													)}
												>
													{active && (
														<motion.span
															layoutId="sheet-year"
															className="absolute inset-0 rounded-full bg-foreground"
															transition={{
																type: 'spring',
																stiffness: 420,
																damping: 34,
															}}
														/>
													)}
													<span className="relative">{s.year}</span>
												</button>
											);
										})}
									</div>
								</LayoutGroup>
							</div>

							{/* Albums */}
							<div
								className="mt-4 flex-1 overflow-y-auto overscroll-contain px-5 pb-8"
								onPointerDown={(e) => e.stopPropagation()}
							>
								<AnimatePresence mode="wait">
									<motion.div
										key={section.year}
										initial={{ opacity: 0, x: 24 }}
										animate={{ opacity: 1, x: 0 }}
										exit={{ opacity: 0, x: -24 }}
										transition={{ duration: 0.25 }}
										className="grid grid-cols-2 gap-3"
									>
										{section.events.map((ev, i) => {
											const active = i === albumIdx;
											return (
												<motion.button
													key={ev.path + ev.name}
													type="button"
													initial={{ opacity: 0, y: 14 }}
													animate={{ opacity: 1, y: 0 }}
													transition={{
														delay: i * 0.04,
														duration: 0.35,
														ease: EASE_OUT,
													}}
													onClick={() => {
														setOpen(false);
														onAlbum(i);
													}}
													className={cn(
														'group relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted text-left',
														active &&
															'ring-2 ring-primary ring-offset-2 ring-offset-card'
													)}
												>
													{/* eslint-disable-next-line @next/next/no-img-element */}
													<img
														src={srcOf(ev.path, ev.images[0])}
														alt=""
														loading="lazy"
														className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-active:scale-105"
													/>
													{active && (
														<span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
															<Check className="h-4 w-4" />
														</span>
													)}
													<span className="absolute inset-x-2 bottom-2 rounded-xl bg-background/95 p-2.5">
														<span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
															{ev.date}
														</span>
														<span
															className={cn(
																'mt-0.5 line-clamp-2 block text-[13px] font-semibold leading-snug',
																active && 'text-primary'
															)}
														>
															{ev.name}
														</span>
													</span>
												</motion.button>
											);
										})}
									</motion.div>
								</AnimatePresence>
							</div>
						</motion.div>
					</>
				)}
			</AnimatePresence>
		</div>
	);
}

export default function PhotoGallery() {
	const [yearIdx, setYearIdx] = useState(0);
	const [albumIdx, setAlbumIdx] = useState(0);
	const [lightbox, setLightbox] = useState<number | null>(null);
	const [autoplay, setAutoplay] = useState(false);
	const albumTop = useRef<HTMLDivElement>(null);

	const section = sections[yearIdx];
	const album = section.events[albumIdx];
	const photos: Photo[] = useMemo(
		() =>
			album.images.map((img, i) => ({
				src: srcOf(album.path, img),
				alt: `${album.name}, photo ${i + 1}`,
			})),
		[album]
	);

	const pickAlbum = (i: number) => {
		setAlbumIdx(i);
		requestAnimationFrame(() =>
			albumTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
		);
	};

	return (
		<>
			<PageHeader
				path="photo-gallery"
				index="05"
				title="Through the lens."
				highlight={['lens']}
				description="Talks, contests, fests and the people who made them happen, a visual archive of the chapter, session by session."
			/>

			<section className="container-page py-16 md:py-24">
				{/* Phone: everything tucked into one collapsible filter */}
				<MobileFilter
					yearIdx={yearIdx}
					albumIdx={albumIdx}
					onYear={(i) => {
						setYearIdx(i);
						setAlbumIdx(0);
					}}
					onAlbum={pickAlbum}
					albumRef={albumTop}
				/>

				{/* Session tabs */}
				<Reveal className="hidden md:flex md:items-end md:justify-between">
					<div>
						<p className="eyebrow">Academic session</p>
						<LayoutGroup id="years">
							<div className="mt-4 flex flex-wrap gap-2" role="tablist">
								{sections.map((s, i) => {
									const active = i === yearIdx;
									return (
										<button
											key={s.year}
											type="button"
											role="tab"
											aria-selected={active}
											onClick={() => {
												setYearIdx(i);
												setAlbumIdx(0);
											}}
											className={cn(
												'relative rounded-full border px-5 py-2.5 font-display text-lg font-semibold tracking-tight transition-colors',
												active
													? 'border-foreground text-background'
													: 'border-border text-muted-foreground hover:text-foreground'
											)}
										>
											{active && (
												<motion.span
													layoutId="year-pill"
													className="absolute inset-0 rounded-full bg-foreground"
													transition={{
														type: 'spring',
														stiffness: 380,
														damping: 32,
													}}
												/>
											)}
											<span className="relative">{s.year}</span>
										</button>
									);
								})}
							</div>
						</LayoutGroup>
					</div>
				</Reveal>

				{/* Albums */}
				<AnimatePresence mode="wait">
					<motion.div
						key={section.year}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
						transition={{ duration: 0.45, ease: EASE_OUT }}
						className="mt-10 hidden gap-4 md:grid md:grid-cols-3 lg:grid-cols-4"
					>
						{section.events.map((ev, i) => {
							const active = i === albumIdx;
							return (
								<motion.button
									key={ev.path + ev.name}
									type="button"
									onClick={() => pickAlbum(i)}
									initial={{ opacity: 0, y: 24 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.5, ease: EASE_OUT, delay: i * 0.05 }}
									className={cn(
										'group overflow-hidden rounded-2xl border bg-card text-left transition-colors',
										active
											? 'border-primary ring-2 ring-primary'
											: 'border-border hover:border-foreground/40'
									)}
								>
									<div className="relative aspect-[16/10] overflow-hidden bg-muted">
										{/* eslint-disable-next-line @next/next/no-img-element */}
										<img
											src={srcOf(ev.path, ev.images[0])}
											alt=""
											loading="lazy"
											className={cn(
												'h-full w-full object-cover transition-all duration-700 group-hover:scale-105',
												!active && 'grayscale-[40%] group-hover:grayscale-0'
											)}
										/>
										{active && (
											<span className="absolute bottom-2 left-2 rounded-full bg-primary px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-primary-foreground">
												Viewing
											</span>
										)}
									</div>
									<div className="p-4">
										<p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
											{ev.date}
										</p>
										<p
											className={cn(
												'mt-1 line-clamp-2 font-display font-semibold leading-snug tracking-tight',
												active && 'text-primary'
											)}
										>
											{ev.name}
										</p>
									</div>
								</motion.button>
							);
						})}
					</motion.div>
				</AnimatePresence>

				{/* Album view */}
				<div ref={albumTop} className="scroll-mt-28 pt-10 md:pt-20">
					<AnimatePresence mode="wait">
						<motion.div
							key={section.year + album.path + album.name}
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.3 }}
						>
							<div className="mb-10 flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
								<div className="max-w-3xl">
									<p className="eyebrow">{album.date || section.year}</p>
									<motion.h2
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.6, ease: EASE_OUT }}
										className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-5xl"
									>
										{album.name}
									</motion.h2>
								</div>
								<button
									type="button"
									onClick={() => {
										setAutoplay(true);
										setLightbox(0);
									}}
									className="group inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground md:self-auto"
								>
									<Play className="h-4 w-4" />
									Play slideshow
								</button>
							</div>

							<div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
								{photos.map((p, i) => (
									<Tile
										key={p.src}
										photo={p}
										index={i}
										onOpen={() => {
											setAutoplay(false);
											setLightbox(i);
										}}
									/>
								))}
							</div>
						</motion.div>
					</AnimatePresence>
				</div>
			</section>

			<CtaBand
				eyebrow="Be in the next album"
				title="The best seat is in the frame."
				description="Join the chapter and show up, the next set of photos could have you in it."
				primary={{ label: 'Join us', href: '/join' }}
				secondary={{ label: 'Upcoming events', href: '/events' }}
			/>

			<Lightbox
				photos={photos}
				index={lightbox}
				title={album.name}
				subtitle={album.date || section.year}
				autoplay={autoplay}
				onClose={() => setLightbox(null)}
				onIndexChange={setLightbox}
			/>
		</>
	);
}
