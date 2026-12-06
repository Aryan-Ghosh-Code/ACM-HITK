'use client';

import { Terminal } from '@/components/Home/Terminal';
import { EASE_OUT, WordReveal } from '@/components/motion';
import { DotField } from '@/components/site/DotField';
import { ShapesField } from '@/components/site/ShapesField';
import { ButtonLink } from '@/components/site/sections';
import { useSiteReady } from '@/lib/site-ready';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useRef } from 'react';

const HeroSection = () => {
	const ref = useRef<HTMLElement>(null);
	const ready = useSiteReady();
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
	const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
	const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
	const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

	const enter = (delay: number) => ({
		initial: reduce ? false : { opacity: 0, y: 24 },
		animate: ready ? { opacity: 1, y: 0 } : undefined,
		transition: { duration: 0.9, ease: EASE_OUT, delay },
	});

	return (
		<section
			ref={ref}
			className="relative flex min-h-[100svh] flex-col overflow-hidden border-b border-border"
		>
			<DotField intro />
			<ShapesField density={0.4} />

			<motion.div
				style={reduce ? undefined : { y, opacity, scale }}
				className="container-page relative grid flex-1 items-center gap-14 pb-12 pt-32 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:pt-32"
			>
				<div>
					<motion.div
						{...enter(0)}
						className="mb-8 inline-flex items-center gap-3 rounded-full border border-border bg-background py-1.5 pl-1.5 pr-4 text-xs"
					>
						<span className="whitespace-nowrap rounded-full bg-foreground px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-background">
							Since 2011
						</span>
						<span className="text-muted-foreground">
							<span className="hidden sm:inline">
								Heritage Institute of Technology,{' '}
							</span>
							Kolkata
						</span>
					</motion.div>

					<WordReveal
						as="h1"
						text="Where curious minds compute what's next."
						highlight={['compute']}
						highlightClassName="text-primary"
						waitForLoader
						delay={0.05}
						stagger={0.07}
						className="font-display text-[2.9rem] font-semibold leading-[1] tracking-tight sm:text-6xl lg:text-[4.1rem] xl:text-[4.9rem]"
					/>

					<motion.p
						{...enter(0.45)}
						className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
					>
						The{' '}
						<span className="font-medium text-foreground">
							Heritage Institute of Technology ACM Student Chapter
						</span>{' '}
						brings together students who love to build, research and solve problems,
						learning from experts and from each other through talks, workshops and
						contests.
					</motion.p>

					<motion.div {...enter(0.6)} className="mt-10 flex flex-wrap items-center gap-3">
						<ButtonLink href="/join" variant="dark">
							Join the chapter
						</ButtonLink>
						<ButtonLink href="/events" variant="outline">
							Explore events
						</ButtonLink>
					</motion.div>

					<motion.p
						{...enter(0.8)}
						className="mt-8 hidden font-mono text-[11px] text-muted-foreground md:block"
					>
						<span className="text-primary">psst</span>: click anywhere in the
						background.
					</motion.p>
				</div>

				<motion.div
					initial={reduce ? false : { opacity: 0, y: 40, rotate: 2 }}
					animate={ready ? { opacity: 1, y: 0, rotate: 0 } : undefined}
					transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.35 }}
					className="relative mx-auto w-full max-w-lg"
				>
					<div
						aria-hidden
						className="absolute -left-6 -top-6 h-16 w-16 rotate-45 rounded-xl border-2 border-primary"
					/>
					<div
						aria-hidden
						className="absolute -bottom-5 -right-5 h-10 w-10 animate-float rounded-full bg-highlight"
					/>
					<Terminal />
				</motion.div>
			</motion.div>

			{/* Scroll cue */}
			<motion.a
				href="#about"
				initial={reduce ? false : { opacity: 0 }}
				animate={ready ? { opacity: 1 } : undefined}
				transition={{ duration: 1, delay: 1 }}
				className="relative mx-auto mb-8 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground md:flex"
			>
				<span className="flex h-10 w-10 items-center justify-center rounded-full border border-border">
					<ArrowDown className="h-4 w-4 animate-float" />
				</span>
				Scroll to explore
			</motion.a>
		</section>
	);
};

export default HeroSection;
