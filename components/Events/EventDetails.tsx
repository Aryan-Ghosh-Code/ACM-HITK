import { formatMoney } from '@/lib/events';
import { cn } from '@/lib/utils';
import { Event, EventFormat, Speaker } from '@/types';

/* ─── Building blocks ────────────────────────────────────────────────── */

function Section({ label, children }: { label: string; children: React.ReactNode }) {
	return (
		<section>
			<h3 className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
				{label}
				<span className="h-px flex-1 bg-border" />
			</h3>
			{children}
		</section>
	);
}

/** Label / value rows with hairlines, like a spec sheet. */
function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
	return (
		<dl className="border-b border-border">
			{rows.map(([label, value]) => (
				<div
					key={label}
					className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-border py-3 sm:grid-cols-[8rem_1fr]"
				>
					<dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
						{label}
					</dt>
					<dd className="text-[15px] leading-relaxed text-foreground/90">{value}</dd>
				</div>
			))}
		</dl>
	);
}

/** Numbered rows (01, 02...) with an optional leading column such as a time. */
function Numbered({ items }: { items: { lead?: string; title: string; description?: string }[] }) {
	return (
		<ol className="border-b border-border">
			{items.map((it, i) => (
				<li
					key={i}
					className="grid grid-cols-[2rem_1fr] gap-3 border-t border-border py-4 sm:grid-cols-[2.5rem_1fr]"
				>
					<span className="pt-0.5 font-mono text-xs text-primary">
						{String(i + 1).padStart(2, '0')}
					</span>
					<div className="min-w-0">
						{it.lead && (
							<p className="mb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
								{it.lead}
							</p>
						)}
						<p className="font-medium leading-snug text-foreground">{it.title}</p>
						{it.description && (
							<p className="mt-1 text-sm leading-relaxed text-muted-foreground">
								{it.description}
							</p>
						)}
					</div>
				</li>
			))}
		</ol>
	);
}

function Bullets({ items }: { items: string[] }) {
	return (
		<ul className="space-y-2.5">
			{items.map((it) => (
				<li key={it} className="flex gap-3 leading-relaxed text-foreground/90">
					<span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />
					{it}
				</li>
			))}
		</ul>
	);
}

function Paragraphs({ text, className }: { text: string; className?: string }) {
	return (
		<div className={cn('space-y-3', className)}>
			{text.split(/\n\s*\n/).map((p, i) => (
				<p key={i}>{p.trim()}</p>
			))}
		</div>
	);
}

function FormatBlock({ format }: { format: EventFormat }) {
	return (
		<>
			<Numbered items={format.rounds} />
			{(format.teamSize || format.judging) && (
				<div className="mt-4">
					<Rows
						rows={[
							...(format.teamSize
								? [['Team size', format.teamSize] as [string, string]]
								: []),
							...(format.judging
								? [['Judging', format.judging] as [string, string]]
								: []),
						]}
					/>
				</div>
			)}
		</>
	);
}

function SpeakerBlock({ speaker }: { speaker: Speaker }) {
	const rows: [string, React.ReactNode][] = [['Name', speaker.name]];
	if (speaker.credentials) rows.push(['Credentials', speaker.credentials]);
	if (speaker.bio) rows.push(['Bio', speaker.bio]);
	if (speaker.talkTitle) rows.push(['Talk', speaker.talkTitle]);
	// if (speaker.link)
	// 	rows.push([
	// 		'Profile',
	// 		<a
	// 			key="l"
	// 			href={speaker.link}
	// 			target="_blank"
	// 			rel="noopener noreferrer"
	// 			className="link-underline text-primary"
	// 		>
	// 			{speaker.link.replace(/^https?:\/\/(www\.)?/, '')}
	// 		</a>,
	// 	]);
	return (
		<div>
			<Rows rows={rows} />
			{speaker.abstract && (
				<div className="mt-4">
					<p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
						Abstract
					</p>
					<Paragraphs
						text={speaker.abstract}
						className="text-[15px] leading-relaxed text-muted-foreground"
					/>
				</div>
			)}
		</div>
	);
}

/* ─── Everything below the meta strip ───────────────────────────────── */

export function EventDetails({ event }: { event: Event }) {
	const currency = event.currency || 'INR';
	const speakers = event.speakers ?? [];

	const details: [string, React.ReactNode][] = [];
	if (event.endDate) details.push(['Ends', event.endDate]);
	if (event.mode && event.mode !== 'offline')
		details.push(['Mode', event.mode === 'online' ? 'Online' : 'Hybrid']);
	if (event.organizer)
		details.push([
			'Organizer',
			<>
				{event.organizer}
				{event.collaborators?.length ? (
					<span className="text-muted-foreground">
						, in collaboration with {event.collaborators.join(' and ')}
					</span>
				) : null}
			</>,
		]);
	else if (event.collaborators?.length) details.push(['With', event.collaborators.join(', ')]);
	if (event.entryFee && event.entryFee > 0)
		details.push(['Entry fee', formatMoney(event.entryFee, currency)]);
	if (event.attendees && event.attendees > 0) details.push(['Attendees', event.attendees]);

	const prize = event.prize;
	const hasPrize = !!(prize && (prize.pool || prize.breakdown?.length || prize.perks?.length));

	return (
		<div className="space-y-10">
			{(event.tagline || event.summary) && (
				<div>
					{event.tagline && (
						<p className="font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
							{event.tagline}
						</p>
					)}
					{event.summary && (
						<Paragraphs
							text={event.summary}
							className={cn(
								'text-[15px] leading-relaxed text-muted-foreground',
								event.tagline && 'mt-3'
							)}
						/>
					)}
				</div>
			)}

			{details.length > 0 && (
				<Section label="Event details">
					<Rows rows={details} />
				</Section>
			)}

			{speakers.length > 0 && (
				<Section label={speakers.length > 1 ? 'About the speakers' : 'About the speaker'}>
					<div className="space-y-8">
						{speakers.map((s) => (
							<SpeakerBlock key={s.name + (s.talkTitle ?? '')} speaker={s} />
						))}
					</div>
				</Section>
			)}

			{!!event.schedule?.length && (
				<Section label="Schedule">
					<Numbered
						items={event.schedule.map((s) => ({
							lead: s.time,
							title: s.title,
							description: s.description,
						}))}
					/>
				</Section>
			)}

			{event.format && (
				<Section label="Format">
					<FormatBlock format={event.format} />
				</Section>
			)}

			{event.subEvents?.map((sub) => (
				<Section key={sub.title} label={sub.title}>
					{sub.summary && (
						<p className="mb-4 text-[15px] leading-relaxed text-muted-foreground">
							{sub.summary}
						</p>
					)}
					{sub.format && <FormatBlock format={sub.format} />}
				</Section>
			))}

			{hasPrize && (
				<Section label="Prizes">
					{prize!.pool ? (
						<p className="font-display text-3xl font-semibold tracking-tight">
							{formatMoney(prize!.pool, currency)}
							<span className="ml-2 font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-muted-foreground">
								prize pool
							</span>
						</p>
					) : null}
					{!!prize!.breakdown?.length && (
						<div className="mt-4">
							<Rows
								rows={prize!.breakdown.map(
									(b) =>
										[b.position, formatMoney(b.amount, currency)] as [
											string,
											string,
										]
								)}
							/>
						</div>
					)}
					{!!prize!.perks?.length && (
						<div className={cn(prize!.pool || prize!.breakdown?.length ? 'mt-5' : '')}>
							<Bullets items={prize!.perks} />
						</div>
					)}
				</Section>
			)}

			{!!event.highlights?.length && (
				<Section label="Highlights">
					<Bullets items={event.highlights} />
				</Section>
			)}

			{!!event.notes?.length && (
				<div className="border-l-2 border-primary pl-5">
					<p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-foreground">
						Important note
					</p>
					<div className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
						{event.notes.map((n) => (
							<p key={n}>{n}</p>
						))}
					</div>
				</div>
			)}

			{!!event.contacts?.length && (
				<Section label="Contacts">
					<Rows
						rows={event.contacts.map((c) => [
							c.name,
							<span key={c.name} className="flex flex-wrap gap-x-4">
								{c.phone && (
									<a href={`tel:${c.phone}`} className="link-underline">
										{c.phone}
									</a>
								)}
								{c.email && (
									<a href={`mailto:${c.email}`} className="link-underline">
										{c.email}
									</a>
								)}
							</span>,
						])}
					/>
				</Section>
			)}
		</div>
	);
}
