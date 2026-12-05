import { DotField } from '@/components/site/DotField';
import { ShapesField } from '@/components/site/ShapesField';
import { ButtonLink } from '@/components/site/sections';

export default function NotFound() {
	return (
		<section className="relative flex min-h-[90svh] items-center overflow-hidden border-b border-border">
			<DotField intro />
			<ShapesField density={0.4} />
			<div className="container-page relative pt-24">
				<p className="font-mono text-sm text-muted-foreground">
					<span className="text-highlight">❯</span> cd ./this-page
					<br />
					<span className="text-destructive">error:</span> no such file or directory
				</p>
				<h1 className="mt-6 font-display text-[7rem] font-semibold leading-none tracking-tighter sm:text-[11rem]">
					4<span className="text-primary">0</span>4
				</h1>
				<p className="mt-4 max-w-md text-lg text-muted-foreground">
					This page wandered off. Let&apos;s get you back to somewhere that compiles.
				</p>
				<div className="mt-10 flex flex-wrap gap-3">
					<ButtonLink href="/" variant="dark">
						Back home
					</ButtonLink>
					<ButtonLink href="/events" variant="outline">
						Browse events
					</ButtonLink>
				</div>
			</div>
		</section>
	);
}
