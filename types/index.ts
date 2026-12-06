export interface SocialLink {
	name: string;
	url: string;
	icon: React.ReactNode; // For Lucide icons
}
/*
For type,
faculty and student are for current members
alumni_faculty and alumni_student are for past members
**/
export interface TeamMember {
	type?: 'faculty' | 'student' | 'alumni_faculty' | 'alumni_student';
	name: string;
	roleAtACMHITK: string;
	roleAtHITK: string;
	currentRole?: string;
	image: string;
	bio: string;
	achievements: string | null;
	socials: SocialLink[];
}

/* ─── Events ─────────────────────────────────────────────────────────── */

export interface Speaker {
	name: string;
	/** One line: roles, affiliations and education, e.g. "Co-Founder, X · M.Tech, IIT Patna". */
	credentials?: string;
	bio?: string;
	/** Only for events with several talks. */
	talkTitle?: string;
	/** This speaker's own talk. A blank line starts a new paragraph. */
	abstract?: string;
}

export interface ScheduleItem {
	/** "2:45 PM - 2:55 PM" */
	time: string;
	title: string;
	description?: string;
}

export interface EventFormat {
	rounds: { title: string; description?: string }[];
	/** "Teams of 4" */
	teamSize?: string;
	/** How winners are decided. */
	judging?: string;
}

export interface Prize {
	pool?: number;
	breakdown?: { position: string; amount: number }[];
	/** Goodies, certificates, MAR points and the like. */
	perks?: string[];
}

/** Photos of an event, served from /webp/events/<folder>/<file>. */
export interface PhotoSet {
	folder: string;
	files: string[];
}

export interface Event {
	// Identity and timing
	title: string;
	tagline?: string;
	type: string;
	/** Machine-readable date. Drives sorting, upcoming/past and the academic session. */
	date: string;
	endDate?: string;
	displayDate?: string;
	time?: string;
	location?: string;
	mode?: 'offline' | 'online' | 'hybrid';
	/** Academic session, e.g. "2024-25". Worked out from `date` when missing. */
	session?: string;

	/** The only short text: shown under the card and at the top of the modal. */
	summary?: string;

	// People
	speakers?: Speaker[];
	organizer?: string;
	collaborators?: string[];
	contacts?: { name: string; phone?: string; email?: string }[];

	// Structure
	schedule?: ScheduleItem[];
	format?: EventFormat;
	subEvents?: { title: string; summary?: string; format?: EventFormat }[];
	highlights?: string[];
	/** Lines for the "Important note" block. */
	notes?: string[];

	// Money
	/** Defaults to INR. */
	currency?: string;
	/** Missing or 0 means free, and the row is hidden. */
	entryFee?: number;
	prize?: Prize;

	// Registration and media
	status?: 'open' | 'closed';
	/** Announce this event in the strip (desktop) and pop-up (phone). Off unless true. */
	showBanner?: boolean;
	registration_link?: string;
	registration_deadline?: string;
	attendees?: number;
	bannerImages?: string[];
	attachments?: { name: string; url: string }[];
	photos?: PhotoSet;
}

/** A gallery album that is not an event, e.g. a regional meet or a visit. */
export interface Album {
	title: string;
	/** "November 2024", "9 February 2024"... */
	date: string;
	/** Needed when `date` is not a real date, e.g. "2022-23". */
	session?: string;
	photos: PhotoSet;
}
