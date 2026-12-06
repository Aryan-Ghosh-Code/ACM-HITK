import './globals.css';
import { UpcomingEventBanner } from '@/components/UpcomingEventBanner';
import { Navigation } from '@/components/navigation';
import { Cursor } from '@/components/site/Cursor';
import { Footer } from '@/components/site/Footer';
import { Loader } from '@/components/site/Loader';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { BannerProvider } from '@/context/BannerContext';
import { upcomingEvents } from '@/data';
import { CHAPTER_NAME } from '@/lib/events';
import { cn } from '@/lib/utils';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
	title: {
		default: CHAPTER_NAME,
		template: `%s · ${CHAPTER_NAME}`,
	},
	description:
		'The ACM Student Chapter of Heritage Institute of Technology, Kolkata: talks, workshops, contests and a community of students who love computing.',
	icons: { icon: '/acmhitk.ico' },
};

export const viewport: Viewport = {
	themeColor: [
		{ media: '(prefers-color-scheme: light)', color: '#f9fafb' },
		{ media: '(prefers-color-scheme: dark)', color: '#0a0a0b' },
	],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	const currentDate = new Date();
	const upcomingEvent = upcomingEvents.find(
		(event) => event.showBanner && new Date(event.date) >= currentDate
	);

	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={cn(
					'flex min-h-screen flex-col bg-background font-sans antialiased',
					inter.variable,
					display.variable,
					mono.variable
				)}
			>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					<BannerProvider>
						<Loader />
						<Cursor />
						{upcomingEvent && <UpcomingEventBanner event={upcomingEvent} />}
						<Navigation />
						<main className="flex-1">{children}</main>
						<Footer />
						<Toaster />
						<Analytics />
					</BannerProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
