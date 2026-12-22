'use client';

import { Logo } from '@/components/navigation';
import { DotField } from '@/components/site/DotField';
import { socialMedia } from '@/data/index';
import { CHAPTER_EMAIL, CHAPTER_NAME } from '@/lib/events';
import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const explore = [
	{ name: 'Home', href: '/' },
	{ name: 'About', href: '/about' },
	{ name: 'Events', href: '/events' },
	{ name: 'Photo Gallery', href: '/photo-gallery' },
	{ name: 'Annual Meets', href: '/annual-meets' },
];
const chapter = [
	{ name: 'Current Team', href: '/team' },
	{ name: 'Past Members', href: '/past-members' },
	{ name: 'Join Us', href: '/join' },
	{ name: 'Contact', href: '/contact' },
];
const external = [
	{ name: 'ACM (acm.org)', href: 'https://www.acm.org/' },
	{ name: 'ACM India', href: 'https://india.acm.org/' },
	{ name: 'Heritage Institute of Technology', href: 'https://heritageit.edu/' },
];

function KolkataClock() {
	const [time, setTime] = useState<string | null>(null);
	useEffect(() => {
		const fmt = () =>
			new Date().toLocaleTimeString('en-GB', {
				timeZone: 'Asia/Kolkata',
				hour: '2-digit',
				minute: '2-digit',
				second: '2-digit',
			});
		setTime(fmt());
		const id = setInterval(() => setTime(fmt()), 1000);
		return () => clearInterval(id);
	}, []);
	return (
		<span className="tabular-nums" suppressHydrationWarning>
			{time ?? '--:--:--'} IST
		</span>
	);
}

const WORD = '<ACM HITK/>';

/**
 * Outlined wordmark with a spotlight: the letters fill in solid blue only
 * inside a soft circle that follows the pointer. At rest it is a quiet outline.
 */
function Wordmark() {
	const ref = useRef<HTMLDivElement>(null);
	const [on, setOn] = useState(false);
	const move = (e: React.PointerEvent) => {
		const el = ref.current;
		if (!el) return;
		const r = el.getBoundingClientRect();
		el.style.setProperty('--x', `${e.clientX - r.left}px`);
		el.style.setProperty('--y', `${e.clientY - r.top}px`);
	};
	const text =
		'block whitespace-nowrap py-4 text-center font-display text-[13.5vw] font-bold leading-[0.9] tracking-tighter xl:text-[180px]';
	return (
		<div
			ref={ref}
			onPointerMove={move}
			onPointerEnter={(e) => {
				move(e);
				setOn(true);
			}}
			onPointerLeave={() => setOn(false)}
			className="relative select-none overflow-hidden border-t border-ink-foreground/10 [--x:50%] [--y:50%]"
			aria-hidden
		>
			<span
				className={`${text} text-transparent [-webkit-text-stroke:1px_hsl(var(--ink-foreground)/0.25)]`}
			>
				{WORD}
			</span>
			<span
				className={`${text} pointer-events-none absolute inset-0 text-primary transition-opacity duration-500 [-webkit-mask-image:radial-gradient(circle_220px_at_var(--x)_var(--y),#000_35%,transparent_100%)] [mask-image:radial-gradient(circle_220px_at_var(--x)_var(--y),#000_35%,transparent_100%)]`}
				style={{ opacity: on ? 1 : 0 }}
			>
				{WORD}
			</span>
		</div>
	);
}

export function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="relative mt-auto overflow-hidden border-t border-ink-foreground/10 bg-ink text-ink-foreground">
			<DotField tone="light" spacing={30} />

			{/* Link columns */}
			<div className="container-page relative grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:py-16 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-12">
				<div className="col-span-2 max-w-sm lg:col-span-1">
					<Link href="/" aria-label="Home">
						<Logo inverted />
					</Link>
					<p className="mt-5 hidden text-sm leading-relaxed text-ink-foreground/60 sm:block text-justify">
						The student chapter of the Association for Computing Machinery at Heritage
						Institute of Technology, Kolkata. Talks, workshops, competitions and a
						community of people who like to compute, since 2011.
					</p>
					<div className="mt-5 flex gap-2 sm:mt-6">
						{socialMedia.map((s) => (
							<a
								key={s.name}
								href={s.url}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={s.name}
								className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-foreground/15 text-ink-foreground/80 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
							>
								<s.icon className="h-4 w-4" />
							</a>
						))}
					</div>
				</div>

				<FooterColumn title="Explore" links={explore} />
				<FooterColumn title="Chapter" links={chapter} />

				<div className="col-span-2 lg:col-span-1">
					<p className="eyebrow text-ink-foreground/40">Reach us</p>
					<ul className="mt-5 space-y-3 text-sm text-ink-foreground/70">
						<li className="flex gap-3">
							<Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
							<a
								href={`mailto:${CHAPTER_EMAIL}`}
								className="link-underline break-all hover:text-ink-foreground"
							>
								{CHAPTER_EMAIL}
							</a>
						</li>
						<li className="flex gap-3">
							<MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
							<span>
								Heritage Institute of Technology
								<br />
								994 Madurdaha, Chowbaga Road, Anandapur, PO: East Kolkata Township,
								Kolkata 700 107
							</span>
						</li>
					</ul>
					<ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm lg:block lg:space-y-2">
						{external.map((l) => (
							<li key={l.href}>
								<a
									href={l.href}
									target="_blank"
									rel="noopener noreferrer"
									className="group inline-flex items-center gap-1 text-ink-foreground/70 hover:text-ink-foreground"
								>
									<span className="link-underline">{l.name}</span>
									<ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
								</a>
							</li>
						))}
					</ul>
				</div>
			</div>

			{/* Giant wordmark */}
			<Wordmark />

			{/* Bottom bar */}
			<div className="relative border-t border-ink-foreground/10">
				<div className="container-page flex flex-col gap-3 py-5 text-xs text-ink-foreground/50 md:flex-row md:items-center md:justify-between md:py-6">
					<p>
						© {year} {CHAPTER_NAME}. All rights reserved.
					</p>
					<div className="flex items-center justify-between gap-6 font-mono uppercase tracking-[0.15em]">
						<span className="flex items-center gap-2">
							{/* <span className="relative flex h-2 w-2">
								<span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-highlight" />
								<span className="relative inline-flex h-2 w-2 rounded-full bg-highlight" />
							</span> */}
							Kolkata · <KolkataClock />
						</span>
						<button
							type="button"
							onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
							className="group inline-flex items-center gap-2 hover:text-ink-foreground"
						>
							Back to top
							<span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink-foreground/20 transition-all group-hover:-translate-y-1 group-hover:border-ink-foreground">
								<ArrowUp className="h-3.5 w-3.5" />
							</span>
						</button>
					</div>
				</div>
			</div>
		</footer>
	);
}

function FooterColumn({
	title,
	links,
}: {
	title: string;
	links: { name: string; href: string }[];
}) {
	return (
		<div>
			<p className="eyebrow text-ink-foreground/40">{title}</p>
			<ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
				{links.map((l) => (
					<li key={l.href}>
						<Link
							href={l.href}
							className="group inline-flex items-center gap-2 text-sm text-ink-foreground/70 transition-colors hover:text-ink-foreground"
						>
							<span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-4" />
							{l.name}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
