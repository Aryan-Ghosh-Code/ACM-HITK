import { albums } from '@/data/albums';
import { pastEvents, upcomingEvents } from '@/data/events';
import { getAcademicSession, parseEventDate } from '@/lib/events';
import { PhotoSet } from '@/types';

export interface GalleryAlbum {
	name: string;
	/** Display date, e.g. "24 March 2026"; empty when only the session is known. */
	date: string;
	/** Sortable timestamp; 0 when the date is not a real date. */
	time: number;
	path: string;
	images: string[];
}

export interface GallerySection {
	year: string;
	events: GalleryAlbum[];
}

const pathOf = (p: PhotoSet) => `/${p.folder.replace(/^\/+/, '')}`;

/** Full dates read as "24 March 2026"; month-only dates stay as written. */
function displayDate(raw: string) {
	const d = parseEventDate(raw);
	if (!d) return raw;
	const hasDay =
		/^\d{4}-\d{2}-\d{2}/.test(raw) || /^\d{1,2}\s/.test(raw) || /\s\d{1,2},/.test(raw);
	if (!hasDay) return raw;
	return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

/**
 * The gallery, built from the photos on each event plus the non-event
 * albums, grouped by academic session with the newest first.
 */
function buildGallery(): GallerySection[] {
	const all: { session: string; album: GalleryAlbum }[] = [];

	for (const e of [...upcomingEvents, ...pastEvents]) {
		if (!e.photos?.files.length) continue;
		const session = e.session || getAcademicSession(e.date);
		if (!session) continue;
		all.push({
			session,
			album: {
				name: e.title.trim(),
				date: displayDate(e.date),
				time: parseEventDate(e.date)?.getTime() ?? 0,
				path: pathOf(e.photos),
				images: e.photos.files,
			},
		});
	}

	for (const a of albums) {
		const session = a.session || getAcademicSession(a.date);
		if (!session || !a.photos.files.length) continue;
		all.push({
			session,
			album: {
				name: a.title,
				date: a.date === session ? '' : displayDate(a.date),
				time: parseEventDate(a.date)?.getTime() ?? 0,
				path: pathOf(a.photos),
				images: a.photos.files,
			},
		});
	}

	const bySession = new Map<string, GalleryAlbum[]>();
	for (const { session, album } of all) {
		bySession.set(session, [...(bySession.get(session) ?? []), album]);
	}
	return Array.from(bySession.entries())
		.sort(([a], [b]) => parseInt(b, 10) - parseInt(a, 10))
		.map(([year, events]) => ({ year, events: events.sort((a, b) => b.time - a.time) }));
}

export const gallerySections = buildGallery();
