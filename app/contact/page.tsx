import ContactClient from '@/components/ContactContent';
import { Suspense } from 'react';

export const metadata = { title: 'Contact' };

export default function ContactPage() {
	return (
		<Suspense fallback={null}>
			<ContactClient />
		</Suspense>
	);
}
