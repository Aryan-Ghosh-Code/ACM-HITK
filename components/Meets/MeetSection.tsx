'use client';

import { Lightbox, Photo } from '@/components/Gallery/Lightbox';
import { Reveal } from '@/components/motion';
import { Meet } from '@/data/meets';
import { cn } from '@/lib/utils';
import { ArrowUpRight, Calendar, MapPin, Users } from 'lucide-react';
import { useState } from 'react';

export function MeetSection({ meet, index }: { meet: Meet; index: number }) {
	const [open, setOpen] = useState<number | null>(null);
	const photos: Photo[] = meet.photos.files.map((f, i) => ({
		src: `/webp/events/${meet.photos.folder}/${f}`,
		alt: `${meet.title}, photo ${i + 1}`,
	}));
	const [lead, ...rest] = photos;

	return (
		<section className={cn('border-b border-border', index % 2 === 1 && 'bg-secondary/50')}>
			<div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
				<Reveal>
					<p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
						{String(index + 1).padStart(2, '0')}
						<span className="h-px w-10 bg-primary" />
						{meet.date}
					</p>
					<h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
						{meet.title}
					</h2>

					<dl className="mt-8 space-y-3 text-sm">
						{[
							{ icon: Calendar, value: meet.date },
							{ icon: MapPin, value: meet.venue },
							...(meet.host ? [{ icon: Users, value: meet.host }] : []),
						].map((r) => (
							<div key={r.value} className="flex gap-3 text-muted-foreground">
								<r.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
								<dd>{r.value}</dd>
							</div>
						))}
					</dl>

					<div className="mt-8 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
						{meet.about.split(/\n\s*\n/).map((p, i) => (
							<p key={i}>{p}</p>
						))}
					</div>

					{!!meet.highlights?.length && (
						<ul className="mt-8 space-y-2.5">
							{meet.highlights.map((h) => (
								<li key={h} className="flex gap-3 text-[15px] leading-relaxed">
									<span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />
									{h}
								</li>
							))}
						</ul>
					)}

					{!!meet.people?.length && (
						<dl className="mt-10 border-b border-border">
							{meet.people.map((p) => (
								<div
									key={p.name}
									className="grid grid-cols-[9rem_1fr] gap-4 border-t border-border py-3 text-sm sm:grid-cols-[11rem_1fr]"
								>
									<dt className="font-medium">{p.name}</dt>
									<dd className="text-muted-foreground">{p.role}</dd>
								</div>
							))}
						</dl>
					)}

					{meet.link && (
						<a
							href={meet.link.url}
							target="_blank"
							rel="noopener noreferrer"
							className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium"
						>
							<span className="link-underline">{meet.link.label}</span>
							<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
						</a>
					)}
				</Reveal>

				<Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
					<div className="grid grid-cols-2 gap-3">
						{lead && (
							<Thumb
								photo={lead}
								onClick={() => setOpen(0)}
								className="col-span-2 aspect-[16/10]"
							/>
						)}
						{rest.map((p, i) => (
							<Thumb
								key={p.src}
								photo={p}
								onClick={() => setOpen(i + 1)}
								className="aspect-[4/3]"
							/>
						))}
					</div>
					<p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
						{photos.length} photos · tap to enlarge
					</p>
				</Reveal>
			</div>

			<Lightbox
				photos={photos}
				index={open}
				title={meet.title}
				subtitle={meet.date}
				onClose={() => setOpen(null)}
				onIndexChange={setOpen}
			/>
		</section>
	);
}

function Thumb({
	photo,
	onClick,
	className,
}: {
	photo: Photo;
	onClick: () => void;
	className?: string;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			data-cursor="view"
			className={cn(
				'group relative overflow-hidden rounded-2xl border border-border bg-muted',
				className
			)}
		>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={photo.src}
				alt={photo.alt}
				loading="lazy"
				className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
			/>
		</button>
	);
}
