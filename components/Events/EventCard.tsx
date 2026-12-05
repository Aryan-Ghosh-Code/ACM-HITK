'use client';

import { dateParts, formatShortDate, isRegistrationOpen, sessionOf } from '@/lib/events';
import { cn } from '@/lib/utils';
import { Event } from '@/types';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar, MapPin, Mic2 } from 'lucide-react';
import { useEffect, useState } from 'react';

function hash(str: string) {
	let h = 0;
	for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
	return Math.abs(h);
}

const COVER_TONES = [
	'bg-primary text-primary-foreground',
	'bg-ink text-ink-foreground',
	'bg-highlight text-highlight-foreground',
	'bg-secondary text-foreground',
];

/** Deterministic, flat-colour cover for events that have no poster. */
export function GenerativeCover({ event, className }: { event: Event; className?: string }) {
	const h = hash(event.title);
	const tone = COVER_TONES[h % COVER_TONES.length];
	const shape = h % 3;
	const parts = dateParts(event);
	return (
		<div className={cn('relative h-full w-full overflow-hidden', tone, className)}>
			<div className="absolute inset-0 bg-dots opacity-30 [--border:0_0%_50%]" />
			<div className="absolute -right-10 -top-10 h-56 w-56 transition-transform duration-700 group-hover:rotate-45 group-hover:scale-110">
				{shape === 0 && (
					<div className="h-full w-full rounded-full border-[3px] border-current opacity-30" />
				)}
				{shape === 1 && (
					<div className="h-full w-full rotate-45 rounded-3xl border-[3px] border-current opacity-30" />
				)}
				{shape === 2 && (
					<svg
						viewBox="0 0 100 100"
						className="h-full w-full opacity-30"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
					>
						<path d="M50 6 L94 88 H6 Z" />
					</svg>
				)}
			</div>
			<div className="absolute bottom-16 right-8 h-6 w-6 rounded-full bg-current opacity-80 transition-transform duration-500 group-hover:-translate-y-4" />
			<div className="absolute inset-x-0 bottom-0 p-5">
				<p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
					{event.type}
				</p>
				<p className="mt-1 line-clamp-2 font-display text-2xl font-semibold leading-tight">
					{event.title.trim()}
				</p>
				{parts && <p className="mt-2 font-mono text-xs opacity-60">{parts.year}</p>}
			</div>
		</div>
	);
}

export function EventCover({ event, className }: { event: Event; className?: string }) {
	const src = event.bannerImages?.[0];
	const [failed, setFailed] = useState(false);
	if (!src || failed) return <GenerativeCover event={event} className={className} />;
	return (
		// eslint-disable-next-line @next/next/no-img-element
		<img
			src={src}
			alt={event.title}
			loading="lazy"
			onError={() => setFailed(true)}
			className={cn(
				'h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]',
				className
			)}
		/>
	);
}

export function TypeTag({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<span
			className={cn(
				'inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-primary',
				className
			)}
		>
			<span className="h-1.5 w-1.5 rotate-45 bg-current" />
			{children}
		</span>
	);
}

export function OpenBadge({ className }: { className?: string }) {
	return (
		<span
			className={cn(
				'inline-flex items-center gap-2 rounded-full bg-background px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-foreground',
				className
			)}
		>
			<span className="relative flex h-2 w-2">
				<span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-highlight" />
				<span className="relative inline-flex h-2 w-2 rounded-full bg-highlight" />
			</span>
			Registrations open
		</span>
	);
}

export function EventCard({
	event,
	onSelect,
	now,
	className,
}: {
	event: Event;
	onSelect: (e: Event) => void;
	now: number | null;
	className?: string;
}) {
	const parts = dateParts(event);
	const open = now !== null && isRegistrationOpen(event, now);
	const lead = event.speakers?.[0];
	const more = (event.speakers?.length ?? 1) - 1;

	return (
		<article
			className={cn('group relative flex h-full cursor-pointer flex-col', className)}
			onClick={() => onSelect(event)}
		>
			<div
				data-cursor="view"
				className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted"
			>
				<EventCover event={event} />
				{parts && (
					<div className="absolute left-3 top-3 flex flex-col items-center rounded-xl border border-border bg-background px-3 py-2 text-foreground">
						<span className="font-display text-xl font-semibold leading-none">
							{parts.day}
						</span>
						<span className="mt-1 font-mono text-[10px] tracking-[0.15em] text-muted-foreground">
							{parts.month}
						</span>
					</div>
				)}
				{open && <OpenBadge className="absolute right-3 top-3 border border-border" />}
				<div className="absolute inset-x-3 bottom-3 translate-y-[140%] transition-transform duration-500 ease-out group-hover:translate-y-0">
					<div className="flex items-center justify-between rounded-xl bg-background px-4 py-3 text-sm font-medium text-foreground">
						View details
						<ArrowRight className="h-4 w-4" />
					</div>
				</div>
			</div>

			<div className="flex flex-1 flex-col pt-5">
				<div className="flex items-center justify-between gap-3">
					<TypeTag>{event.type}</TypeTag>
					<span className="font-mono text-[11px] text-muted-foreground">
						{sessionOf(event)}
					</span>
				</div>
				<h3 className="mt-3 line-clamp-2 font-display text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">
					<button
						type="button"
						className="text-left"
						onClick={(e) => {
							e.stopPropagation();
							onSelect(event);
						}}
					>
						{event.title.trim()}
					</button>
				</h3>
				<div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
					<p className="flex items-start gap-2">
						<Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" />
						<span className="line-clamp-1">
							{event.displayDate || formatShortDate(event)}
							{event.time && <> · {event.time}</>}
						</span>
					</p>
					{event.location && (
						<p className="flex items-start gap-2">
							<MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
							<span className="line-clamp-1">{event.location}</span>
						</p>
					)}
					{lead && (
						<p className="flex items-start gap-2">
							<Mic2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
							<span className="min-w-0">
								<span className="line-clamp-1 text-foreground">
									{lead.name}
									{more > 0 && (
										<span className="text-muted-foreground"> +{more} more</span>
									)}
								</span>
								{lead.credentials && (
									<span className="line-clamp-1 text-xs">{lead.credentials}</span>
								)}
							</span>
						</p>
					)}
				</div>
			</div>
		</article>
	);
}

/* ─── Countdown ──────────────────────────────────────────────────────── */
function Digit({ value }: { value: string }) {
	return (
		<span className="relative inline-flex h-[1.1em] w-[0.62em] justify-center overflow-hidden">
			<AnimatePresence initial={false} mode="popLayout">
				<motion.span
					key={value}
					initial={{ y: '-100%', opacity: 0 }}
					animate={{ y: '0%', opacity: 1 }}
					exit={{ y: '100%', opacity: 0 }}
					transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
					className="absolute"
				>
					{value}
				</motion.span>
			</AnimatePresence>
		</span>
	);
}

export function Countdown({ target, className }: { target: Date; className?: string }) {
	const [now, setNow] = useState<number | null>(null);
	useEffect(() => {
		setNow(Date.now());
		const id = setInterval(() => setNow(Date.now()), 1000);
		return () => clearInterval(id);
	}, []);
	const diff = Math.max(0, target.getTime() - (now ?? target.getTime()));
	const units = [
		{ label: 'Days', value: Math.floor(diff / 86400000) },
		{ label: 'Hours', value: Math.floor(diff / 3600000) % 24 },
		{ label: 'Mins', value: Math.floor(diff / 60000) % 60 },
		{ label: 'Secs', value: Math.floor(diff / 1000) % 60 },
	];
	return (
		<div className={cn('grid grid-cols-4 gap-2', className)} aria-label="Time until the event">
			{units.map((u) => (
				<div
					key={u.label}
					className="rounded-xl border border-border bg-background px-2 py-3 text-center"
				>
					<div className="font-mono text-2xl font-medium tabular-nums sm:text-3xl">
						{String(u.value)
							.padStart(2, '0')
							.split('')
							.map((d, i) => (
								<Digit key={i} value={d} />
							))}
					</div>
					<div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
						{u.label}
					</div>
				</div>
			))}
		</div>
	);
}

export function ArrowLink({
	children,
	onClick,
}: {
	children: React.ReactNode;
	onClick?: () => void;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className="group inline-flex items-center gap-1.5 text-sm font-medium"
		>
			<span className="link-underline">{children}</span>
			<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
		</button>
	);
}
