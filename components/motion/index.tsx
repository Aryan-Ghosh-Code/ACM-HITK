'use client';

import { useSiteReady } from '@/lib/site-ready';
import { cn } from '@/lib/utils';
import {
	animate,
	motion,
	useInView,
	useMotionValue,
	useReducedMotion,
	useSpring,
	type HTMLMotionProps,
} from 'framer-motion';
import * as React from 'react';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* ─── Reveal: fade + rise when scrolled into view ───────────────────── */
type RevealProps = HTMLMotionProps<'div'> & {
	delay?: number;
	y?: number;
	x?: number;
	once?: boolean;
	amount?: number;
};

export function Reveal({
	children,
	delay = 0,
	y = 28,
	x = 0,
	once = true,
	amount = 0.2,
	className,
	...rest
}: RevealProps) {
	const reduce = useReducedMotion();
	return (
		<motion.div
			className={className}
			initial={reduce ? false : { opacity: 0, y, x }}
			whileInView={{ opacity: 1, y: 0, x: 0 }}
			viewport={{ once, amount }}
			transition={{ duration: 0.8, ease: EASE_OUT, delay }}
			{...rest}
		>
			{children}
		</motion.div>
	);
}

/* ─── Stagger: children animate in sequence ─────────────────────────── */
export function Stagger({
	children,
	className,
	gap = 0.08,
	delay = 0,
	once = true,
	amount = 0.01,
	...rest
}: HTMLMotionProps<'div'> & { gap?: number; delay?: number; once?: boolean; amount?: number }) {
	return (
		<motion.div
			className={className}
			initial="hidden"
			whileInView="show"
			viewport={{ once, amount, margin: '0px 0px -12% 0px' }}
			variants={{
				hidden: {},
				show: { transition: { staggerChildren: gap, delayChildren: delay } },
			}}
			{...rest}
		>
			{children}
		</motion.div>
	);
}

export function StaggerItem({
	children,
	className,
	y = 24,
	...rest
}: HTMLMotionProps<'div'> & { y?: number }) {
	const reduce = useReducedMotion();
	return (
		<motion.div
			className={className}
			variants={{
				hidden: reduce ? { opacity: 1 } : { opacity: 0, y },
				show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
			}}
			{...rest}
		>
			{children}
		</motion.div>
	);
}

/* ─── WordReveal: headline words slide up from a mask ───────────────── */
export function WordReveal({
	text,
	className,
	wordClassName,
	delay = 0,
	stagger = 0.06,
	highlight = [],
	highlightClassName = 'text-primary',
	waitForLoader = false,
	as: Tag = 'span',
}: {
	text: string;
	className?: string;
	wordClassName?: string;
	delay?: number;
	stagger?: number;
	highlight?: string[];
	highlightClassName?: string;
	waitForLoader?: boolean;
	as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
}) {
	const ref = React.useRef<HTMLElement>(null);
	const inView = useInView(ref, { once: true, amount: 0.3 });
	const ready = useSiteReady();
	const reduce = useReducedMotion();
	const play = inView && (!waitForLoader || ready);
	const words = text.split(' ');

	return (
		<Tag ref={ref as never} className={className} aria-label={text}>
			{words.map((word, i) => (
				<span
					key={i}
					aria-hidden
					className="inline-flex overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
				>
					<motion.span
						className={cn(
							'inline-block',
							highlight.includes(word.replace(/[.,!?]/g, '')) && highlightClassName,
							wordClassName
						)}
						initial={reduce ? false : { y: '110%', rotate: 4 }}
						animate={play ? { y: '0%', rotate: 0 } : undefined}
						transition={{ duration: 0.9, ease: EASE_OUT, delay: delay + i * stagger }}
					>
						{word}
					</motion.span>
					{i < words.length - 1 && <span>&nbsp;</span>}
				</span>
			))}
		</Tag>
	);
}

/* ─── CountUp: number ticks up when visible ─────────────────────────── */
export function CountUp({
	to,
	suffix = '',
	prefix = '',
	duration = 1.8,
	className,
	pad = 0,
}: {
	to: number;
	suffix?: string;
	prefix?: string;
	duration?: number;
	className?: string;
	pad?: number;
}) {
	const ref = React.useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true, amount: 0.6 });
	const reduce = useReducedMotion();
	const [value, setValue] = React.useState(0);

	React.useEffect(() => {
		if (!inView) return;
		if (reduce) {
			setValue(to);
			return;
		}
		const controls = animate(0, to, {
			duration,
			ease: EASE_OUT,
			onUpdate: (v) => setValue(Math.round(v)),
		});
		return () => controls.stop();
	}, [inView, to, duration, reduce]);

	return (
		<span ref={ref} className={cn('tabular-nums', className)}>
			{prefix}
			{String(value).padStart(pad, '0')}
			{suffix}
		</span>
	);
}

/* ─── Magnetic: element leans toward the cursor ─────────────────────── */
export function Magnetic({
	children,
	strength = 0.3,
	className,
}: {
	children: React.ReactNode;
	strength?: number;
	className?: string;
}) {
	const ref = React.useRef<HTMLDivElement>(null);
	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
	const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });

	return (
		<motion.div
			ref={ref}
			className={cn('inline-block', className)}
			style={{ x: sx, y: sy }}
			onPointerMove={(e) => {
				if (e.pointerType !== 'mouse' || !ref.current) return;
				const r = ref.current.getBoundingClientRect();
				x.set((e.clientX - (r.left + r.width / 2)) * strength);
				y.set((e.clientY - (r.top + r.height / 2)) * strength);
			}}
			onPointerLeave={() => {
				x.set(0);
				y.set(0);
			}}
		>
			{children}
		</motion.div>
	);
}

/* ─── Scramble: mono text decodes itself ────────────────────────────── */
const GLYPHS = '01<>/{}[]#$%&*+=?ACMHITK';

export function Scramble({
	text,
	className,
	trigger = 'view',
	speed = 28,
}: {
	text: string;
	className?: string;
	trigger?: 'view' | 'hover';
	speed?: number;
}) {
	const ref = React.useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true, amount: 0.8 });
	const reduce = useReducedMotion();
	const [display, setDisplay] = React.useState(text);
	const frame = React.useRef<number>(0);

	const run = React.useCallback(() => {
		if (reduce) return;
		let iteration = 0;
		cancelAnimationFrame(frame.current!);
		let last = 0;
		const step = (t: number) => {
			if (t - last >= speed) {
				last = t;
				setDisplay(
					text
						.split('')
						.map((ch, i) => {
							if (ch === ' ') return ' ';
							if (i < iteration) return text[i];
							return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
						})
						.join('')
				);
				iteration += 0.5;
			}
			if (iteration < text.length) frame.current = requestAnimationFrame(step);
			else setDisplay(text);
		};
		frame.current = requestAnimationFrame(step);
	}, [text, reduce, speed]);

	React.useEffect(() => {
		if (trigger === 'view' && inView) run();
		return () => cancelAnimationFrame(frame.current!);
	}, [inView, trigger, run]);

	return (
		<span
			ref={ref}
			className={className}
			aria-label={text}
			onMouseEnter={trigger === 'hover' ? run : undefined}
		>
			<span aria-hidden>{display}</span>
		</span>
	);
}

/* ─── Marquee: infinite ticker ──────────────────────────────────────── */
export function Marquee({
	children,
	className,
	duration = 40,
	reverse = false,
}: {
	children: React.ReactNode;
	className?: string;
	duration?: number;
	reverse?: boolean;
}) {
	return (
		<div className={cn('group relative flex overflow-hidden', className)}>
			<div
				className="flex w-max shrink-0 animate-marquee group-hover:[animation-play-state:paused]"
				style={
					{
						'--marquee-duration': `${duration}s`,
						animationDirection: reverse ? 'reverse' : 'normal',
					} as React.CSSProperties
				}
			>
				<div className="flex shrink-0 items-center">{children}</div>
				<div className="flex shrink-0 items-center" aria-hidden>
					{children}
				</div>
			</div>
		</div>
	);
}
