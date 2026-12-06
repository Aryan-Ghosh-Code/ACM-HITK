import { Testimonials } from '@/components/Testimonials';
import { Stagger, StaggerItem } from '@/components/motion';
import { TeamContactGrid } from '@/components/site/TeamContactGrid';
import { CtaBand, PageHeader, SectionHeading } from '@/components/site/sections';
import { benefits } from '@/data/index';
import { joinContacts } from '@/data/team';
import { CHAPTER_EMAIL } from '@/lib/events';
import { ArrowUpRight, Mail } from 'lucide-react';

export const metadata = { title: 'Join Us' };

const JOIN_MAIL = `mailto:${CHAPTER_EMAIL}?subject=${encodeURIComponent('Joining the HITK ACM Student Chapter')}`;

export default function JoinPage() {
	return (
		<>
			<PageHeader
				path="join"
				index="06"
				title="Join the Heritage Institute of Technology ACM Student Chapter."
				highlight={['Join']}
				description="Become part of a vibrant community of computing enthusiasts and accelerate your journey in technology."
			/>

			<section className="container-page py-24 md:py-28">
				<SectionHeading
					index="01"
					eyebrow="Why join"
					title="What membership gets you."
					highlight={['membership']}
					description="The benefits and opportunities that await you as a member."
				/>
				<Stagger
					className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
					gap={0.08}
				>
					{benefits.map((b, i) => (
						<StaggerItem
							key={b.title}
							className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-background p-8 transition-colors duration-500 hover:bg-primary hover:text-primary-foreground"
						>
							<div className="flex items-start justify-between">
								<span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-all duration-500 group-hover:rotate-12 group-hover:bg-primary-foreground group-hover:text-primary">
									<b.icon className="h-5 w-5" />
								</span>
								<span className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground/70">
									/0{i + 1}
								</span>
							</div>
							<div>
								<h3 className="font-display text-2xl font-semibold tracking-tight">
									{b.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground group-hover:text-primary-foreground/80">
									{b.description}
								</p>
							</div>
						</StaggerItem>
					))}
					<StaggerItem className="flex min-h-[260px] flex-col justify-between bg-ink p-8 text-ink-foreground">
						<p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-foreground/50">
							Questions?
						</p>
						<div>
							<p className="font-display text-2xl font-semibold tracking-tight">
								Ask us anything about membership.
							</p>
							<a
								href={`mailto:${CHAPTER_EMAIL}`}
								className="mt-4 inline-flex items-center gap-2 break-all text-sm text-primary underline-offset-4 hover:underline"
							>
								<Mail className="h-4 w-4 shrink-0" />
								{CHAPTER_EMAIL}
							</a>
						</div>
					</StaggerItem>
				</Stagger>
			</section>

			<section className="border-t border-border bg-secondary/50">
				<div className="container-page py-24 md:py-28">
					<SectionHeading
						index="02"
						eyebrow="How to join"
						title="Get in touch."
						highlight={['touch']}
						description="Mail the chapter with your name, department and year, or reach one of the core team below."
					/>
					<a
						href={JOIN_MAIL}
						className="group inline-flex h-14 items-center gap-3 rounded-full bg-primary px-7 text-base font-medium text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
					>
						<Mail className="h-5 w-5" />
						{CHAPTER_EMAIL}
						<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
					</a>
					<div className="mt-16">
						<TeamContactGrid contacts={joinContacts} />
					</div>
				</div>
			</section>

			<Testimonials />

			<CtaBand
				eyebrow="Start here"
				title="Ready to start your journey?"
				description="Join hundreds of students who have grown their skills and careers through the chapter."
				primary={{ label: 'Contact the core team', href: '/contact' }}
				secondary={{ label: 'See our events', href: '/events' }}
			/>
		</>
	);
}
