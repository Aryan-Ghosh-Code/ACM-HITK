'use client';

import { EventModal } from '@/components/Events/EventModal';
import { formatShortDate } from '@/lib/events';
import { useSiteReady } from '@/lib/site-ready';
import { Event } from '@/types';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';

/**
 * Announces the next event as a small floating pill just under the navigation.
 * It overlays the page instead of pushing anything down, and looks the same on
 * desktop and phones. Closing it hides it for the rest of the visit only.
 */
export function UpcomingEventBanner({ event }: { event: Event }) {
	const [visible, setVisible] = useState(false);
	const [open, setOpen] = useState(false);
	const key = `banner-dismissed:${event.title}`;

	const ready = useSiteReady();

	useEffect(() => {
		if (!ready) return;
		const upcoming = new Date(event.date).getTime() > Date.now();
		if (!upcoming || sessionStorage.getItem(key) === 'true') return;
		const timer = setTimeout(() => setVisible(true), 900);
		return () => clearTimeout(timer);
	}, [ready, event, key]);

	const dismiss = () => {
		sessionStorage.setItem(key, 'true');
		setVisible(false);
	};

	const when = event.displayDate || formatShortDate(event);
	const actionLabel = event.registration_link ? 'Register' : 'Details';

	return (
		<>
			<AnimatePresence>
				{visible && (
					<motion.div
						role="status"
						aria-label="Upcoming event"
						initial={{ opacity: 0, y: -12, scale: 0.96 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -12, scale: 0.96 }}
						transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
						className="fixed inset-x-3 top-[4.75rem] z-30 flex justify-center sm:inset-x-6"
					>
						<div className="flex w-full max-w-2xl items-center gap-3 rounded-full border border-border bg-background/95 py-1.5 pl-4 pr-1.5 text-sm shadow-[0_8px_30px_-12px_hsl(var(--foreground)/0.25)] sm:w-auto">
							<span className="relative flex h-2 w-2 shrink-0">
								<span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-primary" />
								<span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
							</span>
							<span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-primary sm:inline">
								Up next
							</span>
							<button
								type="button"
								onClick={() => setOpen(true)}
								className="min-w-0 flex-1 truncate text-left font-medium hover:text-primary sm:max-w-[22rem]"
							>
								{event.title.trim()}
							</button>
							<span className="hidden shrink-0 font-mono text-xs text-muted-foreground md:inline">
								{when}
							</span>
							{event.registration_link ? (
								<a
									href={event.registration_link}
									target="_blank"
									rel="noopener noreferrer"
									className={actionClass}
								>
									{actionLabel}
									<ArrowUpRight className="h-3.5 w-3.5" />
								</a>
							) : (
								<button
									type="button"
									onClick={() => setOpen(true)}
									className={actionClass}
								>
									{actionLabel}
									<ArrowUpRight className="h-3.5 w-3.5" />
								</button>
							)}
							<button
								type="button"
								onClick={dismiss}
								aria-label="Dismiss"
								className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
							>
								<X className="h-4 w-4" />
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			<EventModal isOpen={open} onClose={() => setOpen(false)} event={open ? event : null} />
		</>
	);
}

const actionClass =
	'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-foreground hover:text-background';
