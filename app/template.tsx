'use client';

import { EASE_OUT } from '@/components/motion';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

// False until the first page has mounted. The first, server-rendered page
// is revealed by the intro loader, so only client-side navigations animate
// here, and content is never shipped hidden in the HTML.
let hasNavigated = false;

/** Re-mounts on every route change: gives each page a soft entrance. */
export default function Template({ children }: { children: React.ReactNode }) {
	const reduce = useReducedMotion();
	const [animate] = useState(() => hasNavigated);
	useEffect(() => {
		hasNavigated = true;
	}, []);

	return (
		<motion.div
			initial={animate && !reduce ? { opacity: 0, y: 14 } : false}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, ease: EASE_OUT }}
		>
			{children}
		</motion.div>
	);
}
