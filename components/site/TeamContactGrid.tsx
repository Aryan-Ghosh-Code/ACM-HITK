'use client';

import { Stagger, StaggerItem } from '@/components/motion';
import { Linkedin, Mail } from 'lucide-react';

export interface TeamContact {
	name: string;
	role: string;
	email: string;
	linkedinUrl: string;
	image: string;
}

/** Photo cards with Email and LinkedIn buttons, used on Contact and Join. */
export function TeamContactGrid({ contacts }: { contacts: TeamContact[] }) {
	return (
		<Stagger className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
			{contacts.map((m) => (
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
	);
}
