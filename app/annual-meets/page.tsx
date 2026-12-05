import { MeetSection } from '@/components/Meets/MeetSection';
import { CtaBand, PageHeader } from '@/components/site/sections';
import { meets } from '@/data/meets';

export const metadata = { title: 'Annual Regional Meets' };

export default function AnnualMeetsPage() {
	return (
		<>
			<PageHeader
				path="annual-meets"
				index="05.1"
				title="Beyond our campus."
				highlight={['campus']}
				description="Every year, ACM chapters across East & North-East India meet at the ACM Annual Regional Meet to share their work, hear from leaders in computing and plan what comes next. Here is how the chapter took part."
			/>
			{meets.map((m, i) => (
				<MeetSection key={m.title} meet={m} index={i} />
			))}
			<CtaBand
				eyebrow="See more"
				title="Every moment, in one place."
				primary={{ label: 'Open the gallery', href: '/photo-gallery' }}
				secondary={{ label: 'Browse events', href: '/events' }}
			/>
		</>
	);
}
