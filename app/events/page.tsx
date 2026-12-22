'use client';

import {
	Countdown,
	EventCard,
	EventCover,
	OpenBadge,
	TypeTag,
} from '@/components/Events/EventCard';
import { EventModal } from '@/components/Events/EventModal';
import { EASE_OUT, Reveal } from '@/components/motion';
import { ButtonLink, CtaBand, PageHeader, SectionHeading } from '@/components/site/sections';
import { pastEvents, socialMedia, upcomingEvents } from '@/data/index';
import { useNow } from '@/hooks/use-now';
import {
	formatShortDate,
	cardText,
	hasSpeaker,
	isRegistrationOpen,
	parseEventDate,
	searchText,
	isDateTBA,
	sessionOf,
	speakerNames,
	splitEvents,
	uniqueSessions,
} from '@/lib/events';
import { cn } from '@/lib/utils';
import { Event } from '@/types';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import {
	ArrowRight,
	ArrowUpRight,
	Clock,
	LayoutGrid,
	List,
	MapPin,
	Mic2,
	Search,
	SlidersHorizontal,
	X,
} from 'lucide-react';
import { useMemo, useState } from 'react';

const allEvents = [...upcomingEvents, ...pastEvents];

/* ─── Featured upcoming event ───────────────────────────────────────── */
function FeaturedEvent({
	event,
	now,
	onSelect,
}: {
	event: Event;
	now: number;
	onSelect: (e: Event) => void;
}) {
	const date = parseEventDate(event.date);
	const open = isRegistrationOpen(event, now);
	return (
		<Reveal className="grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-[1fr_1.1fr]">
			<button
				type="button"
				data-cursor="view"
				onClick={() => onSelect(event)}
				className="group relative aspect-square overflow-hidden bg-muted lg:aspect-auto lg:min-h-[520px]"
				aria-label={`View details for ${event.title}`}
			>
				<EventCover event={event} />
				{open && <OpenBadge className="absolute left-4 top-4 border border-border" />}
			</button>
			<div className="flex flex-col justify-between gap-10 p-6 sm:p-10">
				<div>
					<div className="flex flex-wrap items-center gap-3">
						<span className="rounded-full bg-highlight px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-highlight-foreground">
							Up next
						</span>
						<TypeTag>{event.type}</TypeTag>
					</div>
					<h3 className="mt-6 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
						<button
							type="button"
							onClick={() => onSelect(event)}
							className="text-left transition-colors hover:text-primary"
						>
							{event.title.trim()}
						</button>
					</h3>
					{cardText(event) && (
						<p className="mt-5 line-clamp-4 max-w-xl leading-relaxed text-muted-foreground">
							{cardText(event)}
						</p>
					)}
					<dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
						<div className="flex gap-3">
							<Clock className="mt-0.5 h-4 w-4 text-primary" />
							<div>
								<dt className="eyebrow text-[10px]">When</dt>
								<dd className="mt-1 font-medium">
									{event.displayDate || formatShortDate(event)}
									{event.time && (
										<span className="text-muted-foreground">
											{' '}
											· {event.time}
										</span>
									)}
								</dd>
							</div>
						</div>
						{event.location && (
							<div className="flex gap-3">
								<MapPin className="mt-0.5 h-4 w-4 text-primary" />
								<div>
									<dt className="eyebrow text-[10px]">Where</dt>
									<dd className="mt-1 font-medium">{event.location}</dd>
								</div>
							</div>
						)}
						{hasSpeaker(event) && (
							<div className="flex gap-3">
								<Mic2 className="mt-0.5 h-4 w-4 text-primary" />
								<div>
									<dt className="eyebrow text-[10px]">
										{event.speakers!.length > 1 ? 'Speakers' : 'Speaker'}
									</dt>
									<dd className="mt-1 font-medium">{speakerNames(event)}</dd>
								</div>
							</div>
						)}
					</dl>
				</div>
				<div className="space-y-6">
					{date && !isDateTBA(event) && <Countdown target={date} />}
					<div className="flex flex-wrap items-center gap-3">
						{open && (
							<ButtonLink href={event.registration_link!} external variant="primary">
								Register now
							</ButtonLink>
						)}
						<button
							type="button"
							onClick={() => onSelect(event)}
							className="group ml-auto hidden h-12 items-center gap-2 rounded-full border border-border px-6 text-sm font-medium transition-colors hover:border-foreground lg:inline-flex"
						>
							Full details
							<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
						</button>
					</div>
				</div>
			</div>
		</Reveal>
	);
}

/* ─── Empty state for "no upcoming events" ──────────────────────────── */
function NothingScheduled() {
	return (
		<Reveal className="relative overflow-hidden rounded-3xl border border-dashed border-border bg-card p-8 sm:p-14">
			<div
				aria-hidden
				className="absolute -right-20 -top-20 h-72 w-72 rotate-45 animate-spin-slow rounded-[3rem] border-2 border-primary/30"
			/>
			<div
				aria-hidden
				className="absolute bottom-10 right-16 h-5 w-5 animate-float rounded-full bg-highlight"
			/>
			<div className="relative max-w-2xl">
				<p className="font-mono text-sm text-muted-foreground">
					<span className="text-primary">await</span> nextEvent()
					<span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-foreground" />
				</p>
				<h3 className="mt-6 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
					Nothing on the calendar right now. Something&apos;s brewing.
				</h3>
				<p className="mt-4 leading-relaxed text-muted-foreground">
					New talks, workshops and contests are announced on our socials first. Follow
					along so you don&apos;t miss registrations.
				</p>
				<div className="mt-8 flex flex-wrap gap-2">
					{socialMedia.map((s) => (
						<a
							key={s.name}
							href={s.url}
							target="_blank"
							rel="noopener noreferrer"
							className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm transition-colors hover:border-foreground"
						>
							<s.icon className="h-4 w-4" />
							{s.name}
							<ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
						</a>
					))}
				</div>
			</div>
		</Reveal>
	);
}

/* ─── Pill filter with sliding active background ────────────────────── */
function Pills({
	options,
	value,
	onChange,
	id,
}: {
	options: { value: string; label: string; count?: number }[];
	value: string;
	onChange: (v: string) => void;
	id: string;
}) {
	return (
		<LayoutGroup id={id}>
			<div className="flex flex-wrap gap-1.5" role="tablist">
				{options.map((o) => {
					const active = o.value === value;
					return (
						<button
							key={o.value}
							type="button"
							role="tab"
							aria-selected={active}
							onClick={() => onChange(o.value)}
							className={cn(
								'relative rounded-full border px-4 py-2 text-sm font-medium transition-colors',
								active
									? 'border-foreground text-background'
									: 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground'
							)}
						>
							{active && (
								<motion.span
									layoutId="pill"
									className="absolute inset-0 rounded-full bg-foreground"
									transition={{ type: 'spring', stiffness: 380, damping: 32 }}
								/>
							)}
							<span className="relative">
								{o.label}
								{o.count !== undefined && (
									<span
										className={cn(
											'ml-1.5 font-mono text-[10px]',
											active ? 'opacity-60' : 'opacity-50'
										)}
									>
										{o.count}
									</span>
								)}
							</span>
						</button>
					);
				})}
			</div>
		</LayoutGroup>
	);
}

/* ─── Timeline / list view ──────────────────────────────────────────── */
function TimelineView({ events, onSelect }: { events: Event[]; onSelect: (e: Event) => void }) {
	const groups = useMemo(() => {
		const map = new Map<string, Event[]>();
		events.forEach((e) => {
			const s = sessionOf(e) ?? 'Other';
			map.set(s, [...(map.get(s) ?? []), e]);
		});
		return Array.from(map.entries());
	}, [events]);

	return (
		<div className="space-y-14">
			{groups.map(([session, list]) => (
				<div key={session} className="grid gap-6 md:grid-cols-[180px_1fr]">
					<div className="md:sticky md:top-28 md:self-start">
						<p className="font-display text-4xl font-semibold tracking-tight">
							{session}
						</p>
						<p className="mt-1 font-mono text-xs text-muted-foreground">
							{list.length} event{list.length > 1 ? 's' : ''}
						</p>
					</div>
					<ul className="border-t border-border">
						{list.map((e, i) => (
							<motion.li
								key={e.title + i}
								initial={{ opacity: 0, x: -16 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true, amount: 0.4 }}
								transition={{
									duration: 0.5,
									ease: EASE_OUT,
									delay: Math.min(i * 0.04, 0.3),
								}}
								className="border-b border-border"
							>
								<button
									type="button"
									onClick={() => onSelect(e)}
									className="group grid w-full grid-cols-[72px_1fr_auto] items-center gap-4 py-5 text-left transition-colors sm:grid-cols-[110px_1fr_auto] sm:gap-6"
								>
									<span className="font-mono text-xs text-muted-foreground">
										{formatShortDate(e)}
									</span>
									<span className="min-w-0">
										<span className="block font-display text-lg font-semibold leading-snug tracking-tight transition-all duration-300 group-hover:translate-x-2 group-hover:text-primary sm:text-xl">
											{e.title.trim()}
										</span>
										<span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
											<TypeTag className="text-[10px]">{e.type}</TypeTag>
											{hasSpeaker(e) && (
												<span className="truncate">{speakerNames(e)}</span>
											)}
										</span>
									</span>
									<span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
										<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
									</span>
								</button>
							</motion.li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}

/* ─── Page ──────────────────────────────────────────────────────────── */
export default function EventsPage() {
	const now = useNow();
	const [selected, setSelected] = useState<Event | null>(null);
	const [session, setSession] = useState('all');
	const [type, setType] = useState('all');
	const [query, setQuery] = useState('');
	const [view, setView] = useState<'grid' | 'list'>('grid');
	const [filtersOpen, setFiltersOpen] = useState(false);

	const { upcoming, archive } = useMemo(() => {
		if (now === null) return { upcoming: [] as Event[], archive: pastEvents };
		return splitEvents(upcomingEvents, pastEvents, now);
	}, [now]);

	const sessions = useMemo(() => uniqueSessions(archive), [archive]);

	// Group the many free-form event types into a few readable buckets.
	const bucket = (t: string) => {
		const s = t.toLowerCase();
		if (s.includes('workshop')) return 'Workshops';
		if (s.includes('quiz') || s.includes('debate') || s.includes('fest') || s.includes('hack'))
			return 'Competitions';
		return 'Talks & seminars';
	};
	const types = ['Talks & seminars', 'Workshops', 'Competitions'];

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		return archive.filter((e) => {
			if (session !== 'all' && sessionOf(e) !== session) return false;
			if (type !== 'all' && bucket(e.type) !== type) return false;
			if (!q) return true;
			return searchText(e).includes(q);
		});
	}, [archive, session, type, query]);

	const clearFilters = () => {
		setSession('all');
		setType('all');
		setQuery('');
	};

	const activeCount = (type !== 'all' ? 1 : 0) + (session !== 'all' ? 1 : 0);
	const typeOptions = [
		{ value: 'all', label: 'All formats' },
		...types.map((t) => ({ value: t, label: t })),
	];
	const sessionOptions = [
		{ value: 'all', label: 'All sessions', count: archive.length },
		...sessions.map((s) => ({
			value: s,
			label: s,
			count: archive.filter((e) => sessionOf(e) === s).length,
		})),
	];

	const searchBox = (
		<div className="relative w-full">
			<Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
			<input
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				placeholder="Search talks, speakers, topics…"
				className="h-11 w-full rounded-full border border-border bg-background pl-11 pr-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
				aria-label="Search events"
			/>
			{query && (
				<button
					type="button"
					onClick={() => setQuery('')}
					className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
					aria-label="Clear search"
				>
					<X className="h-4 w-4" />
				</button>
			)}
		</div>
	);

	const viewToggle = (
		<div
			className="flex shrink-0 items-center rounded-full border border-border p-1"
			role="group"
			aria-label="View"
		>
			{(
				[
					['grid', LayoutGrid],
					['list', List],
				] as const
			).map(([v, Icon]) => (
				<button
					key={v}
					type="button"
					onClick={() => setView(v)}
					aria-pressed={view === v}
					aria-label={v === 'grid' ? 'Grid view' : 'Timeline view'}
					className={cn(
						'inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors',
						view === v
							? 'bg-foreground text-background'
							: 'text-muted-foreground hover:text-foreground'
					)}
				>
					<Icon className="h-4 w-4" />
				</button>
			))}
		</div>
	);

	return (
		<>
			<PageHeader
				path="events"
				index="03"
				title="Events & activities."
				highlight={['activities']}
				description="Talks by researchers and engineers, hands-on workshops, quizzes, debates and fests. Everything the chapter has put on, in one place."
			/>

			{/* Upcoming */}
			<section className="container-page py-24 md:py-28">
				<SectionHeading
					index="01"
					eyebrow="Up next"
					title="What's coming up."
					highlight={['coming']}
				/>
				{now === null ? (
					<div className="h-[420px] animate-skeleton-pulse rounded-3xl bg-muted" />
				) : upcoming.length > 0 ? (
					<div className="space-y-14">
						<FeaturedEvent event={upcoming[0]} now={now} onSelect={setSelected} />
						{upcoming.length > 1 && (
							<div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
								{upcoming.slice(1).map((e) => (
									<Reveal key={e.title}>
										<EventCard event={e} now={now} onSelect={setSelected} />
									</Reveal>
								))}
							</div>
						)}
					</div>
				) : (
					<NothingScheduled />
				)}
			</section>

			{/* Archive */}
			<section className="border-t border-border bg-secondary/50">
				<div className="container-page py-24 md:py-28">
					<SectionHeading
						index="02"
						eyebrow="Archive"
						title="Every event, every session."
						highlight={['every']}
						description="Filter by academic session or format, or search for a speaker or topic."
					/>

					{/* Controls */}
					<Reveal className="mb-10 rounded-2xl border border-border bg-background p-3 sm:p-5">
						{/* Phone: search + a single Filters toggle */}
						<div className="md:hidden">
							<div className="flex items-center gap-2">
								<div className="min-w-0 flex-1">{searchBox}</div>
								<button
									type="button"
									onClick={() => setFiltersOpen((o) => !o)}
									aria-expanded={filtersOpen}
									aria-controls="event-filters"
									className={cn(
										'relative inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
										filtersOpen
											? 'border-foreground bg-foreground text-background'
											: 'border-border text-foreground'
									)}
								>
									<SlidersHorizontal className="h-4 w-4" />
									Filters
									{activeCount > 0 && (
										<span
											className={cn(
												'grid h-5 min-w-5 place-items-center rounded-full px-1 font-mono text-[10px]',
												filtersOpen
													? 'bg-background text-foreground'
													: 'bg-primary text-primary-foreground'
											)}
										>
											{activeCount}
										</span>
									)}
								</button>
							</div>

							<AnimatePresence initial={false}>
								{filtersOpen && (
									<motion.div
										id="event-filters"
										initial={{ height: 0, opacity: 0 }}
										animate={{ height: 'auto', opacity: 1 }}
										exit={{ height: 0, opacity: 0 }}
										transition={{ duration: 0.35, ease: EASE_OUT }}
										className="overflow-hidden"
									>
										<div className="space-y-5 px-1 pb-1 pt-5">
											<div>
												<p className="eyebrow mb-2.5">Format</p>
												<Pills
													id="type-m"
													value={type}
													onChange={setType}
													options={typeOptions}
												/>
											</div>
											<div>
												<p className="eyebrow mb-2.5">Session</p>
												<Pills
													id="session-m"
													value={session}
													onChange={setSession}
													options={sessionOptions}
												/>
											</div>
											<div className="flex items-center justify-between border-t border-border pt-4">
												{viewToggle}
												<button
													type="button"
													onClick={clearFilters}
													disabled={activeCount === 0 && !query}
													className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
												>
													Reset
												</button>
											</div>
										</div>
									</motion.div>
								)}
							</AnimatePresence>
						</div>

						{/* Tablet and up: everything visible */}
						<div className="hidden space-y-4 md:block">
							<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
								<div className="w-full lg:max-w-sm">{searchBox}</div>
								<Pills
									id="type"
									value={type}
									onChange={setType}
									options={typeOptions}
								/>
							</div>
							<div className="flex items-center justify-between gap-4 border-t border-border pt-4">
								<Pills
									id="session"
									value={session}
									onChange={setSession}
									options={sessionOptions}
								/>
								{viewToggle}
							</div>
						</div>
					</Reveal>

					<p className="mb-8 font-mono text-xs text-muted-foreground">
						Showing <span className="text-foreground">{filtered.length}</span> of{' '}
						{archive.length} events
					</p>

					{filtered.length === 0 ? (
						<div className="rounded-3xl border border-dashed border-border py-20 text-center">
							<p className="font-display text-2xl font-semibold">
								No events match that.
							</p>
							<p className="mt-2 text-muted-foreground">
								Try a different session, format or keyword.
							</p>
							<button
								type="button"
								onClick={clearFilters}
								className="mt-6 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background"
							>
								Clear filters
							</button>
						</div>
					) : view === 'grid' ? (
						<motion.div
							layout
							className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
						>
							<AnimatePresence mode="popLayout">
								{filtered.map((e, i) => (
									<motion.div
										key={e.title + e.date}
										layout
										initial={{ opacity: 0, y: 30, scale: 0.97 }}
										animate={{ opacity: 1, y: 0, scale: 1 }}
										exit={{
											opacity: 0,
											scale: 0.95,
											transition: { duration: 0.2 },
										}}
										transition={{
											duration: 0.5,
											ease: EASE_OUT,
											delay: Math.min(i * 0.04, 0.4),
										}}
									>
										<EventCard event={e} now={now} onSelect={setSelected} />
									</motion.div>
								))}
							</AnimatePresence>
						</motion.div>
					) : (
						<TimelineView events={filtered} onSelect={setSelected} />
					)}
				</div>
			</section>

			<CtaBand
				eyebrow="Never miss one"
				title="Want a front-row seat at the next one?"
				description="Members hear about events first, and get to help shape them."
				primary={{ label: 'Become a member', href: '/join' }}
				secondary={{ label: 'Suggest a talk', href: '/contact' }}
			/>

			<EventModal isOpen={!!selected} onClose={() => setSelected(null)} event={selected} />
		</>
	);
}
