'use client';

import { pastEvents, upcomingEvents } from '@/data/index';
import { useNow } from '@/hooks/use-now';
import { formatShortDate, splitEvents } from '@/lib/events';
import { useSiteReady } from '@/lib/site-ready';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';

type Line = { cmd: string; out: React.ReactNode };

/** A terminal card that "types" a few commands about the chapter. */
export function Terminal() {
	const ready = useSiteReady();
	const reduce = useReducedMotion();
	const now = useNow();
	const [step, setStep] = useState(0);
	const [typed, setTyped] = useState(0);
	const ref = useRef<HTMLDivElement>(null);

	const next = useMemo(() => {
		if (now === null) return null;
		const { upcoming, archive } = splitEvents(upcomingEvents, pastEvents, now);
		return upcoming[0]
			? { label: 'next', event: upcoming[0] }
			: archive[0]
				? { label: 'latest', event: archive[0] }
				: null;
	}, [now]);

	const lines: Line[] = [
		{
			cmd: 'whoami',
			out: (
				<span className="text-ink-foreground">
					Heritage Institute of Technology ACM Student Chapter
				</span>
			),
		},
		{
			cmd: 'ls ./what-we-do',
			out: (
				<span className="flex flex-wrap gap-x-4 text-primary">
					<span>talks/</span>
					<span>workshops/</span>
					<span>quizzes/</span>
					<span>debates/</span>
					<span>fests/</span>
				</span>
			),
		},
		{
			cmd: 'cat motto.txt',
			out: <span className="text-ink-foreground">Learn. Build. Share. Repeat.</span>,
		},
		{
			cmd: next?.label === 'next' ? './events --next' : './events --latest',
			out: next ? (
				<span>
					<span className="text-highlight">→</span>{' '}
					<span className="text-ink-foreground">{next.event.title.trim()}</span>
					<span className="text-ink-foreground/50"> · {formatShortDate(next.event)}</span>
				</span>
			) : (
				<span className="text-ink-foreground/60">
					Something&apos;s brewing. Stay tuned.
				</span>
			),
		},
	];

	useEffect(() => {
		if (!ready) return;
		if (reduce) {
			setStep(lines.length);
			return;
		}
		if (step >= lines.length) return;
		const cmd = lines[step].cmd;
		if (typed < cmd.length) {
			const id = setTimeout(() => setTyped((t) => t + 1), 45 + Math.random() * 50);
			return () => clearTimeout(id);
		}
		const id = setTimeout(() => {
			setStep((s) => s + 1);
			setTyped(0);
		}, 450);
		return () => clearTimeout(id);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ready, step, typed, reduce]);

	// subtle 3D tilt toward the pointer
	const mx = useMotionValue(0);
	const my = useMotionValue(0);
	const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 });
	const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });

	return (
		<motion.div
			ref={ref}
			style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
			onPointerMove={(e) => {
				const r = ref.current!.getBoundingClientRect();
				mx.set((e.clientX - r.left) / r.width - 0.5);
				my.set((e.clientY - r.top) / r.height - 0.5);
			}}
			onPointerLeave={() => {
				mx.set(0);
				my.set(0);
			}}
			className="relative w-full overflow-hidden rounded-2xl border border-ink-foreground/10 bg-ink text-sm text-ink-foreground/80 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]"
		>
			<div className="flex items-center justify-between border-b border-ink-foreground/10 px-4 py-3">
				<div className="flex gap-1.5">
					<span className="h-3 w-3 rounded-full bg-ink-foreground/20" />
					<span className="h-3 w-3 rounded-full bg-ink-foreground/20" />
					<span className="h-3 w-3 rounded-full bg-primary" />
				</div>
				<span className="font-mono text-[11px] text-ink-foreground/40">
					~/hitk-acm · zsh
				</span>
				<span className="w-10" />
			</div>
			<div className="min-h-[248px] space-y-3 p-5 font-mono text-[13px] leading-relaxed">
				{lines.map((line, i) => {
					if (i > step) return null;
					const done = i < step;
					return (
						<div key={i}>
							<p>
								<span className="text-highlight">❯</span>{' '}
								<span className="text-ink-foreground">
									{done ? line.cmd : line.cmd.slice(0, typed)}
								</span>
								{i === step && step < lines.length && (
									<span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-ink-foreground" />
								)}
							</p>
							{done && (
								<motion.div
									initial={{ opacity: 0, y: 4 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.3 }}
									className="mt-1"
								>
									{line.out}
								</motion.div>
							)}
						</div>
					);
				})}
				{step >= lines.length && (
					<p>
						<span className="text-highlight">❯</span>{' '}
						<span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-ink-foreground" />
					</p>
				)}
			</div>
		</motion.div>
	);
}
