import { PhotoSet } from '@/types';

export interface Meet {
	title: string;
	/** Shown on the page, e.g. "16 November 2024". */
	date: string;
	/** Used for the gallery album, e.g. "November 2024". */
	month: string;
	venue: string;
	host?: string;
	/** A blank line starts a new paragraph. */
	about: string;
	highlights?: string[];
	people?: { name: string; role: string }[];
	link?: { label: string; url: string };
	photos: PhotoSet;
}

/** ACM India East & North-East Annual Regional Meets the chapter attended, newest first. */
export const meets: Meet[] = [
	{
		title: 'ACM Annual Regional Meet 2026',
		date: '31 January 2026',
		month: 'January 2026',
		venue: 'TCS Wanderers Park, Kolkata',
		host: 'ACM India, East & North-East Region',
		about: `The chapter attended the ACM Annual Regional Meet (ARM) for East & North-East India, held at TCS Wanderers Park, Kolkata. The day brought together dignitaries, students and representatives from institutions across the region, and the exchange of ideas and experiences showed the strength of the ACM community beyond any one campus.

A one-on-one interaction with Dr. Abhijat Vichare, ACM India Eminent Speaker and Operations Manager of ACM India, gave the team practical guidance on planning better events. The chapter also presented its work on the day, covering the events and initiatives it ran between 17 November 2024 and 30 January 2026.

The meet reinforced the chapter's vision and its aim to contribute more actively to the wider ACM ecosystem.`,
		highlights: [
			'One-on-one interaction with Dr. Abhijat Vichare, ACM India',
			'Chapter presentation on achievements from 17 November 2024 to 30 January 2026',
			'Networking with chapters and institutions across East & North-East India',
		],
		people: [
			{ name: 'Nabendu Chaki', role: 'Chair, ACM Kolkata Chapter' },
			{ name: 'Sriparna Saha', role: 'ACM India Eminent Speaker, IIT Patna' },
			{ name: 'Indranil Mitra', role: 'Partner, PwC' },
			{
				name: 'Dr. Abhijat Vichare',
				role: 'ACM India Eminent Speaker and Operations Manager, ACM India',
			},
			{ name: 'Aryan Ghosh', role: 'Vice Chair (2025-26), presented for the chapter' },
		],
		link: { label: 'ARM 2026 event page', url: 'https://kolkata.acm.org/arm/' },
		photos: {
			folder: 'ACM-Pics-2025_26/ARM',
			files: ['arm01.webp', 'arm02.webp', 'arm03.webp', 'arm04.webp', 'arm05.webp'],
		},
	},
	{
		title: 'ACM Annual Regional Meet 2024',
		date: '16 November 2024',
		month: 'November 2024',
		venue: 'TCS Wanderers Auditorium, Sector V, Kolkata',
		host: 'ACM India, East & North-East region',
		about: `The second Annual Regional Meet for ACM India East & North-East, hosted by the ACM Kolkata Chapter in its tenth year. Student and professional members from across the region met for a day of talks, a panel and student chapter presentations, with the aim of sharing ideas and planning joint engagements.

The programme included talks on the future of IT, the future of privacy, and large language models, followed by a panel on computing in the AI age with views from academia, government, industry, management and research. In the afternoon, student chapters presented their work and proposed activities for the year ahead.`,
		highlights: [
			'Talks on the future of IT, privacy, and LLMs',
			'Panel discussion: Computing in the AI age',
			'Student chapter presentations and activity proposals',
			'Open forum with ACM representatives',
		],
		people: [
			{ name: 'Nabendu Chaki', role: 'Chair, ACM Kolkata Chapter' },
			{ name: 'Manojit Sengupta', role: 'TCS, Guest of Honour' },
			{ name: 'Sachin Lodha', role: 'Head, TCS Research; ACM India Eminent Speaker' },
			{ name: 'Swagatam Das', role: 'Professor, ISI Kolkata; ACM Distinguished Speaker' },
			{ name: 'Ankita Roy', role: 'Board Member (2024-25), presented for the chapter' },
		],
		link: { label: 'ARM 2024 event page', url: 'https://kolkata.acm.org/arm/arm24/' },
		photos: {
			folder: 'ACM-Pics-2024_25/ACM ARM',
			files: ['arm-img3.webp', 'arm-img2.webp', 'arm-img1.webp', 'arm-img0.webp'],
		},
	},
];
