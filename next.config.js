/** @type {import('next').NextConfig} */
const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';
const nextConfig = {
	output: isStatic ? 'export' : undefined,
	// Lets a verification build use its own folder so it never clobbers a running dev server's .next
	distDir: process.env.NEXT_DIST_DIR || '.next',
	trailingSlash: true,
	images: {
		unoptimized: isStatic,
	},
	eslint: {
		ignoreDuringBuilds: true,
	},
	images: { unoptimized: true },
};

module.exports = nextConfig;
