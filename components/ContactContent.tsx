'use client';

import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { PageHeader, SectionHeading } from '@/components/site/sections';
import { socialMedia, teamContacts } from '@/data/index';
import { CHAPTER_EMAIL } from '@/lib/events';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const subjects = [
	'General Inquiry',
	'Membership Question',
	'Event Information',
	'Technical Support',
	'Partnership Opportunity',
	'Other',
];

function Field({
	label,
	index,
	children,
	className,
}: {
	label: string;
	index: string;
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<label
			className={cn(
				'group block border-b border-border pb-3 transition-colors focus-within:border-primary',
				className
			)}
		>
			<span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors group-focus-within:text-primary">
				<span>{index}</span>
				{label}
			</span>
			{children}
		</label>
	);
}

const inputCls =
	'mt-2 w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground/50 focus:outline-none';

export default function ContactContent() {
	const [origin, setOrigin] = useState<string | null>(null);
	const [subject, setSubject] = useState(subjects[0]);
	const successRef = useRef<HTMLDivElement>(null);
	const searchParams = useSearchParams();
	const success = searchParams.get('success');

	useEffect(() => {
		if (success && successRef.current) {
			successRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
		}
	}, [success]);

	useEffect(() => {
		setOrigin(window.location.origin);
	}, []);

	return (
		<>
			<PageHeader
				path="contact"
				index="07"
				title="Let's talk."
				highlight={['talk']}
				description="Questions, suggestions, a talk you'd like to give or a collaboration in mind, we'd love to hear from you."
			/>

			{/* Form + info */}
			<section className="container-page py-24 md:py-28">
				<div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
					<div>
						<SectionHeading
							index="01"
							eyebrow="Write to us"
							title="Send a message."
							highlight={['message']}
							description="Fill out the form and we'll get back to you as soon as possible."
							className="md:mb-10 md:block"
						/>
						<Reveal delay={0.1} className="space-y-6">
							{[
								{
									icon: Mail,
									label: 'Email',
									value: (
										<a
											href={`mailto:${CHAPTER_EMAIL}`}
											className="link-underline break-all"
										>
											{CHAPTER_EMAIL}
										</a>
									),
								},
								{
									icon: Clock,
									label: 'Response time',
									value: 'Usually within 24–48 hours · Mon–Fri, 10 AM – 5 PM',
								},
								{
									icon: MapPin,
									label: 'Find us',
									value: (
										<>
											Department of Computer Science & Engineering, Heritage
											Institute of Technology
											<span className="mt-1 block font-normal text-muted-foreground">
												994 Madurdaha, Chowbaga Road, Anandapur, PO: East
												Kolkata Township, Kolkata 700 107
											</span>
										</>
									),
								},
							].map((r) => (
								<div key={r.label} className="flex gap-4">
									<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
										<r.icon className="h-4 w-4" />
									</span>
									<div>
										<p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
											{r.label}
										</p>
										<p className="mt-1 font-medium">{r.value}</p>
									</div>
								</div>
							))}
						</Reveal>
					</div>

					<Reveal delay={0.15}>
						<form
							action="https://formsubmit.co/23bc0cd5c33a9c0daea94ff147ec5183"
							method="POST"
							className="relative rounded-3xl border border-border bg-card p-6 sm:p-10"
						>
							<input type="hidden" name="_captcha" value="false" />
							<input
								type="hidden"
								name="_next"
								value={`${origin}/contact?success=true`}
							/>
							<input
								type="hidden"
								name="_subject"
								value="New Contact Form Submission - Heritage Institute of Technology ACM Student Chapter"
							/>
							<input
								type="text"
								name="_honey"
								style={{ display: 'none' }}
								tabIndex={-1}
								autoComplete="off"
							/>
							<input type="hidden" name="subject" value={subject} />

							<div className="grid gap-8 sm:grid-cols-2">
								<Field label="Full name" index="01">
									<input
										type="text"
										name="name"
										required
										placeholder="Ada Lovelace"
										className={inputCls}
									/>
								</Field>
								<Field label="Email" index="02">
									<input
										type="email"
										name="email"
										required
										placeholder="you@example.com"
										className={inputCls}
									/>
								</Field>
								<Field label="Phone" index="03" className="sm:col-span-2">
									<input
										type="tel"
										name="phone"
										required
										pattern="[0-9]{10}"
										title="Enter a valid 10-digit phone number"
										placeholder="10-digit mobile number"
										className={inputCls}
									/>
								</Field>
							</div>

							<div className="mt-8">
								<p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
									<span className="mr-2">04</span>What&apos;s it about?
								</p>
								<div
									className="mt-3 flex flex-wrap gap-2"
									role="radiogroup"
									aria-label="Subject"
								>
									{subjects.map((s) => (
										<button
											key={s}
											type="button"
											role="radio"
											aria-checked={subject === s}
											onClick={() => setSubject(s)}
											className={cn(
												'rounded-full border px-4 py-2 text-sm transition-all duration-300',
												subject === s
													? 'border-primary bg-primary text-primary-foreground'
													: 'border-border text-muted-foreground hover:border-foreground hover:text-foreground'
											)}
										>
											{s}
										</button>
									))}
								</div>
							</div>

							<Field label="Message" index="05" className="mt-8">
								<textarea
									name="message"
									rows={5}
									required
									placeholder="Tell us how we can help…"
									className={cn(inputCls, 'resize-none')}
								/>
							</Field>

							<button
								type="submit"
								className="group mt-10 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
							>
								Send message
								<Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
							</button>

							<div ref={successRef}>
								<AnimatePresence>
									{success && (
										<motion.div
											initial={{ opacity: 0, y: 10 }}
											animate={{ opacity: 1, y: 0 }}
											className="mt-6 flex items-center gap-3 rounded-2xl border border-primary bg-accent p-4 text-sm text-accent-foreground"
										>
											<CheckCircle2 className="h-5 w-5 shrink-0" />
											Message sent successfully. We&apos;ll get back to you
											soon.
										</motion.div>
									)}
								</AnimatePresence>
							</div>
						</form>
					</Reveal>
				</div>
			</section>

			{/* Team contacts */}
			<section className="border-y border-border bg-secondary/50">
				<div className="container-page py-24 md:py-28">
					<SectionHeading
						index="02"
						eyebrow="Direct lines"
						title="Reach the core team."
						highlight={['core']}
						description="For specific inquiries, contact our leadership directly."
					/>
					<Stagger className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
						{teamContacts.map((m) => (
							<StaggerItem key={m.name} className="group">
								<div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted">
									{/* eslint-disable-next-line @next/next/no-img-element */}
									<img
										src={m.image}
										alt={m.name}
										loading="lazy"
										className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
									/>
								</div>
								<h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
									{m.name}
								</h3>
								<p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
									{m.role}
								</p>
								<div className="mt-4 flex gap-2">
									<a
										href={`mailto:${m.email}`}
										className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border py-2 text-sm transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
									>
										<Mail className="h-4 w-4" /> Email
									</a>
									<a
										href={
											m.linkedinUrl.startsWith('http')
												? m.linkedinUrl
												: `https://${m.linkedinUrl}`
										}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border py-2 text-sm transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
									>
										<Linkedin className="h-4 w-4" /> LinkedIn
									</a>
								</div>
							</StaggerItem>
						))}
					</Stagger>
				</div>
			</section>

			{/* Social */}
			<section className="container-page py-24 md:py-28">
				<SectionHeading
					index="03"
					eyebrow="Elsewhere"
					title="Follow along."
					highlight={['along']}
					description="Stay connected with our latest activities and announcements."
				/>
				<Stagger className="border-t border-border">
					{socialMedia.map((s, i) => (
						<StaggerItem key={s.name}>
							<a
								href={s.url}
								target="_blank"
								rel="noopener noreferrer"
								className="group relative flex items-center gap-6 overflow-hidden border-b border-border py-6 md:py-8"
							>
								<span className="absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-500 ease-out group-hover:scale-y-100" />
								<span className="relative font-mono text-xs text-muted-foreground transition-colors group-hover:text-background/60 md:pl-4">
									0{i + 1}
								</span>
								<s.icon className="relative h-6 w-6 shrink-0 transition-colors group-hover:text-background" />
								<span className="relative font-display text-3xl font-semibold tracking-tight transition-all duration-500 group-hover:translate-x-2 group-hover:text-background md:text-5xl">
									{s.name}
								</span>
								<span className="relative ml-auto hidden max-w-sm text-sm text-muted-foreground transition-colors group-hover:text-background/70 md:block">
									{s.description}
								</span>
								<ArrowUpRight className="relative h-6 w-6 shrink-0 transition-all duration-500 group-hover:rotate-45 group-hover:text-background md:mr-4" />
							</a>
						</StaggerItem>
					))}
				</Stagger>

				<Reveal className="mt-16 flex flex-wrap gap-3">
					{[
						{ label: 'Membership', href: '/join' },
						{ label: 'Events', href: '/events' },
						{ label: 'About the chapter', href: '/about' },
					].map((l) => (
						<Link
							key={l.href}
							href={l.href}
							className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-foreground"
						>
							{l.label}
							<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
						</Link>
					))}
				</Reveal>
			</section>
		</>
	);
}
