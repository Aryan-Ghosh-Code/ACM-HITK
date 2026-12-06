export const NAV_LINKS = [
	{ name: 'Home', href: '/' },
	{ name: 'About', href: '/about' },
	{ name: 'Events', href: '/events' },
	{ name: 'Team', href: '/team' },
	{ name: 'Past Members', href: '/past-members' },
	{ name: 'Gallery', href: '/photo-gallery' },
	{ name: 'Annual Meets', href: '/annual-meets' },
	{ name: 'Contact', href: '/contact' },
];

export function isActivePath(pathname: string | null, href: string) {
	const current = (pathname || '/').replace(/\/+$/, '') || '/';
	const target = href.replace(/\/+$/, '') || '/';
	return current === target || (target !== '/' && current.startsWith(target));
}
