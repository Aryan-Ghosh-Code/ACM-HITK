import { Event } from '@/types';

export const CHAPTER_NAME = 'Heritage Institute of Technology ACM Student Chapter';
export const CHAPTER_EMAIL = 'acmhitk.studentchapter@gmail.com';
export const FOUNDED = '18 December 2011';

/** Parses an event date string; returns null for unparseable values. */
export function parseEventDate(value?: string): Date | null {
	if (!value) return null;
	const cleaned = value.replace(/Auguest/i, 'August');
	const d = new Date(cleaned);
	return isNaN(d.getTime()) ? null : d;
}

/**
 * Academic session for a date. The academic year runs April → March,
 * e.g. April 2025 – March 2026 → '2025-26'.
 */
export function getAcademicSession(dateStr: string): string | undefined {
	const d = parseEventDate(dateStr);
	if (!d) return undefined;
	const start = d.getMonth() < 3 ? d.getFullYear() - 1 : d.getFullYear();
	return `${start}-${(start + 1).toString().slice(-2)}`;
}

export function sessionOf(event: Event) {
	return event.session || getAcademicSession(event.date);
}

export function uniqueSessions(events: Event[]) {
	const set = new Set<string>();
	events.forEach((e) => {
		const s = sessionOf(e);
		if (s) set.add(s);
	});
	return Array.from(set).sort((a, b) => parseInt(b, 10) - parseInt(a, 10));
}

export function startOfToday(now: number) {
	const d = new Date(now);
	d.setHours(0, 0, 0, 0);
	return d.getTime();
}

export function splitEvents(upcoming: Event[], past: Event[], now: number) {
	const today = startOfToday(now);
	const isFuture = (e: Event) => {
		const d = parseEventDate(e.date);
		return d ? d.getTime() >= today : false;
	};
	const next = upcoming
		.filter(isFuture)
		.sort((a, b) => parseEventDate(a.date)!.getTime() - parseEventDate(b.date)!.getTime());
	const moved = upcoming
		.filter((e) => !isFuture(e))
		.map((e) => ({ ...e, session: sessionOf(e) }));
	const archive = [...moved, ...past].sort(
		(a, b) =>
			(parseEventDate(b.date)?.getTime() ?? 0) - (parseEventDate(a.date)?.getTime() ?? 0)
	);
	return { upcoming: next, archive };
}

/** True while the date is not announced yet, i.e. displayDate says TBA or TBD. */
export function isDateTBA(event: Event) {
	return /\bTB[AD]\b/i.test(event.displayDate ?? '');
}

export function formatShortDate(event: Event) {
	const d = parseEventDate(event.date);
	if (!d) return event.displayDate || event.date;
	return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function dateParts(event: Event) {
	const d = parseEventDate(event.date);
	if (!d) return null;
	return {
		day: d.toLocaleDateString('en-GB', { day: '2-digit' }),
		month: d.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase(),
		year: d.getFullYear(),
	};
}

export function hasSpeaker(event: Event) {
	return !!event.speakers?.length;
}

/** "Arijit Das" or "Mr. Bubai Bal & Mr. Ritwik Ray". */
export function speakerNames(event: Event) {
	const names = (event.speakers ?? []).map((s) => s.name);
	if (names.length <= 2) return names.join(' & ');
	return `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`;
}

/** The one short text an event shows under its card. */
export function cardText(event: Event) {
	return event.summary || event.speakers?.find((s) => s.abstract)?.abstract || '';
}

/** Every searchable string on an event, lower-cased. */
export function searchText(event: Event) {
	return [
		event.title,
		event.type,
		event.location,
		event.summary,
		...(event.speakers ?? []).flatMap((s) => [s.name, s.credentials, s.talkTitle]),
	]
		.filter(Boolean)
		.join(' ')
		.toLowerCase();
}

export function formatMoney(amount: number, currency = 'INR') {
	return new Intl.NumberFormat('en-IN', {
		style: 'currency',
		currency,
		maximumFractionDigits: 0,
	}).format(amount);
}

export function isRegistrationOpen(event: Event, now: number) {
	if (event.status !== 'open' || !event.registration_link) return false;
	if (!event.registration_deadline) return true;
	return new Date(event.registration_deadline).getTime() > now;
}
