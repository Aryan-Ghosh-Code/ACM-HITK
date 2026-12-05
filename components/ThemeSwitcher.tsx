'use client';

import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import * as React from 'react';

export function ThemeSwitcher({ className }: { className?: string }) {
	const { resolvedTheme, setTheme } = useTheme();
	const [mounted, setMounted] = React.useState(false);
	React.useEffect(() => setMounted(true), []);
	const isDark = mounted && resolvedTheme === 'dark';

	return (
		<button
			type="button"
			onClick={() => setTheme(isDark ? 'light' : 'dark')}
			className={cn(
				'relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-foreground transition-colors hover:border-foreground/40',
				className
			)}
			aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
		>
			<AnimatePresence mode="wait" initial={false}>
				<motion.span
					key={isDark ? 'moon' : 'sun'}
					initial={{ y: 18, rotate: -90, opacity: 0 }}
					animate={{ y: 0, rotate: 0, opacity: 1 }}
					exit={{ y: -18, rotate: 90, opacity: 0 }}
					transition={{ duration: 0.3 }}
					className="flex"
				>
					{isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
				</motion.span>
			</AnimatePresence>
		</button>
	);
}
