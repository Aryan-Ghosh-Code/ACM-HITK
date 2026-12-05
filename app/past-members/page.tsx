import { TeamMemberCard } from '@/components/TeamMemberCard';
import { Stagger, StaggerItem } from '@/components/motion';
import { CtaBand, PageHeader, SectionHeading } from '@/components/site/sections';
import { pastMembers } from '@/data/index';

export const metadata = { title: 'Past Members' };

export default function PastMembersPage() {
	const alumniFaculty = pastMembers.filter((m) => m.type === 'alumni_faculty').reverse();
	const alumniStudents = pastMembers.filter((m) => m.type === 'alumni_student');

	return (
		<>
			<PageHeader
				path="past-members"
				index="04.1"
				title="The legacy we build on."
				highlight={['legacy']}
				description="Faculty and students who shaped the Heritage Institute of Technology ACM Student Chapter, and where their paths have taken them since."
			/>

			<section className="container-page py-24 md:py-28">
				<SectionHeading
					index="01"
					eyebrow="Alumni faculty"
					title="Mentors who set the course."
					highlight={['course']}
				/>
				{alumniFaculty.length > 0 ? (
					<Stagger className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
						{alumniFaculty.map((m) => (
							<StaggerItem key={m.name}>
								<TeamMemberCard member={m} />
							</StaggerItem>
						))}
					</Stagger>
				) : (
					<p className="text-muted-foreground">No alumni faculty members to display.</p>
				)}
			</section>

			<section className="border-t border-border bg-secondary/50">
				<div className="container-page py-24 md:py-28">
					<SectionHeading
						index="02"
						eyebrow="Alumni students"
						title="Former board, current inspiration."
						highlight={['inspiration']}
					/>
					{alumniStudents.length > 0 ? (
						<Stagger
							className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
							gap={0.06}
						>
							{alumniStudents.map((m) => (
								<StaggerItem key={m.name}>
									<TeamMemberCard member={m} />
								</StaggerItem>
							))}
						</Stagger>
					) : (
						<p className="text-muted-foreground">No alumni students to display.</p>
					)}
				</div>
			</section>

			<CtaBand
				eyebrow="Keep the thread going"
				title="Be part of what comes next."
				primary={{ label: 'Join the chapter', href: '/join' }}
				secondary={{ label: 'Current team', href: '/team' }}
			/>
		</>
	);
}
