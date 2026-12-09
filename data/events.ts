import { Event } from '@/types';




export const upcomingEvents: Event[] = [
	/* Placeholder: replace with the real event once it is confirmed. */
	{
		title: 'Upcoming Session: Code Auction',
		type: 'Technical Session',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		collaborators: ['IQAC-HITK', 'IIC-HITK'],
		date: '2027-01-28',
		// time: 'TBA',
		displayDate: 'TBA',
		location: 'Heritage Institute of Technology',
		summary:
			'The prompts are gone. The answers remain. Uncover the lost prompts through the ultimate mind game showdown. Details for this upcoming event will be announced soon. Stay tuned for updates and get ready to test your problem-solving skills in this exciting session!',
		showBanner: false,
		bannerImages: ['/webp/event-banners/Code-Auction.webp'],
	},
];

/** All events, newest first. */
export const pastEvents: Event[] = [
	/* ─── 2026-27 ─────────────────────────────────────────────────────── */
	{
		title: 'When Does Rounding Randomness Preserve Correctness of an Algorithm?',
		type: 'Technical Session',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '2026-11-05',
		displayDate: '5th November 2026',
		time: '03:00 PM - 05:00 PM',
		location: 'ICT 312, Heritage Institute of Technology',
		session: '2026-27',
		summary:
			'A technical session on the correctness of randomized algorithms, the challenges of finite-precision computation, and when a pen-and-paper proof carries over to a real implementation.',
		speakers: [
			{
				name: 'Aranya Kumar Bal',
				credentials: 'PhD Scholar, ACMU, Indian Statistical Institute, Kolkata',
				abstract: `Verifying the correctness of algorithms is a crucial task for real-life applications. But consider randomized algorithms that draw samples from continuous distributions. Such distributions are unavailable when implementing the algorithms on finite-precision systems. Rather, the system can be modelled as "rounding" the real-valued draws onto its finite-precision number system. It is widely believed that such algorithms will run correctly after implementing the randomness draws from a distribution with high enough precision. This turns out to be false.

So the question becomes: when does a pen-and-paper proof of correctness of such algorithms transfer to a proof of correctness for finite-precision implementations? In this talk, we will discuss these topics at a high level. We will also give a set of sufficient conditions that one can check against their own algorithms: if the checks pass, then the pen-and-paper proof will transfer to a proof of correctness for a large class of algorithms. As a bonus, passing these checks also tells one what amount of precision will suffice for implementation. If time permits, we will also discuss further related topics.`,
			},
		],
		collaborators: ['IQAC-HITK', 'IIC-HITK'],
		status: 'closed',
		attendees: 32,
		bannerImages: ['/webp/event-banners/Aranya-Kumar-Bal-Event.webp'],
		photos: {
			folder: 'ACM-Pics-2026_27/aranya-kumar-bal-event',
			files: [
				'IMG-20261105-WA0061.webp',
				'IMG-20261105-WA0062.webp',
				'IMG-20261105-WA0063.webp',
				'IMG-20261105-WA0064.webp',
				'IMG-20261105-WA0065.webp',
				'IMG-20261105-WA0066.webp',
				'IMG-20261105-WA0067.webp',
				'IMG-20261106-WA0005.webp',
				'IMG-20261106-WA0006.webp',
				'IMG-20261106-WA0007.webp',
				'IMG-20261106-WA0008.webp',
				'IMG-20261106-WA0009.webp',
				'IMG-20261106-WA0010.webp',
				'IMG-20261106-WA0011.webp',
				'IMG-20261106-WA0012.webp',
			],
		},
	},
	{
		title: 'From Prompts to Intelligence: The Art of Prompt Engineering in Generative AI',
		type: 'Industry Interaction Session',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		collaborators: ['IQAC-HITK', 'IIC-HITK'],
		date: '2026-11-04',
		displayDate: '4th November 2026',
		time: '03:00 PM - 05:00 PM',
		location: 'CME 108, Heritage Institute of Technology',
		session: '2026-27',
		summary:
			'An industry interaction session on the art and science of prompt engineering, with practical techniques and real-world applications of Generative AI, a quiz and a hands-on PromptCraft challenge.',
		speakers: [
			{
				name: 'Indranath Chatterjee',
				credentials:
					'Manager, AI-ML, Capgemini · 10 years in Generative AI, NLP and Computer Vision',
			},
		],
		format: {
			rounds: [
				{
					title: 'Technical Talk',
					description:
						'The art and science of prompt engineering: how effective prompts guide AI systems, with practical techniques and real-world applications of Generative AI.',
				},
				{
					title: 'Interactive Quiz',
					description: 'A quiz round on the session, with gifts to win.',
				},
				{
					title: 'PromptCraft: Recreate with AI',
					description:
						'Participants are shown a reference image and must recreate it with carefully crafted prompts. The closest match wins.',
				},
			],
		},
		prize: {
			perks: [
				'Prizes for the top three in the PromptCraft challenge',
				'Gifts for the quiz winners',
				'E-Certificates and MAR Points for registered participants who attend',
			],
		},
		notes: [
			'Seats are limited and registration through the Google Form is mandatory. Registrations may close before the deadline.',
			'ACM Student Chapter members who have already registered need not register again.',
			'Registered students will be seated on a first-come, first-served basis, and attendance will be marked during the event.',
		],
		status: 'closed',
		registration_link: 'https://forms.gle/73MvqDbaMYTEpP8NA',
		registration_deadline: '2026-11-04T10:00:00+05:30',
		attendees: 64,
		bannerImages: ['/webp/event-banners/Indranath-Chatterjee-Event.webp'],
		photos: {
			folder: 'ACM-Pics-2026_27/indranath-chatterjee-event',
			files: [
				'IMG-20261104-WA0021.webp',
				'IMG-20261104-WA0061.webp',
				'IMG-20261104-WA0065.webp',
				'IMG-20261104-WA0071.webp',
				'IMG-20261104-WA0074.webp',
				'IMG-20261104-WA0078.webp',
				'IMG-20261104-WA0079.webp',
				'IMG-20261104-WA0082.webp',
				'IMG-20261104-WA0084.webp',
				'IMG-20261104-WA0091.webp',
				'IMG-20261104-WA0092.webp',
				'IMG-20261104-WA0093.webp',
				'IMG-20261104-WA0107.webp',
				'IMG-20261104-WA0110.webp',
				'IMG-20261104-WA0111.webp',
				'IMG-20261104-WA0120.webp',
				'IMG-20261104-WA0124.webp',
				'IMG-20261104-WA0127.webp',
				'IMG-20261104-WA0129.webp',
				'IMG-20261104-WA0239.webp',
				'IMG-20261104-WA0243.webp',
				'IMG-20261104-WA0244.webp',
				'IMG-20261104-WA0245.webp',
				'IMG-20261104-WA0247.webp',
				'IMG-20261104-WA0255.webp',
				'IMG-20261104-WA0266.webp',
			],
		},
	},
	{
		title: 'Engineering Real-World Systems: From Hardware to AI to Software',
		type: 'Industry Interaction Session',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '2026-08-24',
		displayDate: '24th August 2026',
		time: '12:00 PM - 02:00 PM',
		location: 'THA Auditorium, The Heritage Academy',
		summary:
			'An industry interaction session on engineering real-world systems, covering the journey from hardware and IoT to robotics, AI, and software.',
		speakers: [
			{
				name: 'Arijit Das',
				credentials:
					'Co-Founder & Director, Aeonix Research & Innovations LLP · M.Tech, Computer Science, IIT Patna',
			},
		],
		collaborators: ['IQAC-HITK', 'IIC-HITK'],
		prize: {
			perks: [
				'Exciting ACM branded goodies for the winners of the Quiz Session',
				'Participants upon attending the session will receive E-Certificates and can earn MAR Points',
			],
		},
		status: 'open',
		registration_link: 'https://forms.gle/F951jYQeno4vT8F48',
		registration_deadline: '2026-08-24T11:59:00+05:30',
		attendees: 185,
		bannerImages: ['/webp/event-banners/Engineering-Real-World-Systems.webp'],
		photos: {
			folder: 'ACM-Pics-2026_27/aeonix-arijit-das',
			files: [
				'DSC06509.webp',
				'DSC06514.webp',
				'DSC06519.webp',
				'DSC06534.webp',
				'DSC06536.webp',
				'DSC06602.webp',
				'IMG 240826 56.webp',
				'IMG 240826 57.webp',
				'IMG 260825.webp',
				'IMG_1456 (1).webp',
				'IMG_1459.webp',
			],
		},
	},
	/* ─── 2025-26 ─────────────────────────────────────────────────────── */
	{
		title: "Innovista'26: AI for Social Good",
		type: 'Technical Fest',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '2026-03-24',
		displayDate: '24th March 2026',
		time: '09:00 AM - 05:30 PM',
		location: 'SV Auditorium, Heritage Institute of Technology',
		attendees: 165,
		summary:
			'A day dedicated to innovation, ideas, and real-world impact. Supported by ACM India under the Activity-Based Funding (ABF) scheme, the event brings together students and innovators to explore how Artificial Intelligence can be leveraged to solve pressing societal challenges.',
		speakers: [
			{
				name: 'Dr. Sriparna Saha',
				credentials: 'Associate Professor, IIT Patna · ACM India Eminent Speaker',
				talkTitle:
					'Multi-Modal Data Integration and Analysis for Cancer Prognosis Using Machine Learning Models',
			},
			{
				name: 'Dr. Soumya Sen',
				credentials: 'Assistant Professor, University of Calcutta',
				talkTitle: 'Automation for All: Agentic AI is the Future',
			},
		],
		subEvents: [
			{
				title: "IDEAPOLIS'26: Inter-College Ideathon",
				summary:
					'A competitive ideathon where teams present AI-driven solutions addressing real-world societal challenges through innovation and creativity.',
				format: {
					rounds: [
						{
							title: 'Preliminary Round',
							description:
								'Teams submit a short project presentation (PDF). Selected teams are shortlisted for the final round.',
						},
						{
							title: 'Final Round',
							description:
								"Shortlisted teams present a 10-minute demo and pitch before a panel of judges during INNOVISTA'26.",
						},
					],
					teamSize: 'Teams of 4',
					judging:
						'Final evaluation is based on innovation, feasibility, impact, and presentation quality.',
				},
			},
		],
		prize: {
			pool: 14000,
			breakdown: [
				{ position: '1st Place', amount: 8000 },
				{ position: '2nd Place', amount: 4000 },
				{ position: '3rd Place', amount: 2000 },
			],
			perks: [
				'Mementoes and certificates for participants',
				'Exciting ACM Branded Goodies for winners',
				'Opportunities to interact with speakers, judges, and innovators',
			],
		},
		notes: [
			'Registration is mandatory for both attendees and IDEAPOLIS participants.',
			'Teams must submit their preliminary ideas before the deadline to qualify for the final round.',
			'Participation certificates will be awarded to attendees who attend all sessions.',
		],
		status: 'open',
		bannerImages: ['/webp/event-banners/Innovista.webp', '/webp/event-banners/Ideapolis.webp'],
		attachments: [
			{
				name: 'Innovista Full Program Schedule',
				url: '/attachments/Innovista26-Full-Program-Schedule.pdf',
			},
			{ name: 'Ideapolis PPT Template', url: '/attachments/Ideapolis-PPT-Template.pptx' },
		],
		photos: {
			folder: 'ACM-Pics-2025_26/innovista',
			files: [
				'innovista-0.webp',
				'innovista-1.webp',
				'innovista-2.webp',
				'innovista-3.webp',
				'innovista-4.webp',
				'innovista-5.webp',
				'innovista-6.webp',
				'innovista-7.webp',
				'innovista-8.webp',
				'innovista-9.webp',
				'innovista-10.webp',
				'innovista-11.webp',
				'innovista-12.webp',
				'innovista-13.webp',
				'innovista-14.webp',
				'innovista-15.webp',
				'innovista-16.webp',
				'innovista-17.webp',
				'innovista-18.webp',
				'innovista-19.webp',
			],
		},
	},
	{
		title: 'TechTussle',
		tagline: 'Ideas Collide. Arguments Ignite. Minds Dominate.',
		type: 'Technical Debate',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '2026-03-14',
		displayDate: '14th March 2026',
		time: '09:30 AM - 12:30 PM',
		location: 'CME 108, Heritage Institute of Technology',
		attendees: 54,
		summary:
			"An intense technical debate arena under DAKSHH'26, the Annual Techno-Management Fest of HITK. Participants clash with ideas, logic, and reasoning, defending their viewpoints and rethinking the future of technology through structured arguments and powerful rebuttals.",
		format: {
			rounds: [
				{
					title: 'Oxford-Style Debate',
					description:
						'The competition follows an Oxford-style debate structure conducted in English, encouraging clear arguments and strong rebuttals.',
				},
				{
					title: 'Dynamic Rounds',
					description:
						'The event progresses through multiple competitive rounds where participants debate emerging technology topics.',
				},
				{
					title: 'Spontaneous Topics',
					description:
						"Debate topics are revealed shortly before each round to test participants' spontaneity, preparation, and critical thinking.",
				},
			],
			judging:
				'Winners are decided based on clarity of arguments, logical structure, reasoning strength, and effectiveness of rebuttals.',
		},
		currency: 'INR',
		entryFee: 100,
		prize: {
			pool: 8000,
			breakdown: [
				{ position: '1st Place', amount: 5000 },
				{ position: '2nd Place', amount: 3000 },
			],
			perks: [
				"Exciting goodies and recognition at DAKSHH'26",
				'An opportunity to showcase debate, reasoning, and public speaking skills',
			],
		},
		notes: [
			'Registration is mandatory to participate in the event.',
			'Seats are limited, and early registration is strongly recommended.',
		],
		status: 'open',
		registration_link: 'https://www.dakshh-hitk.com/events/69973c71fe82b8a0b28321ef',
		registration_deadline: '2026-03-13T23:59:00+05:30',
		bannerImages: ['/webp/event-banners/Tech-Tussle.webp'],
		photos: {
			folder: 'ACM-Pics-2025_26/techtussle',
			files: [
				'techtussle-0.webp',
				'techtussle-1.webp',
				'techtussle-2.webp',
				'techtussle-3.webp',
				'techtussle-4.webp',
				'techtussle-5.webp',
				'techtussle-6.webp',
				'techtussle-7.webp',
				'techtussle-8.webp',
				'techtussle-9.webp',
				'techtussle-10.webp',
				'techtussle-11.webp',
				'techtussle-12.webp',
				'techtussle-13.webp',
				'techtussle-14.webp',
				'techtussle-15.webp',
				'techtussle-16.webp',
				'techtussle-17.webp',
				'techtussle-18.webp',
				'techtussle-19.webp',
			],
		},
	},
	{
		title: "Brainstorm'26",
		tagline: 'Where Logic Strikes Faster Than Light',
		type: 'Tech Quiz',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '2026-03-13',
		displayDate: '13th March 2026',
		time: '11:30 AM - 01:30 PM',
		location: 'ICT Basement Labs, Heritage Institute of Technology',
		attendees: 61,
		collaborators: ['DAKSHH: The Annual Techno-Management Fest of HITK', 'IIC-HITK'],
		summary:
			"An electrifying flagship challenge under DAKSHH'26, the Annual Techno-Management Fest of HITK. Designed as a high-energy Computer Science showdown, Brainstorm pushes participants beyond traditional quiz or coding formats. Through dynamic, multi-stage rounds, participants tackle challenges that test speed, logic, conceptual depth, and creative problem-solving, making it a true battle of minds.",
		format: {
			rounds: [
				{
					title: 'Round 1: Rapid Fundamentals',
					description:
						'A fast-paced round testing core Computer Science fundamentals and quick problem-solving ability.',
				},
				{
					title: 'Round 2: Applied Concepts',
					description:
						'Participants tackle challenges that require applying CS concepts and logical reasoning under time pressure.',
				},
				{
					title: 'Round 3: Core CS Showdown',
					description:
						'The final round focuses on deeper Computer Science reasoning and will act as the tie-breaker if scores are equal.',
				},
			],
			judging:
				'Final rankings will be determined by cumulative performance across all rounds.',
		},
		prize: {
			pool: 10000,
			breakdown: [
				{ position: '1st Place', amount: 5000 },
				{ position: '2nd Place', amount: 3000 },
				{ position: '3rd Place', amount: 2000 },
			],
			perks: [
				"Exciting goodies and recognition at DAKSHH'26",
				'An opportunity to showcase your problem-solving skills among the brightest minds on campus',
			],
		},
		notes: [
			'Registration is mandatory to participate in the event.',
			'Participants are advised to arrive on time and be ready for a fast-paced competition format.',
		],
		status: 'open',
		registration_link: 'https://www.dakshh-hitk.com/events/69973c71fe82b8a0b28321ee',
		registration_deadline: '2026-03-12T23:59:00+05:30',
		bannerImages: ['/webp/event-banners/Brainstorm-2026.webp'],
		photos: {
			folder: 'ACM-Pics-2025_26/brainstorm-26',
			files: [
				'brainstorm-26-0.webp',
				'brainstorm-26-1.webp',
				'brainstorm-26-2.webp',
				'brainstorm-26-3.webp',
				'brainstorm-26-4.webp',
				'brainstorm-26-5.webp',
				'brainstorm-26-11.webp',
				'brainstorm-26-6.webp',
				'brainstorm-26-7.webp',
				'brainstorm-26-8.webp',
				'brainstorm-26-9.webp',
				'brainstorm-26-10.webp',
			],
		},
	},
	{
		title: 'Turning the Keyboard into a Musical Instrument',
		type: 'Technical Talk',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '23 December 2025',
		displayDate: '23rd December 2025',
		time: '11:30 AM onwards',
		attendees: 42,
		location: 'ICT 312, Heritage Institute of Technology',
		session: '2025-26',
		summary:
			'Ever wondered how a regular computer keyboard can be transformed into a musical instrument? This technical session explores how Python can be used to build a real-time, cross-platform creative application, challenging the belief that high-performance creative software must rely solely on low-level languages.',
		speakers: [
			{
				name: 'Dr. Anustuv Pal',
				credentials:
					'Founder, QwertyZen Pvt. Ltd. · PhD, IISc Bangalore · Former Research Scientist, University of Tennessee',
			},
		],
		notes: [
			'Registration is mandatory to attend the event.',
			'Online participation certificates will be provided to students attending the full technical session.',
		],
		status: 'closed',
		registration_link: 'https://forms.gle/QKbEiPT7Cz8nKbpp7',
		registration_deadline: '2025-12-22T23:59:00+05:30',
		bannerImages: ['/webp/event-banners/turning-keyboard-into-musical-instrument.webp'],
		photos: {
			folder: 'ACM-Pics-2025_26/turning-keyboard-into-musical-instrument',
			files: [
				'turning-keyboard-into-musical-instrument-0.webp',
				'turning-keyboard-into-musical-instrument-1.webp',
				'turning-keyboard-into-musical-instrument-2.webp',
				'turning-keyboard-into-musical-instrument-3.webp',
				'turning-keyboard-into-musical-instrument-4.webp',
				'turning-keyboard-into-musical-instrument-5.webp',
				'turning-keyboard-into-musical-instrument-6.webp',
				'turning-keyboard-into-musical-instrument-7.webp',
				'turning-keyboard-into-musical-instrument-8.webp',
				'turning-keyboard-into-musical-instrument-9.webp',
				'turning-keyboard-into-musical-instrument-10.webp',
			],
		},
	},
	{
		title: 'Welcome.yml',
		tagline: 'The cloud is calling, are you ready to answer?',
		type: 'Tech Talk & Extempore',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '5 November 2025',
		displayDate: '5th November 2025',
		time: '2:45 PM to 5:00 PM',
		location: 'SV Auditorium, Heritage Institute of Technology',
		attendees: 348,
		session: '2025-26',
		summary:
			'An afternoon of innovation and inspiration: a Tech Talk by AWS professionals, an interactive orientation to the world of ACM, and a thrilling Extempore showdown on cutting-edge tech themes, all leading up to a valedictory celebration honoring the finest minds on campus.',
		speakers: [
			{
				name: 'Mr. Bubai Bal',
				credentials: 'Solutions Architect, AWS India',
			},
			{
				name: 'Mr. Ritwik Ray',
				credentials: 'Partner Success Manager, AWS India & SAARC',
				talkTitle: 'From Cloud to AI: How Technology Shapes the Future',
				abstract:
					"Together, cloud and AI are not just redefining industries; they are shaping new opportunities, careers, and solutions to real-world challenges. This talk introduces how these technologies work, why they matter, and how students can begin exploring them to become the architects of tomorrow's digital future.",
			},
		],
		schedule: [
			{
				time: '2:45 PM - 2:55 PM',
				title: 'Inaugural Address & Welcome Note',
				description:
					'Opening remarks by the Faculty Sponsor and the Heritage Institute of Technology ACM Student Chapter Core Team.',
			},
			{
				time: '2:55 PM - 4:00 PM',
				title: 'Technical Session: "From Cloud to AI: How Technology Shapes the Future"',
				description:
					"An engaging tech talk by AWS professionals Mr. Bubai Bal and Mr. Ritwik Ray. Discover how cloud computing and AI are revolutionizing industries and shaping tomorrow's digital innovators.",
			},
			{
				time: '4:00 PM - 4:15 PM',
				title: 'Orientation Session: Kickstart Your Journey with the Chapter',
				description:
					'A short orientation for first-year students introducing the Heritage Institute of Technology ACM Student Chapter and its initiatives in fostering computing excellence.',
			},
			{
				time: '4:15 PM - 4:45 PM',
				title: 'Unscripted Tech: Extempore Round',
				description:
					'The top 6 finalists, selected from the preliminary round, speak spontaneously on surprise tech topics, showcasing creativity, confidence, and clarity.',
			},
			{
				time: '4:45 PM - 5:00 PM',
				title: 'Valedictory & Prize Distribution',
				description:
					'Celebrating the brightest minds and rewarding the most inspiring voices of creativity and tech brilliance.',
			},
		],
		prize: {
			perks: [
				'Exciting prizes for top performers of "Unscripted Tech"',
				'E-Certificates and MAR Points for participants',
				'An opportunity to network with AWS professionals and chapter members',
			],
		},
		notes: [
			'Seats are limited and allocated on a first-come, first-served basis. Please arrive early to secure your seat.',
			'Be seated by 2:45 PM sharp.',
		],
		status: 'closed',
		registration_link: 'https://forms.gle/u3naFpvhTnQ91j1X7',
		registration_deadline: '2025-11-04T23:59:00+05:30',
		bannerImages: ['/webp/event-banners/Welcome-yml.webp'],
		photos: {
			folder: 'ACM-Pics-2025_26/welcome-yml',
			files: [
				'1.webp',
				'2.webp',
				'3.webp',
				'4.webp',
				'5.webp',
				'6.webp',
				'7.webp',
				'8.webp',
				'9.webp',
				'10.webp',
				'11.webp',
				'12.webp',
				'13.webp',
				'14.webp',
				'15.webp',
				'16.webp',
				'17.webp',
				'18.webp',
				'19.webp',
				'20.webp',
				'21.webp',
				'22.webp',
			],
		},
	},
	{
		title: 'Put On Your Computing Cap!',
		tagline: 'The stage is set, the buzz is real, and the world of computation is calling you!',
		type: 'Tech Talk & Quiz',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '2025-09-01',
		displayDate: '1st September 2025',
		time: '1:00 PM to 3:30 PM',
		location: 'CME 108, Heritage Institute of Technology',
		session: '2025-26',
		summary:
			'An electrifying event combining a technical session on HCI and an interactive quiz to test wit, logic, and computing knowledge.',
		speakers: [
			{
				name: 'Prof. (Dr.) Nabendu Chaki',
				credentials:
					'Professor & Former Head, CSE, University of Calcutta · Dean (Acting), Faculty of Engineering & Technology, University of Calcutta · Chair, ACM Professional Chapter, Kolkata',
				talkTitle: 'Using Formal Methods for Dialog Design in HCI',
				abstract:
					"Formal methods enable the analysis of dialogue properties, such as inconsistent navigation paths, dead-ends in the interaction, or overly complex sequences.Formal Representation of dialogs using State Machines, or PetriNets ensures that the designed dialogue adheres to specific requirements and properties, leading to a more robust and reliable interface. This eliminates ambiguity in dialogue specifications, leading to a clearer understanding of the system's behavior. Formalism in dialog design provides a framework for systematically refining and improving dialogue designs based on analysis and testing.",
			},
			{
				name: 'Mr. Snehasis Banerjee',
				credentials:
					'Lead Research Scientist, TCS Research · Guest Faculty, IIIT-G · Treasurer, ACM Professional Chapter, Kolkata',
			},
		],
		schedule: [
			{
				time: '1:00 PM - 2:15 PM',
				title: 'Technical Session',
				description:
					'Tech Talk: "Using Formal Methods for Dialog Design in HCI" by Prof. (Dr.) Nabendu Chaki.',
			},
			{ time: '2:15 PM - 2:30 PM', title: 'Break', description: 'Short intermission.' },
			{
				time: '2:30 PM - 3:15 PM',
				title: 'Interactive Quiz: "Prashna Bichitra"',
				description:
					'Hosted by Mr. Snehasis Banerjee; an audio-visual quiz testing logic, wit, and speed.',
			},
			{
				time: '3:15 PM - 3:30 PM',
				title: 'Valedictory & Prize Distribution',
				description: 'Closing remarks and prizes for top performers.',
			},
		],
		prize: {
			perks: [
				'Exciting prizes and goodies for top performers',
				'A chance to learn, compete, and connect with industry professionals',
				'Bragging rights!',
			],
		},
		notes: [
			'Seats are limited and allocated on a first-come, first-served basis. Registration does not guarantee a seat, please arrive early to secure yours.',
			'Be seated by 12:50 PM sharp.',
		],
		status: 'closed',
		registration_link: 'https://forms.gle/2rqNc18uXhCfox2x9',
		registration_deadline: '2025-08-31T23:59:00+05:30',
		bannerImages: ['/webp/event-banners/Put-On-Your-Computing-Cap.webp'],
		photos: {
			folder: 'ACM-Pics-2025_26/Put-On-Your-Computing-Cap',
			files: [
				'Put-On-Your-Computing-Cap-0.webp',
				'Put-On-Your-Computing-Cap-1.webp',
				'Put-On-Your-Computing-Cap-2.webp',
				'Put-On-Your-Computing-Cap-3.webp',
				'Put-On-Your-Computing-Cap-4.webp',
				'Put-On-Your-Computing-Cap-5.webp',
				'Put-On-Your-Computing-Cap-6.webp',
				'Put-On-Your-Computing-Cap-7.webp',
				'Put-On-Your-Computing-Cap-8.webp',
				'Put-On-Your-Computing-Cap-9.webp',
				'Put-On-Your-Computing-Cap-10.webp',
				'Put-On-Your-Computing-Cap-11.webp',
				'Put-On-Your-Computing-Cap-12.webp',
				'Put-On-Your-Computing-Cap-13.webp',
				'Put-On-Your-Computing-Cap-14.webp',
				'Put-On-Your-Computing-Cap-15.webp',
				'Put-On-Your-Computing-Cap-16.webp',
				'Put-On-Your-Computing-Cap-17.webp',
				'Put-On-Your-Computing-Cap-18.webp',
				'Put-On-Your-Computing-Cap-19.webp',
				'Put-On-Your-Computing-Cap-20.webp',
				'Put-On-Your-Computing-Cap-21.webp',
				'Put-On-Your-Computing-Cap-22.webp',
			],
		},
	},
	{
		title: 'Program Paradox',
		type: 'Workshop',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '8 August 2025',
		displayDate: '8th August 2025',
		attendees: 92,
		time: '2:30 PM to 5:00 PM',
		location: 'THA Auditorium, The Heritage Academy',
		session: '2025-26',
		summary:
			"Ever wondered if it's possible to design a program that can predict what another program will do? At first glance, it might sound like a thrilling possibility, but as you'll discover, there's a fascinating twist. An interactive workshop on the Halting Problem.",
		speakers: [{ name: 'Mohak Sarkar' }, { name: 'Aryan Ghosh' }],
		schedule: [
			{
				time: '2:30 PM - 3:00 PM',
				title: 'Introduction',
				description: 'Introduction to the Halting Problem.',
			},
			{
				time: '3:00 PM - 4:00 PM',
				title: 'Interactive Workshop',
				description: 'Dive into the Halting Problem with hands-on activities.',
			},
			{
				time: '4:00 PM - 4:45 PM',
				title: 'Quiz Showdown',
				description: 'Test your knowledge and win exciting prizes.',
			},
			{
				time: '4:45 PM - 5:00 PM',
				title: 'Valedictory',
				description: 'Wrap up the event with a final thought.',
			},
		],
		prize: { perks: ['Exclusive ACM Branded Goodies for top performers', 'Networking Opportunities'] },
		notes: ['Registration is free but mandatory. Limited seats available!'],
		status: 'closed',
		registration_link: 'https://forms.gle/bdc6NkxPgExRPEsw5',
		registration_deadline: '2025-08-06T23:59:00+05:30',
		bannerImages: ['/webp/event-banners/Program-Paradox-0.webp'],
		photos: {
			folder: 'ACM-Pics-2025_26/Program-Paradox',
			files: [
				'Program-Paradox-0.webp',
				'Program-Paradox-1.webp',
				'Program-Paradox-2.webp',
				'Program-Paradox-3.webp',
				'Program-Paradox-4.webp',
				'Program-Paradox-5.webp',
				'Program-Paradox-6.webp',
				'Program-Paradox-7.webp',
				'Program-Paradox-8.webp',
				'Program-Paradox-9.webp',
				'Program-Paradox-10.webp',
				'Program-Paradox-11.webp',
				'Program-Paradox-12.webp',
				'Program-Paradox-13.webp',
			],
		},
	},
	/* ─── 2024-25 ─────────────────────────────────────────────────────── */
	{
		title: 'Curvature in the Digital World: Theory, Computation, and Applications',
		type: 'Tech Talk',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'April 28, 2025',
		displayDate: '28th April 2025',
		location: 'ICT 301',
		session: '2024-25',
		speakers: [
			{
				name: 'Dr. Partha Bhowmick',
				abstract:
					'Discussion on a novel method for estimating curvature in digital curves using turns and twists over pixel-runs. A grammar-tree-based classification aligns digital geometry with regular languages, enabling applications in computer graphics, image processing, and digital art.',
			},
		],
		attendees: 12,
		bannerImages: [
			'/webp/event-banners/curvature-in-the-digital-world-theory-computation-and-applications.webp',
		],
		photos: {
			folder: 'ACM-Pics-2024_25/Geo-Tagged-Pic/28 April 2025 Partha Sir_s Talk',
			files: ['28_1.webp', '28_2.webp'],
		},
	},
	{
		title: "Brainstorm'25",
		tagline: 'Where Logic Strikes Faster Than Light',
		type: 'Tech Quiz',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'March 10, 2025',
		displayDate: '10th March 2025',
		location: 'ICT B07',
		session: '2024-25',
		summary:
			"A technical quiz named 'Brainstorm' where participants delved into real-world technical wonders, encouraging active enthusiasm, networking, and learning opportunities.",
		format: {
			rounds: [
				{
					title: 'Round 1: Rapid Fundamentals',
					description:
						'A fast-paced round testing core Computer Science fundamentals and quick problem-solving ability.',
				},
				{
					title: 'Round 2: Applied Concepts',
					description:
						'Participants tackle challenges that require applying CS concepts and logical reasoning under time pressure.',
				},
				{
					title: 'Round 3: Core CS Showdown',
					description:
						'The final round focuses on deeper Computer Science reasoning and will act as the tie-breaker if scores are equal.',
				},
			],
			judging:
				'Final rankings will be determined by cumulative performance across all rounds.',
		},
		attendees: 19,
		bannerImages: ['/webp/event-banners/Brainstorm-2025.webp'],
		photos: {
			folder: 'ACM-Pics-2024_25/Geo-Tagged-Pic/10th March BrainStorm_25',
			files: [
				'20250310_41311PM_ByGPSMapCamera.webp',
				'20250310_41327PM_ByGPSMapCamera.webp',
				'20250310_41331PM_ByGPSMapCamera.webp',
				'20250310_41508pm_ByGPSMapCamera.webp',
				'20250310_41511pm_ByGPSMapCamera.webp',
				'20250310_41517pm_ByGPSMapCamera.webp',
				'20250310_41520pm_ByGPSMapCamera.webp',
				'20250310_41527pm_ByGPSMapCamera.webp',
				'20250310_41534pm_ByGPSMapCamera.webp',
				'20250310_41553pm_ByGPSMapCamera.webp',
				'20250310_41556pm_ByGPSMapCamera.webp',
				'20250310_41620pm_ByGPSMapCamera.webp',
				'20250310_41622pm_ByGPSMapCamera.webp',
				'20250310_41629pm_ByGPSMapCamera.webp',
			],
		},
	},
	{
		title: 'Integrating Survey Data with Alternative Databases for Small Area Estimation',
		type: 'Lecture',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'January 15, 2025',
		displayDate: '15th January 2025',
		location: 'ICT 301',
		session: '2024-25',
		speakers: [
			{
				name: 'Dr. Partha Lahiri',
				abstract:
					'The session covered methods of integrating survey data with alternative databases for small area estimation and highlighted the role of the Joint Program in Survey Methodology (JPSM) in training graduate students in survey and data science.',
			},
		],
		attendees: 39,
		bannerImages: [
			'/webp/event-banners/integrating-survey-data-with-alternative-databases-for-small-area-estimation.webp',
		],
		photos: {
			folder: 'ACM-Pics-2024_25/Geo-Tagged-Pic/15 Jan Partha Sir & Prithiwish',
			files: ['Partha Sir.webp', 'Partha Sir_1.webp', 'Partha Sir_2.webp'],
		},
	},
	{
		title: 'Neuro-symbolic Approaches for Fine-Tuning Code Language Models',
		type: 'Lecture',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'January 15, 2025',
		displayDate: '15th January 2025',
		location: 'ICT 301',
		session: '2024-25',
		speakers: [
			{
				name: 'Prithwish Jana',
				abstract:
					'The talk explored neuro-symbolic approaches to unlock the potential of large language models in software engineering and mathematical reasoning, improving tasks such as code generation and proof synthesis.',
			},
		],
		attendees: 39,
		bannerImages: [
			'/webp/event-banners/neuro-symbolic-approaches-for-fine-tuning-code-language-models.webp',
		],
		photos: {
			folder: 'ACM-Pics-2024_25/Geo-Tagged-Pic/15 Jan Partha Sir & Prithiwish',
			files: ['Prithwish.webp', 'Prithwish_1.webp', 'Prithwish_2.webp', 'Prithwish_3.webp'],
		},
	},
	{
		title: 'Coding Piece by Piece',
		type: 'SIG AI-ML',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '26 September 2024',
		displayDate: '26th September 2024',
		session: '2024-25',
		photos: {
			folder: 'ACM-Pics-2024_25/Geo-Tagged-Pic/26th Sept. SIG AI-ML',
			files: ['SIG-AI-ML_26-09-2024_1.webp', 'SIG-AI-ML_26-09-2024_2.webp'],
		},
	},
	{
		title: 'Technical Debt in Machine Learning Systems',
		type: 'Seminar',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'September 4, 2024',
		displayDate: '4th September 2024',
		location: 'ICT Building',
		session: '2024-25',
		speakers: [
			{
				name: 'Uday Shaw',
				abstract:
					'In the context of software development, technical debt relates to the cost of refactoring or rework in the future that arises out of the prioritization of immediate expedience over long-term design. This talk discusses the accrual and management of technical debt in machine learning systems.',
			},
		],
		attendees: 36,
	},
	{
		title: 'The celebrated birthday problem',
		type: 'Seminar',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'August 8, 2024',
		displayDate: '8th August 2024',
		location: 'THA Hall, Heritage Academy',
		session: '2024-25',
		speakers: [
			{
				name: 'Dr. Bhaswar B. Bhattacharya',
				talkTitle: 'Birthday Paradox and its Algorithmic Applications',
				abstract:
					'What is the chance that among a group of friends, at least 2 of them have the same birthday? This is the celebrated birthday problem, which connects many seemingly disparate problems both within and beyond mathematics. In this talk, we will discuss different variations of the birthday paradox and their applications in computer science, specifically distributional property testing and computation of discrete logarithms.',
			},
			{
				name: 'Dr. Bhargab B. Bhattacharya',
				talkTitle: 'God Forever Geometrizes',
				abstract:
					'As Plato observed, nature is governed by the eternal laws of geometry. In this talk, we show some fascinating examples to demonstrate how geometry manifests in physics and in ancient architectures. Next, from the perspective of computational geometry, we demystify the problem of cutting a pizza or a sandwich. Finally, we demonstrate how 2D point-set polygonization yields assistance to differently-abled persons.',
			},
		],
		attendees: 82,
		photos: {
			folder: 'ACM-Pics-2024_25/Geo-Tagged-Pic/8th August BBB',
			files: ['1.webp', '2.webp', '3.webp', '4.webp', '5.webp', '6.webp'],
		},
	},
	{
		title: 'God Forever Geometrizes',
		type: 'Seminar',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'August 8, 2024',
		displayDate: '8th August 2024',
		location: 'THA Hall, Heritage Academy',
		session: '2024-25',
		speakers: [
			{
				name: 'Dr. Bhargab B. Bhattacharya',
				abstract:
					'As Plato observed, nature is governed by the eternal laws of geometry. In this talk, we show some fascinating examples to demonstrate how geometry manifests in physics and in ancient architecture. Next, from the perspective of computational geometry, we demystify the problem of cutting a pizza or a sandwich. Finally, we demonstrate how 2D point-set polygonization yields assistance to differently-abled persons.',
			},
		],
		attendees: 82,
	},
	/* ─── 2023-24 ─────────────────────────────────────────────────────── */
	{
		title: 'Generative A.I. workshop',
		type: 'Workshop',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'April 16, 2024',
		displayDate: '16th April 2024',
		session: '2023-24',
		highlights: [
			'Understanding the broad view of Generative AI',
			'Addressing the Fear',
			'Types of Generative AI architectures',
			'LLM and LIM',
			'Building an AI tool (Using Hugging Face)',
			'QnA',
		],
		attendees: 10,
		photos: {
			folder: 'ACM-Pics-2023_24/16_April_2024',
			files: ['Generative AI Pic1.webp', 'Generative AI Pic2.webp'],
		},
	},
	{
		title: 'Solving the Classic Distinct Element Problem with a Strikingly Simple Algorithm that Captivated Donald Knuth',
		type: 'Workshop',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'April 15, 2024',
		displayDate: '15th April 2024',
		session: '2023-24',
		speakers: [
			{
				name: 'Sourav Chakraborty',
				abstract:
					"We will present a very simple streaming algorithm on F_0 estimation that also caught the eye of Donald E. Knuth. In a recent article, Donald E. Knuth started with the following two paragraphs: \"Sourav Chakraborty, N. V. Vinodchandran, and Kuldeep S. Meel have recently proposed an interesting algorithm for the following problem: A stream of elements (a1, a2,..., am) is input, one at a time, and we want to know how many of them are distinct. In other words, if A = {a1, a2,..., am} is the set of elements in the stream, with multiplicities ignored, we want to know |A|, the size of that set. But we don't have much memory; in fact, |A| is probably a lot larger than the number of elements that we can hold in memory at any one time. What is a good strategy for computing an unbiased estimate of |A|? Their algorithm is not only interesting, it is extremely simple. Furthermore, it's wonderfully suited to teaching students who are learning the basics of computer science. (Indeed, ever since I saw it, a few days ago, I've been unable to resist trying to explain the ideas to just about everybody I meet.) Therefore I'm pretty sure that something like this will eventually become a standard textbook topic. This note is an initial approximation to what I might write about it if I were preparing a textbook about data streams.\"",
			},
		],
		attendees: 15,
		photos: {
			folder: 'ACM-Pics-2023_24/15_April_2024',
			files: [
				'Sourav Sir ACM 1.webp',
				'Sourav Sir ACM 2.webp',
				'Sourav Sir ACM 3.webp',
				'Sourav Sir ACM 4.webp',
				'Sourav Sir Presentation.webp',
				'Sourav Sir Presentation1.webp',
				'Sourav Sir Presentation2.webp',
			],
		},
	},
	{
		title: "Brainstorm'24",
		tagline: 'Where Logic Strikes Faster Than Light',
		type: 'Tech Quiz',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: '26 February 2024',
		displayDate: '26th February 2024',
		session: '2023-24',
		summary:
			"A technical quiz named 'Brainstorm' where participants delved into real-world technical wonders, encouraging active enthusiasm, networking, and learning opportunities.",
		format: {
			rounds: [
				{
					title: 'Round 1: Rapid Fundamentals',
					description:
						'A fast-paced round testing core Computer Science fundamentals and quick problem-solving ability.',
				},
				{
					title: 'Round 2: Applied Concepts',
					description:
						'Participants tackle challenges that require applying CS concepts and logical reasoning under time pressure.',
				},
				{
					title: 'Round 3: Core CS Showdown',
					description:
						'The final round focuses on deeper Computer Science reasoning and will act as the tie-breaker if scores are equal.',
				},
			],
			judging:
				'Final rankings will be determined by cumulative performance across all rounds.',
		},
		photos: {
			folder: 'ACM-Pics-2023_24/26_Feb_2024 Brainstorm',
			files: [
				'1.webp',
				'2.webp',
				'IMG-20240226-WA0003.webp',
				'IMG-20240226-WA0005.webp',
				'IMG-20240226-WA0006.webp',
				'IMG-20240226-WA0007.webp',
				'IMG-20240226-WA0008.webp',
			],
		},
	},
	{
		title: 'Brain Research - Implications in Science, Engineering and Society',
		type: 'Seminar',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'February 9, 2024',
		displayDate: '9th February 2024',
		session: '2023-24',
		summary:
			'The brain is one of the most connected organs of an organism. It directly connects to all the organs through a network of neurons. The brain interacts with the body through a combination of electrochemical and chemical processes. The brain also controls the body indirectly through hormones and neuropeptides. Similarly, the body also controls the brain by modulating its function through indirect and direct means. Besides, the brain is at the center of self-awareness and societal organization. All these require highly complex, real-time data processing and decision-making system. How does the brain manage it? Although the answer is not as simple as the question, neuroscience research does, however, clarify a great deal about controlling, modifying, and mimicking some of the brain functions in artificial systems. Understanding the brain involves a range of disciplines ranging from genetics and psychology to computer science.',
		attendees: 45,
	},
	{
		title: 'Computability and Complexity Theory - A Brief Introduction',
		type: 'Workshop',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'December 14, 2023',
		displayDate: '14th December 2023',
		session: '2023-24',
		speakers: [
			{
				name: 'Michael Chen',
				abstract:
					'What does it mean for something to be computable? What are some of the mathematical properties of general-purpose computers? What are their limitations? These are typical questions that are of interest to computability theorists. In this talk, we shall discuss answers to some of these questions and more. We shall also discuss some common results of Complexity Theory, by applying some space/time restriction on our model of computation.',
			},
		],
		attendees: 20,
		photos: {
			folder: 'ACM-Pics-2023_24/14th Dec_2023_ Michael Chen',
			files: ['Michael_s Talk_1.webp', 'Michael_s Talk_2.webp', 'Michael_s Talk_3.webp'],
		},
	},
	{
		title: 'Recommender Systems: Your Fairy Godmother of Choices',
		type: 'Seminar',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'September 27, 2023',
		displayDate: '27th September 2023',
		location: 'CB 504, CB Block, HITK',
		session: '2023-24',
		speakers: [
			{
				name: 'Ashmi Banerjee',
				abstract:
					"Have you ever wondered how online platforms magically suggest products, movies, or music that seem tailor-made for you? It's not magic; it's the power of Recommender Systems (RS). Join us in this informative and hands-on session as we demystify the world of RS and learn how these digital fairy godmothers work their magic to enhance user experiences.\n\nIn the first part of our talk, we'll dive deep into the world of Recommender Systems, shedding light on their applications, workings, and various types. You'll gain a comprehensive understanding of the foundations of RS, setting the stage for your journey into the world of personalized recommendations.\n\nIn the second part, get ready to put your knowledge to the test as we guide you through the process of building a simple RS model. We'll use a user-friendly framework, making it accessible to everyone. We'll share practical tips and best practices to help you fine-tune your RS and ensure it provides meaningful recommendations.\n\nJoin us for this exciting journey into the world of Recommender Systems, and discover how they can be your own fairy godmother of choices, making every digital interaction feel like it was designed just for you.",
			},
		],
		attendees: 47,
		photos: {
			folder: 'ACM-Pics-2023_24/27-SeP Ashmi',
			files: [
				'20230927_41347PMByGPSMapCamera.webp',
				'20230927_41353PMByGPSMapCamera.webp',
				'20230927_41405PMByGPSMapCamera.webp',
			],
		},
	},
	{
		title: 'Semiconductors to AI: Shaping Our Digital Future',
		type: 'Seminar',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'August 8, 2023',
		displayDate: '8th August 2023',
		session: '2023-24',
		summary:
			'The talk begins with the evolution of computers and the synergistic roles played by the twin disciplines of electronics engineering and computer science and how that synergy brought computers to its all-pervasive present state. After showing the spectacular growth of semiconductor devices and the ubiquitous nature of this technology, the talk hints at how this growth fuelled renewed interest in artificial intelligence and machine learning and the revolution that we all are currently witnessing because of that. In particular, the discourse shows the current advances in natural language processing and its potential impact on our everyday life. The talk concludes by showing some of those impacts of AI/ML and their possible far-reaching effects on our society, both good and adverse.',
		attendees: 23,
	},
	{
		title: 'Evaluation of Large Language Models: The Good, The Bad, and The Opportunities',
		type: 'Seminar',
		organizer: 'Heritage Institute of Technology ACM Student Chapter',
		date: 'August 4, 2023',
		displayDate: '4th August 2023',
		location: 'SV Auditorium, CB Block, HITK',
		session: '2023-24',
		speakers: [
			{
				name: 'Dr Tanmoy Chakraborty',
				abstract:
					'The recent sensation ChatGPT, powered by large language models (LLM) can be used to mimic a human conversationalist, ChatGPT is versatile. Among countless examples, it can write and debug computer programs, compose music, teleplays, fairy tales, and student essays, answer test questions, etc. It is an open issue: How can deep learning be incorporated to make it more efficient and reduce its drawbacks?',
			},
		],
		attendees: 100,
		photos: {
			folder: 'ACM-Pics-2023_24/Tanmoy Chakraborty talk on LLMs',
			files: ['Tanmoy-Chakraborty-talk.webp', 'Tanmoy-Chakraborty-talk-1.webp'],
		},
	},
];
