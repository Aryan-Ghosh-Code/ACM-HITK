import { TeamMemberCard } from '@/components/TeamMemberCard';
import { Stagger, StaggerItem } from '@/components/motion';
import { CtaBand, PageHeader, SectionHeading } from '@/components/site/sections';
import { currentTeam } from '@/data/index';
import { TeamMember } from '@/types';

export const metadata = { title: 'Team' };

const BOARD_ROLE = 'Board Member';

export default function TeamPage() {
	const faculty = currentTeam.filter((m) => m.type === 'faculty') as TeamMember[];
	const students = currentTeam.filter((m) => m.type === 'student') as TeamMember[];
	const officers = students.filter((m) => m.roleAtACMHITK !== BOARD_ROLE);
	const board = students.filter((m) => m.roleAtACMHITK === BOARD_ROLE);

	return (
		<>
			<PageHeader
				path="team"
				index="04"
				title="The people behind the chapter."
				highlight={['people']}
				description="Faculty who guide us, office bearers who lead, and a board that plans, builds and runs everything you see, from posters to podiums."
			/>

			<section className="container-page py-24 md:py-28">
				<SectionHeading
					index="01"
					eyebrow="Faculty"
					title="Guided by experience."
					highlight={['experience']}
					description="Our patron and faculty sponsor keep the chapter connected to research and to the wider ACM community."
				/>
				<Stagger className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:max-w-4xl">
					{faculty.map((m) => (
						<StaggerItem key={m.name} className="h-full">
							<TeamMemberCard member={m} size="lg" />
						</StaggerItem>
					))}
				</Stagger>
			</section>

			<section className="border-t border-border bg-secondary/40">
				<div className="container-page py-24 md:py-28">
					<SectionHeading
						index="02"
						eyebrow="Office bearers"
						title="The core that leads."
						highlight={['leads']}
						description={`${officers.length} chapter officers who set the direction for the session and keep the chapter running.`}
					/>
					<Stagger
						className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
						gap={0.07}
					>
						{officers.map((m) => (
							<StaggerItem key={m.name} className="h-full">
								<TeamMemberCard member={m} size="lg" />
							</StaggerItem>
						))}
					</Stagger>
				</div>
			</section>

			<section className="container-page py-24 md:py-28">
				<SectionHeading
					index="03"
					eyebrow="Board members"
					title="The crew behind every event."
					highlight={['crew']}
					description={`${board.length} board members across years and branches, handling design, outreach, logistics and tech.`}
				/>
				<Stagger className="grid gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4" gap={0.05}>
					{board.map((m) => (
						<StaggerItem key={m.name} className="h-full">
							<TeamMemberCard member={m} />
						</StaggerItem>
					))}
				</Stagger>
			</section>

			<CtaBand
				eyebrow="Open roles every year"
				title="Want your face on this page?"
				description="Board positions open each session. Join the chapter, get involved, and step up."
				primary={{ label: 'Join the chapter', href: '/join' }}
				secondary={{ label: 'Meet past members', href: '/past-members' }}
			/>
		</>
	);
}
