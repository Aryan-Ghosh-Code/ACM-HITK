'use client';

import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { EASE_OUT } from '@/components/motion';
import { DotField } from '@/components/site/DotField';
import { NAV_LINKS, isActivePath } from '@/components/site/nav-links';
import { useBanner } from '@/context/BannerContext';
import { socialMedia } from '@/data/index';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';

export function Logo({
	compact = false,
	inverted = false,
}: {
	compact?: boolean;
	inverted?: boolean;
}) {
	return (
		<span className="group flex items-center gap-3">
			<span className="relative h-10 w-10 shrink-0 transition-transform duration-500 group-hover:rotate-[360deg]">
				<Image src="/webp/general/acmhitk.webp" alt="" fill sizes="40px" priority />
			</span>
			{!compact && (
				<span className="flex flex-col leading-none">
					<span
						className={cn(
							'whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.12em] sm:text-[9.5px] sm:tracking-[0.18em]',
							inverted ? 'text-ink-foreground/60' : 'text-muted-foreground'
						)}
					>
						Heritage Institute of Technology
					</span>
					<span className="mt-1 font-display text-[15px] font-semibold tracking-tight">
						ACM Student Chapter
					</span>
				</span>
			)}
		</span>
	);
}

export function Navigation() {
	const [open, setOpen] = React.useState(false);
	const [scrolled, setScrolled] = React.useState(false);
	const pathname = usePathname();
	const { isBannerVisible } = useBanner();
	const { scrollY } = useScroll();

	useMotionValueEvent(scrollY, 'change', (y) => {
		setScrolled(y > 24);
	});

	React.useEffect(() => setOpen(false), [pathname]);

	React.useEffect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [open]);

	return (
		<>
			<motion.header
				className={cn(
					'fixed inset-x-0 z-50 transition-[top] duration-300',
					isBannerVisible ? 'top-0 md:top-[3.5rem]' : 'top-0'
				)}
			>
				{/* Soft fading backdrop: blurred at the top, dissolving downward */}
				<div
					aria-hidden
					className={cn(
						'nav-fade pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 transition-opacity duration-700 ease-out',
						scrolled && !open ? 'opacity-100' : 'opacity-0'
					)}
				/>
				<nav className="container-page flex h-[4.5rem] items-center justify-between gap-6">
					<Link
						href="/"
						aria-label="Home, Heritage Institute of Technology ACM Student Chapter"
					>
						<Logo />
					</Link>

					<ul className="hidden items-center gap-1 xl:flex">
						{NAV_LINKS.map((item) => {
							const active = isActivePath(pathname, item.href);
							return (
								<li key={item.href} className="relative">
									<Link
										href={item.href}
										className={cn(
											'relative z-10 block rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
											active
												? 'text-foreground'
												: 'text-muted-foreground hover:text-foreground'
										)}
									>
										{item.name}
									</Link>
									{active && (
										<motion.span
											layoutId="nav-active"
											className="absolute inset-0 rounded-full bg-muted"
											transition={{
												type: 'spring',
												stiffness: 380,
												damping: 32,
											}}
										/>
									)}
								</li>
							);
						})}
					</ul>

					<div className="flex items-center gap-2">
						<ThemeSwitcher />
						<Link
							href="/join"
							className="group hidden h-10 items-center gap-1.5 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
						>
							Join us
							<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
						</Link>
						<button
							type="button"
							onClick={() => setOpen((o) => !o)}
							className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border xl:hidden"
							aria-label={open ? 'Close menu' : 'Open menu'}
							aria-expanded={open}
						>
							<span className="relative block h-3 w-4">
								<span
									className={cn(
										'absolute left-0 top-0 h-[1.5px] w-full bg-foreground transition-transform duration-300',
										open && 'translate-y-[5px] rotate-45'
									)}
								/>
								<span
									className={cn(
										'absolute bottom-0 left-0 h-[1.5px] w-full bg-foreground transition-transform duration-300',
										open && '-translate-y-[5.5px] -rotate-45'
									)}
								/>
							</span>
						</button>
					</div>
				</nav>
			</motion.header>

			{/* Mobile / tablet menu */}
			<MobileMenu open={open} pathname={pathname} />
		</>
	);
}

const MENU_EASE = [0.76, 0, 0.24, 1] as const;

function MenuClock() {
	const [t, setT] = React.useState('--:--');
	React.useEffect(() => {
		const f = () =>
			setT(
				new Date().toLocaleTimeString('en-GB', {
					timeZone: 'Asia/Kolkata',
					hour: '2-digit',
					minute: '2-digit',
				})
			);
		f();
		const id = setInterval(f, 15000);
		return () => clearInterval(id);
	}, []);
	return <span className="tabular-nums">{t}</span>;
}

/**
 * Full-screen menu that opens as a circle growing out of the menu button,
 * with masked line-by-line link reveals and a footer of quick actions.
 */
function MobileMenu({ open, pathname }: { open: boolean; pathname: string | null }) {
	const links = NAV_LINKS;
	const origin = 'calc(100% - 2.6rem) 2.25rem';

	return (
		<AnimatePresence>
			{open && (
				<motion.div
					key="menu"
					className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-background xl:hidden"
					initial={{ clipPath: `circle(0% at ${origin})` }}
					animate={{ clipPath: `circle(150% at ${origin})` }}
					exit={{ clipPath: `circle(0% at ${origin})` }}
					transition={{ duration: 0.75, ease: MENU_EASE }}
				>
					<DotField spacing={24} />
					{/* drifting accents */}
					<motion.span
						aria-hidden
						initial={{ scale: 0, rotate: 0 }}
						animate={{ scale: 1, rotate: 45 }}
						transition={{ delay: 0.3, duration: 0.9, ease: EASE_OUT }}
						className="pointer-events-none absolute -right-20 top-1/3 h-64 w-64 animate-spin-slow rounded-[3rem] border-2 border-primary/40"
					/>
					<motion.span
						aria-hidden
						initial={{ scale: 0 }}
						animate={{ scale: 1 }}
						transition={{ delay: 0.5, duration: 0.6, ease: EASE_OUT }}
						className="pointer-events-none absolute bottom-40 right-10 h-4 w-4 animate-float rounded-full bg-highlight"
					/>

					<div className="container-page relative flex flex-1 flex-col overflow-y-auto pb-6 pt-24">
						<motion.p
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.25 }}
							className="eyebrow flex items-center gap-3"
						>
							<span className="inline-block h-2 w-2 rotate-45 bg-primary" />
							Menu
							<span className="h-px flex-1 bg-border" />
							<span className="font-mono normal-case tracking-normal">
								{String(links.length).padStart(2, '0')} pages
							</span>
						</motion.p>

						<ul className="mt-6">
							{links.map((item, i) => {
								const active = isActivePath(pathname, item.href);
								return (
									<li key={item.href} className="overflow-hidden">
										<motion.div
											initial={{ y: '110%' }}
											animate={{ y: 0 }}
											exit={{ y: '110%' }}
											transition={{
												delay: 0.18 + i * 0.055,
												duration: 0.7,
												ease: MENU_EASE,
											}}
										>
											<Link
												href={item.href}
												className="group relative flex items-center gap-4 py-2.5"
											>
												<span
													className={cn(
														'w-6 font-mono text-[11px] transition-colors',
														active
															? 'text-primary'
															: 'text-muted-foreground'
													)}
												>
													{String(i + 1).padStart(2, '0')}
												</span>
												<span
													className={cn(
														'whitespace-nowrap font-display text-[2.2rem] font-semibold leading-none tracking-tight transition-all duration-500 ease-out group-hover:translate-x-3 group-active:translate-x-3 sm:text-6xl',
														active
															? 'text-primary'
															: 'text-foreground group-hover:text-primary group-active:text-primary'
													)}
												>
													{item.name}
												</span>
												{active ? (
													<span className="ml-auto flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
														<span className="h-1.5 w-1.5 animate-ping-soft rounded-full bg-primary" />
														Here
													</span>
												) : (
													<ArrowUpRight className="ml-auto h-6 w-6 -translate-x-3 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
												)}
											</Link>
										</motion.div>
									</li>
								);
							})}
						</ul>

						<motion.div
							initial={{ opacity: 0, y: 24 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0 }}
							transition={{ delay: 0.6, duration: 0.6, ease: EASE_OUT }}
							className="mt-auto pt-10"
						>
							<Link
								href="/join"
								className="group flex h-14 items-center justify-between rounded-full bg-primary pl-6 pr-2 font-medium text-primary-foreground"
							>
								Join the chapter
								<span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-300 group-active:rotate-45">
									<ArrowUpRight className="h-5 w-5" />
								</span>
							</Link>
							<div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-5">
								<div className="flex gap-2">
									{socialMedia.map((s) => (
										<a
											key={s.name}
											href={s.url}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={s.name}
											className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
										>
											<s.icon className="h-4 w-4" />
										</a>
									))}
								</div>
								<p className="text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted-foreground">
									Kolkata · <MenuClock /> IST
									<br />
									Est. 2011
								</p>
							</div>
						</motion.div>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
