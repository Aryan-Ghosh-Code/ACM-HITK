'use client';

import { EASE_OUT } from '@/components/motion';
import { SectionHeading } from '@/components/site/sections';
import { testimonials } from '@/data/index';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Testimonials() {
	const [i, setI] = useState(0);
	const [paused, setPaused] = useState(false);
	const t = testimonials[i];

	const go = (d: number) => {
		setI((n) => (n + d + testimonials.length) % testimonials.length);
	};

	useEffect(() => {
		if (paused) return;
		const id = setTimeout(() => go(1), 4500);
		return () => clearTimeout(id);
	}, [i, paused]);

	return (
		<section className="border-y border-border bg-secondary/50">
			<div className="container-page py-24 md:py-32">
				<SectionHeading
					index="03"
					eyebrow="Alumni voices"
					title="Heard from those who've been here."
					highlight={['been']}
				/>
				<div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
					{/* Active voice: portrait beside the quote */}
					<div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-16">
						<div className="relative h-28 w-28 overflow-hidden rounded-2xl bg-muted lg:h-full lg:min-h-[380px] lg:w-full">
							<AnimatePresence initial={false}>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<motion.img
									key={t.name}
									src={t.image}
									alt={t.name}
									initial={{ opacity: 0, scale: 1.06 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.6, ease: EASE_OUT }}
									className="absolute inset-0 h-full w-full object-cover object-top"
								/>
							</AnimatePresence>
						</div>

						<div className="flex min-w-0 flex-col justify-between gap-8">
							{/* All quotes share one grid cell, so the height never jumps */}
							<div className="grid">
								{testimonials.map((p, idx) => (
									<motion.figure
										key={p.name}
										aria-hidden={idx !== i}
										initial={false}
										animate={
											idx === i
												? { opacity: 1, y: 0, visibility: 'visible' }
												: {
														opacity: 0,
														y: 16,
														transitionEnd: { visibility: 'hidden' },
													}
										}
										transition={{
											duration: 0.5,
											ease: EASE_OUT,
											delay: idx === i ? 0.15 : 0,
										}}
										className="flex flex-col [grid-area:1/1]"
									>
										<span
											aria-hidden
											className="h-8 select-none font-display text-7xl font-bold leading-none text-primary"
										>
											&ldquo;
										</span>
										<blockquote className="mt-4 text-pretty font-display text-xl font-medium leading-relaxed tracking-tight md:text-2xl md:leading-relaxed">
											{p.testimonial}
										</blockquote>
										<figcaption className="mt-8 border-l-2 border-primary pl-4">
											<p className="font-semibold">{p.name}</p>
											<p className="mt-0.5 text-sm text-muted-foreground">
												{p.role}
											</p>
										</figcaption>
									</motion.figure>
								))}
							</div>

							<div className="flex items-center gap-4">
								<button
									type="button"
									onClick={() => go(-1)}
									aria-label="Previous testimonial"
									className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
								>
									<ArrowLeft className="h-4 w-4" />
								</button>
								<button
									type="button"
									onClick={() => go(1)}
									aria-label="Next testimonial"
									className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
								>
									<ArrowRight className="h-4 w-4" />
								</button>
								<span className="ml-auto font-mono text-xs tabular-nums text-muted-foreground">
									<span className="text-foreground">
										{String(i + 1).padStart(2, '0')}
									</span>{' '}
									/ {String(testimonials.length).padStart(2, '0')}
								</span>
							</div>
						</div>
					</div>

					{/* People: the active one carries the auto-advance progress on its rule */}
					<div className="mt-14 flex gap-3 sm:gap-5">
						{testimonials.map((p, idx) => (
							<button
								key={p.name}
								type="button"
								aria-label={p.name}
								aria-current={idx === i}
								onClick={() => setI(idx)}
								className="group min-w-0 flex-1 text-left"
							>
								<span className="block h-0.5 overflow-hidden bg-border transition-colors group-hover:bg-muted-foreground/50">
									{idx === i && (
										<motion.span
											key={`${i}-${paused}`}
											className="block h-full origin-left bg-primary"
											initial={{ scaleX: paused ? 1 : 0 }}
											animate={{ scaleX: 1 }}
											transition={{
												duration: paused ? 0 : 4.5,
												ease: 'linear',
											}}
										/>
									)}
								</span>
								<span className="mt-4 flex items-center justify-center gap-3 md:justify-start">
									{/* eslint-disable-next-line @next/next/no-img-element */}
									<img
										src={p.image}
										alt=""
										className={`h-10 w-10 shrink-0 rounded-full object-cover transition-all duration-300 ${idx === i ? '' : 'opacity-50 grayscale group-hover:opacity-100 group-hover:grayscale-0'}`}
									/>
									<span
										className={`hidden truncate text-sm font-medium transition-colors md:block ${idx === i ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}
									>
										{p.name}
									</span>
								</span>
							</button>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
