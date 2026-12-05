'use client';

import { Magnetic, Reveal, Scramble, WordReveal } from '@/components/motion';
import { DotField } from '@/components/site/DotField';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

/* ─── Inner-page hero ────────────────────────────────────────────────── */
export function PageHeader({
	path,
	index,
	title,
	highlight = [],
	description,
	children,
}: {
	path: string;
	index: string;
	title: string;
	highlight?: string[];
	description?: React.ReactNode;
	children?: React.ReactNode;
}) {
	return (
		<section className="relative overflow-hidden border-b border-border">
			<DotField />
			<div className="container-page relative pb-14 pt-36 md:pb-20 md:pt-44">
				<div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
					<span className="flex items-center gap-2">
						<span className="inline-block h-2 w-2 rotate-45 bg-primary" />
						<Scramble text={`~/${path}`} />
					</span>
					<span>({index})</span>
				</div>
				<WordReveal
					as="h1"
					text={title}
					highlight={highlight}
					waitForLoader
					className={cn(
						'mt-6 max-w-5xl font-display font-semibold leading-[1] tracking-tight',
						title.length > 34
							? 'text-[2.4rem] sm:text-5xl lg:text-6xl xl:text-7xl'
							: 'text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-8xl'
					)}
				/>
				{description && (
					<Reveal
						delay={0.35}
						className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
					>
						{description}
					</Reveal>
				)}
				{children && (
					<Reveal delay={0.45} className="mt-12">
						{children}
					</Reveal>
				)}
			</div>
		</section>
	);
}

/* ─── Section heading ────────────────────────────────────────────────── */
export function SectionHeading({
	index,
	eyebrow,
	title,
	highlight = [],
	description,
	action,
	className,
	align = 'left',
}: {
	index?: string;
	eyebrow: string;
	title: string;
	highlight?: string[];
	description?: React.ReactNode;
	action?: React.ReactNode;
	className?: string;
	align?: 'left' | 'center';
}) {
	return (
		<div
			className={cn(
				'mb-12 flex flex-col gap-6 md:mb-16',
				align === 'center'
					? 'items-center text-center'
					: 'md:flex-row md:items-end md:justify-between',
				className
			)}
		>
			<div className={cn('max-w-3xl', align === 'center' && 'mx-auto')}>
				<Reveal>
					<p
						className={cn(
							'eyebrow flex items-center gap-3',
							align === 'center' && 'justify-center'
						)}
					>
						{index && <span className="text-primary">{index}</span>}
						<span className="h-px w-8 bg-border" />
						<Scramble text={eyebrow} />
					</p>
				</Reveal>
				<WordReveal
					as="h2"
					text={title}
					highlight={highlight}
					className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
				/>
				{description && (
					<Reveal
						delay={0.15}
						className="mt-5 text-lg leading-relaxed text-muted-foreground"
					>
						{description}
					</Reveal>
				)}
			</div>
			{action && (
				<Reveal delay={0.2} className="shrink-0">
					{action}
				</Reveal>
			)}
		</div>
	);
}

/* ─── Buttons ────────────────────────────────────────────────────────── */
type ButtonLinkProps = {
	href: string;
	children: React.ReactNode;
	variant?: 'primary' | 'outline' | 'dark' | 'light';
	className?: string;
	external?: boolean;
	icon?: boolean;
	magnetic?: boolean;
};

export function ButtonLink({
	href,
	children,
	variant = 'primary',
	className,
	external,
	icon = true,
	magnetic = true,
}: ButtonLinkProps) {
	const styles = {
		primary: 'bg-primary text-primary-foreground hover:bg-foreground hover:text-background',
		dark: 'bg-foreground text-background hover:bg-primary hover:text-primary-foreground',
		outline: 'border border-border bg-background text-foreground hover:border-foreground',
		light: 'bg-white text-black hover:bg-ink hover:text-ink-foreground',
	}[variant];
	const cls = cn(
		'group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-colors duration-300',
		styles,
		className
	);
	const inner = (
		<>
			<span>{children}</span>
			{icon && (
				<span className="relative h-4 w-4 overflow-hidden">
					<ArrowUpRight className="absolute inset-0 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-4 group-hover:translate-x-4" />
					<ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
				</span>
			)}
		</>
	);
	const el = external ? (
		<a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
			{inner}
		</a>
	) : (
		<Link href={href} className={cls}>
			{inner}
		</Link>
	);
	return magnetic ? <Magnetic strength={0.25}>{el}</Magnetic> : el;
}

/* ─── Closing call to action ─────────────────────────────────────────── */
export function CtaBand({
	eyebrow = 'Join the chapter',
	title,
	description,
	primary,
	secondary,
}: {
	eyebrow?: string;
	title: string;
	description?: string;
	primary: { label: string; href: string };
	secondary?: { label: string; href: string };
}) {
	const unit = `${primary.label} · `;
	const ring = unit.repeat(Math.max(2, Math.round(56 / unit.length)));
	return (
		<section className="relative overflow-hidden border-t border-border">
			<DotField />
			<div className="container-page relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1fr_auto] lg:gap-20">
				<div className="max-w-3xl">
					<Reveal>
						<p className="eyebrow flex items-center gap-3">
							<span className="inline-block h-2 w-2 rotate-45 bg-highlight" />
							<Scramble text={eyebrow} />
						</p>
					</Reveal>
					<WordReveal
						as="h2"
						text={title}
						className="mt-5 font-display text-[2.6rem] font-semibold leading-[1] tracking-tight sm:text-6xl lg:text-7xl"
					/>
					{description && (
						<Reveal
							delay={0.15}
							className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
						>
							{description}
						</Reveal>
					)}
					<Reveal
						delay={0.25}
						className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5"
					>
						<span className="lg:hidden">
							<ButtonLink href={primary.href}>{primary.label}</ButtonLink>
						</span>
						{secondary && (
							<Link
								href={secondary.href}
								className="group inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.15em] text-foreground"
							>
								<span className="link-underline">{secondary.label}</span>
								<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
							</Link>
						)}
					</Reveal>
				</div>

				<Reveal delay={0.2} className="hidden lg:block lg:justify-self-end">
					<Magnetic strength={0.3}>
						<Link
							href={primary.href}
							aria-label={primary.label}
							className="group relative flex h-44 w-44 items-center justify-center rounded-full md:h-56 md:w-56"
						>
							{/* rotating label ring */}
							<svg
								viewBox="0 0 200 200"
								className="absolute inset-0 h-full w-full animate-spin-slow"
								aria-hidden
							>
								<defs>
									<path
										id="cta-ring"
										d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"
									/>
								</defs>
								<text className="fill-muted-foreground font-mono text-[11px] uppercase tracking-[0.32em]">
									<textPath
										href="#cta-ring"
										textLength={512}
										lengthAdjust="spacing"
									>
										{ring.toUpperCase()}
									</textPath>
								</text>
							</svg>
							<span className="relative flex h-28 w-28 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all duration-500 ease-out group-hover:scale-110 group-hover:bg-foreground group-hover:text-background md:h-36 md:w-36">
								<ArrowUpRight className="h-10 w-10 transition-transform duration-500 group-hover:rotate-45 md:h-12 md:w-12" />
							</span>
						</Link>
					</Magnetic>
				</Reveal>
			</div>
		</section>
	);
}
