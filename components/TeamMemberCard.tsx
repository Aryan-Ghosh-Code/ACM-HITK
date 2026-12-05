'use client';

import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './ui/dialog';
import { cn } from '@/lib/utils';
import { TeamMember } from '@/types';
import { DialogClose } from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { useState } from 'react';

export function Socials({ member, className }: { member: TeamMember; className?: string }) {
	return (
		<div className={cn('flex gap-1', className)}>
			{member.socials.map((s) => (
				<a
					key={s.url}
					href={s.url}
					target="_blank"
					rel="noopener noreferrer"
					title={s.name}
					aria-label={`${member.name} on ${s.name}`}
					onClick={(e) => e.stopPropagation()}
					className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground hover:text-background [&_svg]:h-4 [&_svg]:w-4"
				>
					{s.icon}
				</a>
			))}
		</div>
	);
}

/** Wraps any trigger element; clicking it opens the member's profile card. */
export function MemberDialog({
	member,
	children,
}: {
	member: TeamMember;
	children: React.ReactNode;
}) {
	return (
		<Dialog>
			<DialogTrigger asChild>{children}</DialogTrigger>
			<DialogContent
				hideCloseButton
				className="max-h-[92vh] w-[94vw] max-w-2xl gap-0 overflow-hidden rounded-3xl border-border p-0 sm:rounded-3xl"
			>
				<ProfileCard member={member} />
			</DialogContent>
		</Dialog>
	);
}

function ProfileCard({ member }: { member: TeamMember }) {
	const { name, roleAtACMHITK, roleAtHITK, currentRole, image, bio, achievements } = member;
	const isAlumni = member.type === 'alumni_faculty' || member.type === 'alumni_student';
	const [tab, setTab] = useState<'about' | 'achievements'>('about');
	const tabs = [
		{ id: 'about' as const, label: 'About' },
		...(achievements ? [{ id: 'achievements' as const, label: 'Achievements' }] : []),
	];

	return (
		<div className="max-h-[92vh] overflow-y-auto overscroll-contain">
			{/* Cover */}
			<div className="relative h-32 overflow-hidden bg-ink sm:h-40">
				<div
					aria-hidden
					className="absolute inset-0 bg-dots opacity-25 [--border:0_0%_100%]"
				/>
				<div
					aria-hidden
					className="absolute -right-10 -top-16 h-48 w-48 rotate-45 rounded-[2rem] border-2 border-primary/70"
				/>
				<div
					aria-hidden
					className="absolute right-36 top-8 h-3 w-3 rounded-full bg-highlight"
				/>
				<div
					aria-hidden
					className="absolute bottom-6 right-16 h-6 w-6 rotate-45 border-2 border-ink-foreground/30"
				/>
				<p className="absolute left-6 right-16 top-5 truncate font-mono text-[10px] uppercase tracking-[0.25em] text-ink-foreground/50 sm:left-8">
					<span className="hidden sm:inline">Heritage Institute of Technology · </span>ACM
					Student Chapter
				</p>
				<DialogClose
					className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-foreground/10 text-ink-foreground transition-colors hover:bg-ink-foreground hover:text-ink"
					aria-label="Close"
				>
					<X className="h-4 w-4" />
				</DialogClose>
			</div>

			{/* Identity */}
			<div className="px-6 sm:px-8">
				<div className="-mt-16 flex flex-col items-start gap-5 sm:-mt-20 sm:flex-row sm:items-end">
					<div className="relative shrink-0">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src={image}
							alt={name}
							className="h-36 w-36 rounded-3xl border-4 border-background bg-muted object-cover object-top shadow-xl sm:h-44 sm:w-44"
						/>
						<span
							aria-hidden
							className="absolute -bottom-1 -right-1 h-5 w-5 rotate-45 border-4 border-background bg-primary"
						/>
					</div>
					<div className="min-w-0 pb-1">
						<p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-foreground">
							{roleAtACMHITK}
						</p>
						<DialogTitle className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-[2.1rem]">
							{name}
						</DialogTitle>
						<DialogDescription className="mt-1.5 text-sm text-muted-foreground">
							{isAlumni && currentRole ? currentRole : roleAtHITK}
						</DialogDescription>
					</div>
				</div>

				{member.socials.length > 0 && (
					<div className="mt-6 flex flex-wrap gap-2">
						{member.socials.map((s) => (
							<a
								key={s.url}
								href={s.url}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground [&_svg]:h-4 [&_svg]:w-4"
							>
								{s.icon}
								{s.name}
							</a>
						))}
					</div>
				)}
			</div>

			{/* Tabs */}
			<div className="mt-8 border-t border-border">
				{tabs.length > 1 && (
					<div className="flex gap-6 border-b border-border px-6 sm:px-8" role="tablist">
						{tabs.map((t) => (
							<button
								key={t.id}
								type="button"
								role="tab"
								aria-selected={tab === t.id}
								onClick={() => setTab(t.id)}
								className={cn(
									'relative py-4 font-mono text-xs uppercase tracking-[0.16em] transition-colors',
									tab === t.id
										? 'text-foreground'
										: 'text-muted-foreground hover:text-foreground'
								)}
							>
								{t.label}
								{tab === t.id && (
									<motion.span
										layoutId={`profile-tab-${name}`}
										className="absolute inset-x-0 -bottom-px h-0.5 bg-primary"
									/>
								)}
							</button>
						))}
					</div>
				)}
				<AnimatePresence mode="wait">
					<motion.div
						key={tab}
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.25 }}
						className="px-6 py-6 sm:px-8 sm:py-8"
					>
						{tabs.length === 1 && <p className="eyebrow mb-3">About</p>}
						<p className="text-[15px] leading-relaxed text-muted-foreground">
							{tab === 'about' ? bio : achievements}
						</p>
					</motion.div>
				</AnimatePresence>
			</div>
		</div>
	);
}

export function TeamMemberCard({
	member,
	size = 'md',
}: {
	member: TeamMember;
	size?: 'md' | 'lg';
}) {
	const { name, roleAtACMHITK, roleAtHITK, currentRole, image } = member;
	const isAlumni = member.type === 'alumni_faculty' || member.type === 'alumni_student';
	const subline = isAlumni ? currentRole : roleAtHITK;

	return (
		<article className="group relative flex h-full flex-row overflow-hidden rounded-2xl sm:flex-col border border-border bg-card transition-colors duration-300 hover:border-foreground/30">
			<MemberDialog member={member}>
				<button
					type="button"
					data-cursor="view"
					className="relative block aspect-[4/5] w-[38%] shrink-0 overflow-hidden bg-muted text-left sm:w-full"
					aria-label={`View profile of ${name}`}
				>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src={image}
						alt={name}
						loading="lazy"
						className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
					/>
					<span className="absolute bottom-3 right-3 flex h-9 w-9 scale-0 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-300 ease-out group-hover:scale-100">
						<ArrowUpRight className="h-4 w-4" />
					</span>
				</button>
			</MemberDialog>
			<div
				className={cn(
					'flex flex-1 flex-col',
					'justify-center sm:justify-start',
					size === 'lg' ? 'p-4 sm:p-6' : 'p-4 sm:p-5'
				)}
			>
				<MemberDialog member={member}>
					<button
						type="button"
						className="block w-full text-left"
						aria-label={`Read ${name}'s profile`}
					>
						<span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-primary sm:text-[11px]">
							{roleAtACMHITK}
						</span>
						<span
							className={cn(
								'mt-1.5 block font-display font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary',
								size === 'lg' ? 'text-xl sm:text-2xl' : 'text-lg'
							)}
						>
							{name}
						</span>
						{subline && (
							<span className="mt-1 line-clamp-2 block text-xs text-muted-foreground sm:text-sm">
								{subline}
							</span>
						)}
					</button>
				</MemberDialog>
				{member.socials.length > 0 && (
					<Socials member={member} className="-ml-2 pt-3 sm:mt-auto" />
				)}
			</div>
		</article>
	);
}
