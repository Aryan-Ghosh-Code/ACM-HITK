'use client';

import { Marquee, Reveal, Stagger, StaggerItem } from '@/components/motion';
import { ButtonLink, SectionHeading } from '@/components/site/sections';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mic2, Trophy, Users, Wrench } from 'lucide-react';
import { useRef } from 'react';

const ticker = [
	'Tech Talks',
	'Workshops',
	'Tech Quizzes',
	'Hackathons',
	'Industry Sessions',
	'Debates',
	'Research',
	'Fests',
];

const pillars = [
	{
		icon: Mic2,
		title: 'Talks & lectures',
		body: 'Researchers, faculty and industry engineers on what they are building and why it matters.',
	},
	{
		icon: Wrench,
		title: 'Hands-on workshops',
		body: 'Sessions where you leave with something that runs, not just slides.',
	},
	{
		icon: Trophy,
		title: 'Competitions',
		body: 'Brainstorm, TechTussle, Ideapolis and more, high-energy contests that reward sharp thinking.',
	},
	{
		icon: Users,
		title: 'Community',
		body: 'Peers, seniors and alumni who help each other grow long after the event ends.',
	},
];

export function Ticker() {
	return (
		<div className="border-b border-border bg-foreground py-5 text-background">
			<Marquee duration={45}>
				{ticker.map((t) => (
					<span key={t} className="flex items-center">
						<span className="px-8 font-display text-3xl font-semibold tracking-tight md:text-5xl">
							{t}
						</span>
						<span className="h-3 w-3 rotate-45 bg-primary md:h-4 md:w-4" />
					</span>
				))}
			</Marquee>
		</div>
	);
}

const AboutUs = () => {
	const imgRef = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] });
	const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

	return (
		<section id="about" className="container-page scroll-mt-24 py-24 md:py-32">
			<SectionHeading
				index="01"
				eyebrow="Who we are"
				title="A local chapter of the world's largest computing society."
				highlight={['computing']}
				action={
					<ButtonLink href="/about" variant="outline">
						More about us
					</ButtonLink>
				}
			/>

			<div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
				<Reveal className="relative">
					<div
						aria-hidden
						className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl border-2 border-primary"
					/>
					<div
						ref={imgRef}
						className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-muted lg:aspect-[4/5]"
					>
						<motion.img
							src="/webp/general/about-us-img0.webp"
							alt="Members of the Heritage Institute of Technology ACM Student Chapter"
							style={{ y: imgY, scale: 1.18 }}
							className="h-full w-full object-cover"
						/>
					</div>
					<div className="absolute -left-3 top-8 rounded-2xl border border-border bg-background px-4 py-3 shadow-sm md:-left-8">
						<p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
							Founded
						</p>
						<p className="font-display text-lg font-semibold">18 · 12 · 2011</p>
					</div>
				</Reveal>

				<div className="flex flex-col justify-center">
					<Reveal>
						<p className="text-xl leading-relaxed text-foreground md:text-2xl">
							We are the student chapter of the Association for Computing Machinery at
							Heritage Institute of Technology, an inclusive space to explore
							cutting-edge technology, sharpen professional skills and build lasting
							connections in computing.
						</p>
					</Reveal>
					<Reveal delay={0.1}>
						<p className="mt-6 leading-relaxed text-muted-foreground">
							Through workshops, competitions, guest lectures and collaborative
							projects, we help members grow into thoughtful engineers and leaders in
							an ever-evolving field.
						</p>
					</Reveal>

					<Stagger className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
						{pillars.map((p, i) => (
							<StaggerItem
								key={p.title}
								className="group bg-background p-6 transition-colors duration-300 hover:bg-foreground hover:text-background"
							>
								<div className="flex items-center justify-between">
									<p.icon className="h-5 w-5 text-primary" />
									<span className="font-mono text-[11px] text-muted-foreground group-hover:text-background/60">
										0{i + 1}
									</span>
								</div>
								<h3 className="mt-6 font-display text-lg font-semibold">
									{p.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground group-hover:text-background/70">
									{p.body}
								</p>
							</StaggerItem>
						))}
					</Stagger>
				</div>
			</div>
		</section>
	);
};

export default AboutUs;
