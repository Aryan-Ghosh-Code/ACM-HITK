'use client';

import { EventCard } from '@/components/Events/EventCard';
import { EventModal } from '@/components/Events/EventModal';
import { Stagger, StaggerItem } from '@/components/motion';
import { ButtonLink, SectionHeading } from '@/components/site/sections';
import { pastEvents, upcomingEvents } from '@/data/index';
import { useNow } from '@/hooks/use-now';
import { splitEvents } from '@/lib/events';
import { Event } from '@/types';
import { useMemo, useState } from 'react';

const Events = () => {
	const [selected, setSelected] = useState<Event | null>(null);
	const now = useNow();

	const { list, hasUpcoming } = useMemo(() => {
		const { upcoming, archive } = splitEvents(
			upcomingEvents.filter((e) => e.showBanner),
			pastEvents,
			now ?? 0
		);
		if (now !== null && upcoming.length > 0)
			return { list: upcoming.slice(0, 3), hasUpcoming: true };
		return { list: (now === null ? pastEvents : archive).slice(0, 3), hasUpcoming: false };
	}, [now]);

	return (
		<section className="border-y border-border bg-secondary/50">
			<div className="container-page py-24 md:py-32">
				<SectionHeading
					index="02"
					eyebrow={hasUpcoming ? "What's next" : 'Recently'}
					title={
						hasUpcoming
							? 'Upcoming events worth showing up for.'
							: 'Fresh from the chapter calendar.'
					}
					highlight={['showing', 'calendar']}
					description={
						hasUpcoming
							? 'Workshops, talks and contests on the calendar. Grab a seat early.'
							: 'Nothing scheduled right this moment. Here is what we hosted most recently.'
					}
					action={
						<ButtonLink href="/events" variant="dark">
							All events
						</ButtonLink>
					}
				/>

				<Stagger
					key={String(hasUpcoming)}
					className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3"
					gap={0.12}
				>
					{list.map((event) => (
						<StaggerItem key={event.title}>
							<EventCard event={event} now={now} onSelect={setSelected} />
						</StaggerItem>
					))}
				</Stagger>
			</div>

			<EventModal isOpen={!!selected} onClose={() => setSelected(null)} event={selected} />
		</section>
	);
};

export default Events;
