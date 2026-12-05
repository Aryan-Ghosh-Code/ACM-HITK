import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { DotField } from '@/components/site/DotField';
import { CtaBand, PageHeader, SectionHeading } from '@/components/site/sections';
import { goals } from '@/data';
import { BookOpen, Eye, Handshake, Lightbulb, Target } from 'lucide-react';

export const metadata = { title: 'About' };

const base = '/webp/general';

const patrons = [
	{
		img: 'PKAgarwal-CEO-KBT.webp',
		name: 'Shri P. K. Agarwal',
		lines: ['CEO', 'Kalyan Bharti Trust'],
	},
	{
		img: 'Mr-BasabChaudhuri4-Principal.webp',
		name: 'Prof. (Dr.) Basab Chaudhuri',
		lines: ['Principal', 'Heritage Group of Institutions'],
	},
	{
		img: 'Dr-Subhashis-Majumder.webp',
		name: 'Prof. (Dr.) Subhashis Majumder',
		lines: ['HOD, CSE Department', 'Dean UG Affairs, HITK'],
		note: 'Co-founder of the chapter',
	},
	{
		img: 'Dr-Partha-Basuchowdhuri.webp',
		name: 'Prof. (Dr.) Partha Basuchowdhuri',
		lines: ['Former Associate Professor, CSE', 'Heritage Institute of Technology'],
		note: 'Co-founder of the chapter',
	},
];

const values = [
	'Innovation and creativity in problem-solving',
	'Inclusivity and diversity in all our activities',
	'Continuous learning and professional growth',
	'Collaboration and teamwork',
	'Ethical practices and social responsibility',
	'Excellence in everything we do',
];

const acmPoints = [
	{
		icon: BookOpen,
		title: 'Educational excellence',
		body: 'Promoting the highest standards in computing education and research worldwide.',
	},
	{
		icon: Lightbulb,
		title: 'Innovation hub',
		body: 'Fostering innovation and breakthrough discoveries in computing technologies.',
	},
	{
		icon: Handshake,
		title: 'Global network',
		body: 'Connecting computing professionals and students across the globe.',
	},
];

export default function AboutPage() {
	return (
		<>
			<PageHeader
				path="about"
				index="02"
				title="About the Heritage Institute of Technology ACM Student Chapter."
				highlight={['ACM']}
				description="Empowering the next generation of computing professionals through innovation, collaboration and continuous learning, since 2011."
			/>

			{/* Mission & Vision */}
			<section className="container-page py-24 md:py-28">
				<div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-2">
					{[
						{
							icon: Target,
							label: 'Mission',
							title: 'Bridge the classroom and the real world.',
							body: 'To create an inclusive and dynamic environment where students can explore cutting-edge technologies, develop professional skills, engage in meaningful research, and build lasting connections within the global computing community. We strive to bridge the gap between academic learning and industry requirements.',
						},
						{
							icon: Eye,
							label: 'Vision',
							title: 'Grow the leaders computing needs next.',
							body: 'To be the leading student organization that nurtures innovative thinking, promotes excellence in computing education, and produces future leaders who will drive technological advancement and positive change in society. We envision a community where every member thrives and contributes meaningfully.',
						},
					].map((b, i) => (
						<Reveal
							key={b.label}
							delay={i * 0.1}
							className="group bg-background p-8 transition-colors duration-500 hover:bg-foreground hover:text-background md:p-12"
						>
							<div className="flex items-center justify-between">
								<span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform duration-500 group-hover:rotate-12">
									<b.icon className="h-5 w-5" />
								</span>
								<span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground group-hover:text-background/60">
									Our {b.label}
								</span>
							</div>
							<h2 className="mt-10 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
								{b.title}
							</h2>
							<p className="mt-5 leading-relaxed text-muted-foreground group-hover:text-background/70">
								{b.body}
							</p>
						</Reveal>
					))}
				</div>
			</section>

			{/* What is ACM */}
			<section className="relative overflow-hidden bg-ink text-ink-foreground">
				<DotField tone="light" />
				<div className="container-page relative py-24 md:py-32">
					<div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-end">
						<Reveal>
							<p className="eyebrow text-ink-foreground/50">
								<span className="text-primary">01</span> / The parent body
							</p>
							<h2 className="mt-4 font-display text-5xl font-semibold leading-[1] tracking-tight md:text-7xl">
								What is <span className="text-primary">ACM</span>?
							</h2>
						</Reveal>
						<Reveal delay={0.1}>
							<p className="text-lg leading-relaxed text-ink-foreground/70 md:text-xl">
								The Association for Computing Machinery is the world&apos;s largest
								educational and scientific computing society, advancing computing as
								a science and a profession. ACM student chapters bring that network
								to campus, for mentoring, learning and bonding over shared
								interests.
							</p>
						</Reveal>
					</div>
					<Stagger className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-ink-foreground/10 bg-ink-foreground/10 md:grid-cols-3">
						{acmPoints.map((p, i) => (
							<StaggerItem key={p.title} className="bg-ink p-8">
								<div className="flex items-center justify-between">
									<p.icon className="h-6 w-6 text-primary" />
									<span className="font-mono text-xs text-ink-foreground/40">
										0{i + 1}
									</span>
								</div>
								<h3 className="mt-10 font-display text-xl font-semibold">
									{p.title}
								</h3>
								<p className="mt-2 text-ink-foreground/60">{p.body}</p>
							</StaggerItem>
						))}
					</Stagger>
				</div>
			</section>

			{/* Origin story */}
			<section className="container-page py-24 md:py-32">
				<SectionHeading
					index="02"
					eyebrow="Origin"
					title="How it all started."
					highlight={['started']}
					description="The beginning of a long-running journey in technology and community building."
				/>
				<div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
					<Reveal className="space-y-6 text-lg leading-relaxed text-muted-foreground">
						<p>
							ACM Student Chapters provide unique opportunities for networking,
							mentoring and bonding over common interests, supporting both the student
							community and the wider community outside the institution.
						</p>
						<p>
							The Heritage Institute of Technology ACM Student Chapter was founded by{' '}
							<span className="font-medium text-foreground">
								Prof. (Dr.) Subhashis Majumder
							</span>
							, HOD CSE &amp; Dean UG Affairs at HITK, and{' '}
							<span className="font-medium text-foreground">
								Prof. (Dr.) Partha Basuchowdhuri
							</span>
							, former Associate Professor, CSE at HITK, on{' '}
							<span className="font-medium text-foreground">18 December 2011</span>.
						</p>
						<div className="flex items-center gap-6 border-t border-border pt-6">
							<div>
								<p className="font-display text-5xl font-semibold tracking-tight text-foreground">
									2011
								</p>
								<p className="font-mono text-[11px] uppercase tracking-[0.15em]">
									Founded
								</p>
							</div>
							<div className="h-12 w-px bg-border" />
							<div>
								<p className="font-display text-5xl font-semibold tracking-tight text-foreground">
									CSE
								</p>
								<p className="font-mono text-[11px] uppercase tracking-[0.15em]">
									Home department
								</p>
							</div>
						</div>
					</Reveal>
					<Reveal delay={0.1} className="relative">
						<div
							aria-hidden
							className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-2 border-primary"
						/>
						<div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-muted">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								src={`${base}/about-us-img0.webp`}
								alt="Founding members of the chapter"
								className="h-full w-full object-cover"
							/>
						</div>
					</Reveal>
				</div>

				<Stagger className="mt-20 grid gap-6 md:grid-cols-3">
					{goals.map((g, i) => (
						<StaggerItem
							key={g.title}
							className="group rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary"
						>
							<div className="flex items-start justify-between">
								<span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent [&_svg]:h-7 [&_svg]:w-7 [&_svg]:text-primary">
									{g.icon}
								</span>
								<span className="font-mono text-xs text-muted-foreground">
									0{i + 1}
								</span>
							</div>
							<h3 className="mt-8 font-display text-2xl font-semibold tracking-tight">
								{g.title}
							</h3>
							<p className="mt-2 text-muted-foreground">{g.description}</p>
						</StaggerItem>
					))}
				</Stagger>
			</section>

			{/* Gratitude */}
			<section className="border-y border-border bg-secondary/50">
				<div className="container-page py-24 md:py-32">
					<SectionHeading
						index="03"
						eyebrow="Gratitude"
						title="With thanks to those who made it possible."
						highlight={['thanks']}
						description={
							<>
								Our heartfelt thanks to our founders for establishing the chapter on
								18 December 2011, and to the leadership of{' '}
								<a
									href="https://heritageit.edu/"
									target="_blank"
									rel="noopener noreferrer"
									className="font-medium text-foreground underline underline-offset-4"
								>
									Heritage Institute of Technology
								</a>{' '}
								and Kalyan Bharti Trust for continuous support and an environment
								that encourages innovation and academic excellence.
							</>
						}
					/>
					<Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
						{patrons.map((p) => (
							<StaggerItem key={p.name} className="group">
								<div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
									{/* eslint-disable-next-line @next/next/no-img-element */}
									<img
										src={`${base}/${p.img}`}
										alt={p.name}
										loading="lazy"
										className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
									/>
									{p.note && (
										<span className="absolute bottom-3 left-3 rounded-full bg-primary px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-primary-foreground">
											Co-founder
										</span>
									)}
								</div>
								<h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
									{p.name}
								</h3>
								{p.lines.map((l) => (
									<p key={l} className="text-sm text-muted-foreground">
										{l}
									</p>
								))}
							</StaggerItem>
						))}
					</Stagger>
				</div>
			</section>

			{/* Values & Culture */}
			<section className="container-page py-24 md:py-32">
				<SectionHeading
					index="04"
					eyebrow="Values & culture"
					title="What we stand for."
					highlight={['stand']}
				/>
				<div className="grid gap-14 lg:grid-cols-2">
					<Stagger className="border-t border-border" gap={0.06}>
						{values.map((v, i) => (
							<StaggerItem
								key={v}
								className="group flex items-center gap-6 border-b border-border py-5"
							>
								<span className="font-mono text-xs text-muted-foreground">
									0{i + 1}
								</span>
								<span className="font-display text-xl font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
									{v}
								</span>
								<span className="ml-auto h-2.5 w-2.5 rotate-45 bg-border transition-colors duration-300 group-hover:bg-primary" />
							</StaggerItem>
						))}
					</Stagger>
					<Reveal
						delay={0.1}
						className="space-y-5 text-lg leading-relaxed text-muted-foreground"
					>
						<p className="font-display text-2xl font-medium leading-snug tracking-tight text-foreground md:text-3xl">
							We foster a culture of openness, curiosity and mutual support.
						</p>
						<p>
							We believe the best innovations come from diverse perspectives and
							collaborative effort. Members are encouraged to take initiative,
							experiment with new ideas, and learn from both successes and failures.
						</p>
						<p>
							We celebrate achievements together and support each other through
							challenges, creating bonds that extend well beyond college.
						</p>
					</Reveal>
				</div>
			</section>

			<CtaBand
				title="Ready to join our community?"
				description="Take the first step towards a journey of learning, growth and innovation."
				primary={{ label: 'Join the chapter', href: '/join' }}
				secondary={{ label: 'Contact us', href: '/contact' }}
			/>
		</>
	);
}
