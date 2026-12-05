'use client';

import { Marquee } from '@/components/motion';
import { ButtonLink, SectionHeading } from '@/components/site/sections';
import { gallerySections } from '@/lib/gallery';
import Link from 'next/link';

// Pick a spread of photos from the most recent albums.
const picks = gallerySections
	.flatMap((s) => s.events)
	.filter((e) => e.images.length >= 3)
	.slice(0, 8)
	.flatMap((e) =>
		e.images.slice(1, 3).map((img) => ({ src: `/webp/events${e.path}/${img}`, name: e.name }))
	);

const rowA = picks.filter((_, i) => i % 2 === 0);
const rowB = picks.filter((_, i) => i % 2 === 1);

function Row({ items, reverse }: { items: typeof picks; reverse?: boolean }) {
	return (
		<Marquee duration={60} reverse={reverse}>
			{items.map((p, i) => (
				<Link
					key={p.src + i}
					href="/photo-gallery"
					data-cursor="view"
					className="group relative mx-2 block h-56 w-80 shrink-0 overflow-hidden rounded-2xl border border-border bg-muted md:h-72 md:w-[26rem]"
				>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src={p.src}
						alt={p.name}
						loading="lazy"
						className="h-full w-full object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
					/>
					<span className="absolute bottom-3 left-3 max-w-[85%] truncate rounded-full bg-background px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
						{p.name}
					</span>
				</Link>
			))}
		</Marquee>
	);
}

export default function GalleryTeaser() {
	return (
		<section className="overflow-hidden py-24 md:py-32">
			<div className="container-page">
				<SectionHeading
					index="03"
					eyebrow="Gallery"
					title="Life at the chapter, in frames."
					highlight={['frames']}
					action={
						<ButtonLink href="/photo-gallery" variant="outline">
							Open the gallery
						</ButtonLink>
					}
				/>
			</div>
			<div className="space-y-4">
				<Row items={rowA} />
				<Row items={rowB} reverse />
			</div>
		</section>
	);
}
