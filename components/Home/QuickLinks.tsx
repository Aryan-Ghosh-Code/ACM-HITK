'use client';

import { Stagger, StaggerItem } from '@/components/motion';
import { CtaBand, SectionHeading } from '@/components/site/sections';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const links = [
	{
		title: 'Meet the team',
		body: 'The faculty and student board running the chapter this year.',
		href: '/team',
	},
	{
		title: 'Past members',
		body: 'Alumni who built the chapter, and where they are now.',
		href: '/past-members',
	},
	{
		title: 'Talk to us',
		body: 'Questions, collaborations or a talk you want to give? Reach out.',
		href: '/contact',
	},
];

const QuickLinks = () => {
	return (
		<>
			<section className="container-page border-t border-border py-24 md:py-32">
				<SectionHeading
					index="04"
					eyebrow="Get involved"
					title="Find your way in."
					highlight={['way']}
				/>
				<Stagger className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
					{links.map((l, i) => (
						<StaggerItem key={l.href} className="bg-background">
							<Link
								href={l.href}
								className="group relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden p-8 transition-colors duration-500 hover:bg-primary hover:text-primary-foreground"
							>
								<div className="flex items-start justify-between">
									<span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary-foreground/70">
										/0{i + 1}
									</span>
									<span className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:border-primary-foreground/40">
										<ArrowUpRight className="h-5 w-5" />
									</span>
								</div>
								<div>
									<h3 className="font-display text-3xl font-semibold tracking-tight">
										{l.title}
									</h3>
									<p className="mt-2 text-muted-foreground transition-colors group-hover:text-primary-foreground/80">
										{l.body}
									</p>
								</div>
							</Link>
						</StaggerItem>
					))}
				</Stagger>
			</section>
			<CtaBand
				title="Build. Learn. Lead. Together."
				description="Membership opens doors to workshops, mentors, competitions and a network that lasts well beyond graduation."
				primary={{ label: 'Become a member', href: '/join' }}
				secondary={{ label: 'See what we do', href: '/about' }}
			/>
		</>
	);
};

export default QuickLinks;
