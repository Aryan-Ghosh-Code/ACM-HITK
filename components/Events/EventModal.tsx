'use client';

import { TypeTag } from '@/components/Events/EventCard';
import { EventDetails } from '@/components/Events/EventDetails';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { cardText, formatMoney, sessionOf } from '@/lib/events';
import { cn } from '@/lib/utils';
import { Event } from '@/types';
import { format, parseISO } from 'date-fns';
import { AnimatePresence, motion } from 'framer-motion';
import {
	ArrowUpRight,
	Calendar,
	ChevronLeft,
	ChevronRight,
	Clock,
	FileText,
	MapPin,
	Maximize2,
	Trophy,
	X,
} from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

type EventModalProps = {
	isOpen: boolean;
	onClose: () => void;
	event: Event | null;
};

function MetaItem({
	icon: Icon,
	label,
	children,
}: {
	icon: typeof Calendar;
	label: string;
	children: React.ReactNode;
}) {
	return (
		<div className="min-w-0">
			<p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
				<Icon className="h-3 w-3 text-primary" />
				{label}
			</p>
			<p className="mt-1.5 text-[15px] font-medium leading-snug text-foreground">
				{children}
			</p>
		</div>
	);
}

/**
 * Posters sit on a dotted "pinboard" at their natural aspect ratio, pinned
 * with a strip of tape and a slight tilt, so portrait and landscape posters
 * both look intentional instead of letterboxed. Clicking one opens it at
 * full size inside the dialog.
 */
function PosterBoard({
	banners,
	title,
	onZoom,
}: {
	banners: string[];
	title: string;
	onZoom: (i: number) => void;
}) {
	const tilt = ['-rotate-[1.5deg]', 'rotate-[1.2deg]', '-rotate-[0.8deg]', 'rotate-[1.8deg]'];
	const many = banners.length > 1;
	const track = useRef<HTMLDivElement>(null);
	const drag = useRef({ down: false, moved: false, x: 0, left: 0, from: 0 });
	const [active, setActive] = useState(0);

	const goTo = (i: number) => {
		const el = track.current;
		const item = el?.children[Math.max(0, Math.min(banners.length - 1, i))] as HTMLElement;
		if (!el || !item) return;
		el.scrollTo({
			left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2,
			behavior: 'smooth',
		});
	};

	const onScroll = () => {
		const el = track.current;
		if (!el) return;
		if (el.scrollLeft <= 8) return setActive(0);
		if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 8)
			return setActive(banners.length - 1);
		const mid = el.scrollLeft + el.clientWidth / 2;
		const dist = Array.from(el.children as HTMLCollectionOf<HTMLElement>).map((c) =>
			Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid)
		);
		setActive(dist.indexOf(Math.min(...dist)));
	};

	// Touch swipes scroll natively; this adds click-and-drag for a mouse.
	const endDrag = (x: number) => {
		const d = drag.current;
		if (!d.down) return;
		d.down = false;
		if (d.moved && Math.abs(x - d.x) > 40) goTo(d.from + (x < d.x ? 1 : -1));
		else if (d.moved) goTo(d.from);
	};

	const arrow =
		'inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30';

	return (
		<div className="relative overflow-hidden">
			<div
				ref={track}
				onScroll={many ? onScroll : undefined}
				onPointerDown={(e) => {
					if (!many || e.pointerType !== 'mouse' || e.button !== 0) return;
					drag.current = {
						down: true,
						moved: false,
						x: e.clientX,
						left: e.currentTarget.scrollLeft,
						from: active,
					};
				}}
				onPointerMove={(e) => {
					const d = drag.current;
					if (!d.down) return;
					if (!d.moved && Math.abs(e.clientX - d.x) > 6) {
						d.moved = true;
						e.currentTarget.setPointerCapture(e.pointerId);
						e.currentTarget.style.scrollSnapType = 'none';
					}
					if (d.moved) e.currentTarget.scrollLeft = d.left - (e.clientX - d.x);
				}}
				onPointerUp={(e) => {
					e.currentTarget.style.scrollSnapType = '';
					endDrag(e.clientX);
				}}
				onPointerCancel={(e) => {
					e.currentTarget.style.scrollSnapType = '';
					drag.current.down = false;
				}}
				onDragStart={(e) => e.preventDefault()}
				className={cn(
					'relative flex gap-8 px-6 pb-6 pt-10 sm:px-10',
					many
						? 'cursor-grab snap-x snap-mandatory select-none overflow-x-auto [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden'
						: 'justify-center'
				)}
			>
				{banners.map((src, i) => (
					<button
						key={src}
						type="button"
						data-cursor="view"
						onClick={() => {
							// A drag must not open the zoom view.
							if (drag.current.moved) drag.current.moved = false;
							else onZoom(i);
						}}
						className={cn(
							'group relative shrink-0 snap-center transition-transform duration-500 ease-out hover:rotate-0 hover:scale-[1.02]',
							tilt[i % tilt.length]
						)}
						aria-label={`Enlarge poster ${i + 1}`}
					>
						{/* tape */}
						<span
							aria-hidden
							className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-[-4deg] bg-highlight/80"
						/>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src={src}
							alt={`${title}, poster ${i + 1}`}
							className={cn(
								'block w-auto rounded-md border-[6px] border-background object-contain shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]',
								banners.length > 1
									? 'max-h-[42vh] max-w-[78vw] sm:max-w-[520px]'
									: 'max-h-[46vh] max-w-full'
							)}
						/>
						<span className="absolute bottom-3 right-3 flex h-9 w-9 scale-0 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:scale-100">
							<Maximize2 className="h-4 w-4" />
						</span>
					</button>
				))}
			</div>
			{many ? (
				<div className="flex items-center justify-center gap-4 pb-4">
					<button
						type="button"
						onClick={() => goTo(active - 1)}
						disabled={active === 0}
						aria-label="Previous poster"
						className={arrow}
					>
						<ChevronLeft className="h-4 w-4" />
					</button>
					<span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
						Poster {active + 1} of {banners.length}
					</span>
					<button
						type="button"
						onClick={() => goTo(active + 1)}
						disabled={active === banners.length - 1}
						aria-label="Next poster"
						className={arrow}
					>
						<ChevronRight className="h-4 w-4" />
					</button>
				</div>
			) : (
				<p className="relative pb-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
					Tap the poster to enlarge
				</p>
			)}
		</div>
	);
}

function PosterZoom({
	banners,
	index,
	title,
	onClose,
	onIndex,
}: {
	banners: string[];
	index: number | null;
	title: string;
	onClose: () => void;
	onIndex: (i: number) => void;
}) {
	const many = banners.length > 1;
	return (
		<AnimatePresence>
			{index !== null && (
				<motion.div
					key="zoom"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.25 }}
					className="absolute inset-0 z-30 flex items-center justify-center bg-ink/95 p-4 sm:p-8"
					onClick={onClose}
				>
					<motion.img
						key={banners[index]}
						src={banners[index]}
						alt={`${title}, poster ${index + 1}`}
						initial={{ scale: 0.92, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						exit={{ scale: 0.96, opacity: 0 }}
						transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
						className="max-h-full max-w-full rounded-md object-contain"
						onClick={(e) => e.stopPropagation()}
					/>
					<button
						type="button"
						onClick={onClose}
						className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-foreground text-ink"
						aria-label="Close poster"
					>
						<X className="h-4 w-4" />
					</button>
					{many && (
						<>
							<button
								type="button"
								onClick={(e) => {
									e.stopPropagation();
									onIndex((index - 1 + banners.length) % banners.length);
								}}
								className="absolute left-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ink-foreground/30 text-ink-foreground hover:bg-ink-foreground hover:text-ink"
								aria-label="Previous poster"
							>
								<ChevronLeft className="h-4 w-4" />
							</button>
							<button
								type="button"
								onClick={(e) => {
									e.stopPropagation();
									onIndex((index + 1) % banners.length);
								}}
								className="absolute right-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ink-foreground/30 text-ink-foreground hover:bg-ink-foreground hover:text-ink"
								aria-label="Next poster"
							>
								<ChevronRight className="h-4 w-4" />
							</button>
						</>
					)}
				</motion.div>
			)}
		</AnimatePresence>
	);
}

export function EventModal({ isOpen, onClose, event: incoming }: EventModalProps) {
	// Keep the last event while the dialog plays its closing animation.
	const [event, setEvent] = useState(incoming);
	useEffect(() => {
		if (incoming) setEvent(incoming);
	}, [incoming]);
	const [now, setNow] = useState<number | null>(null);
	const [zoom, setZoom] = useState<number | null>(null);
	useEffect(() => {
		setNow(Date.now());
		setZoom(null);
	}, [isOpen, incoming]);

	if (!event) return null;

	const getFileType = (url: string) =>
		url.split('.').pop()?.split('?')[0]?.toUpperCase() || 'FILE';
	const banners = event.bannerImages ?? [];
	const deadline = event.registration_deadline ? new Date(event.registration_deadline) : null;
	const deadlinePassed = !!deadline && now !== null && now > deadline.getTime();
	const canRegister = event.status === 'open' && !!event.registration_link && !deadlinePassed;

	return (
		<Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
			<DialogContent
				hideCloseButton
				onEscapeKeyDown={(e) => {
					if (zoom !== null) {
						e.preventDefault();
						setZoom(null);
					}
				}}
				className="max-h-[92vh] w-[95vw] max-w-4xl gap-0 overflow-hidden rounded-3xl border-border p-0 sm:rounded-3xl"
			>
				<div className="relative max-h-[92vh] overflow-y-auto overscroll-contain">
					{/* Header */}
					<div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-border bg-background/95 p-5 backdrop-blur-sm sm:px-8 sm:py-6">
						<div className="min-w-0">
							<div className="flex flex-wrap items-center gap-3">
								<TypeTag>{event.type}</TypeTag>
								{sessionOf(event) && (
									<span className="font-mono text-[11px] text-muted-foreground">
										Session {sessionOf(event)}
									</span>
								)}
							</div>
							<DialogTitle className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
								{event.title.trim()}
							</DialogTitle>
							<DialogDescription className="sr-only">
								{cardText(event) || event.type}
							</DialogDescription>
						</div>
						<button
							type="button"
							onClick={onClose}
							className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background"
							aria-label="Close"
						>
							<X className="h-4 w-4" />
						</button>
					</div>

					{/* Visual */}
					{banners.length > 0 ? (
						<PosterBoard
							banners={banners}
							title={event.title.trim()}
							onZoom={setZoom}
						/>
					) : (
						<div className="relative flex h-44 items-end overflow-hidden border-b border-border bg-ink p-6 text-ink-foreground sm:px-8">
							<div className="absolute inset-0 bg-dots opacity-20 [--border:0_0%_100%]" />
							<div className="absolute -right-10 -top-24 h-64 w-64 rotate-45 rounded-[3rem] border-2 border-primary/60" />
							<div className="absolute right-40 top-8 h-4 w-4 rounded-full bg-highlight" />
							<p className="relative font-mono text-xs uppercase tracking-[0.2em] text-ink-foreground/60">
								{event.type}
							</p>
						</div>
					)}

					{/* Content */}
					<div className="space-y-10 p-5 sm:p-8">
						<div className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-5 lg:grid-cols-4">
							<MetaItem icon={Calendar} label="Date">
								{event.displayDate || event.date}
							</MetaItem>
							{event.time && (
								<MetaItem icon={Clock} label="Time">
									{event.time}
								</MetaItem>
							)}
							{event.location && event.location !== 'TBA' && (
								<MetaItem icon={MapPin} label="Venue">
									{event.location}
								</MetaItem>
							)}
							{!!event.prize?.pool && (
								<MetaItem icon={Trophy} label="Prize pool">
									{formatMoney(event.prize.pool, event.currency || 'INR')}
								</MetaItem>
							)}
						</div>

						<EventDetails event={event} />

						{event.attachments && event.attachments.length > 0 && (
							<div>
								<p className="mb-2 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
									Attachments
									<span className="h-px flex-1 bg-border" />
								</p>
								<div className="space-y-2">
									{event.attachments.map((file) => (
										<a
											key={file.url}
											href={file.url}
											target="_blank"
											rel="noopener noreferrer"
											className="group flex items-center justify-between gap-3 border-b border-border py-3.5 transition-colors hover:text-primary"
										>
											<span className="flex min-w-0 items-center gap-3">
												<FileText className="h-4 w-4 shrink-0 text-primary" />
												<span className="truncate text-sm font-medium">
													{file.name}
												</span>
												<span className="shrink-0 rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
													{getFileType(file.url)}
												</span>
											</span>
											<ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
										</a>
									))}
								</div>
							</div>
						)}
					</div>

					{event.registration_link &&
						(event.status === 'open' || event.registration_deadline) && (
							<div className="sticky bottom-0 border-t border-border bg-background/95 p-5 backdrop-blur-sm sm:px-8">
								{canRegister ? (
									<a
										href={event.registration_link}
										target="_blank"
										rel="noopener noreferrer"
										className="group flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
									>
										Register now
										<ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
									</a>
								) : (
									<div className="flex h-12 w-full items-center justify-center rounded-full border border-border text-sm text-muted-foreground">
										Registration closed
									</div>
								)}
								{deadline && canRegister && (
									<p className="mt-3 text-center font-mono text-[11px] text-muted-foreground">
										Closes{' '}
										{format(
											parseISO(event.registration_deadline!),
											'd MMM yyyy, hh:mm a'
										)}{' '}
										IST
									</p>
								)}
							</div>
						)}
				</div>
				<PosterZoom
					banners={banners}
					index={zoom}
					title={event.title.trim()}
					onClose={() => setZoom(null)}
					onIndex={setZoom}
				/>
			</DialogContent>
		</Dialog>
	);
}
