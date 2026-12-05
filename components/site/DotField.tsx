'use client';

import { isSiteReady } from '@/lib/site-ready';
import { cn } from '@/lib/utils';
import { useEffect, useRef } from 'react';

function readHsl(name: string): [number, number, number] {
	const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
	const [h, s, l] = v.split(/\s+/).map((p) => parseFloat(p));
	return [h || 0, s || 0, l || 0];
}

function hslToRgb([h, s, l]: [number, number, number]): [number, number, number] {
	s /= 100;
	l /= 100;
	const k = (n: number) => (n + h / 30) % 12;
	const a = s * Math.min(l, 1 - l);
	const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
	return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

interface Ripple {
	x: number;
	y: number;
	t: number; // start time
	tone: 'primary' | 'highlight';
}

/**
 * A living dot matrix. Dots breathe in a slow travelling wave, swell and
 * turn brand blue around the pointer (with a slight lens push), and a click
 * sends a ripple through the grid. Flat colours only, drawn on canvas.
 */
export function DotField({
	className,
	spacing = 26,
	interactive = true,
	intro = false,
	tone = 'auto',
}: {
	className?: string;
	spacing?: number;
	interactive?: boolean;
	/** Fire one ripple from the left third when the field first appears. */
	intro?: boolean;
	/** 'light' forces pale dots (for permanently dark surfaces). */
	tone?: 'auto' | 'light';
}) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const parent = canvas?.parentElement;
		if (!canvas || !parent) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const fine = window.matchMedia('(pointer: fine)').matches;
		let w = 0;
		let h = 0;
		let cols = 0;
		let rows = 0;
		let gap = spacing;
		let raf = 0;
		let visible = true;
		let introFired = !intro;
		let readyAt = 0;
		const ripples: Ripple[] = [];
		const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999, active: false };

		let base: [number, number, number] = [0, 0, 0];
		let primary: [number, number, number] = [0, 0, 0];
		let highlight: [number, number, number] = [0, 0, 0];
		let baseAlpha = 0.35;

		const refreshColors = () => {
			const dark = document.documentElement.classList.contains('dark');
			if (tone === 'light') {
				base = [235, 240, 248];
				baseAlpha = 0.16;
			} else {
				base = hslToRgb(readHsl('--foreground'));
				baseAlpha = dark ? 0.2 : 0.22;
			}
			primary = hslToRgb(readHsl('--primary'));
			highlight = hslToRgb(readHsl('--highlight'));
		};

		const resize = () => {
			const rect = parent.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = rect.width;
			h = rect.height;
			gap = w < 640 ? Math.max(20, spacing - 6) : spacing;
			cols = Math.ceil(w / gap) + 1;
			rows = Math.ceil(h / gap) + 1;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			canvas.style.width = `${w}px`;
			canvas.style.height = `${h}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};

		const RADIUS = 150;
		const RIPPLE_SPEED = 0.55; // px per ms
		const RIPPLE_WIDTH = 70;
		const RIPPLE_LIFE = 2600;

		const draw = (now: number) => {
			ctx.clearRect(0, 0, w, h);

			if (!introFired && !readyAt && isSiteReady()) readyAt = now;
			if (!introFired && readyAt && now - readyAt > 350) {
				introFired = true;
				ripples.push({ x: w * 0.28, y: h * 0.45, t: now, tone: 'primary' });
			}
			for (let i = ripples.length - 1; i >= 0; i--) {
				if (now - ripples[i].t > RIPPLE_LIFE) ripples.splice(i, 1);
			}

			// pointer smoothing
			if (mouse.active) {
				if (mouse.sx < -9000) {
					mouse.sx = mouse.x;
					mouse.sy = mouse.y;
				}
				mouse.sx += (mouse.x - mouse.sx) * 0.18;
				mouse.sy += (mouse.y - mouse.sy) * 0.18;
			}

			const t = reduce ? 0 : now * 0.0009;
			const offX = (w - (cols - 1) * gap) / 2;
			const offY = (h - (rows - 1) * gap) / 2;

			for (let r = 0; r < rows; r++) {
				const y0 = offY + r * gap;
				for (let c = 0; c < cols; c++) {
					const x0 = offX + c * gap;
					let x = x0;
					let y = y0;

					// travelling wave: a slow diagonal swell
					const wave = reduce
						? 0.5
						: 0.5 + 0.5 * Math.sin(x0 * 0.011 + y0 * 0.007 - t * 2);
					let size = 0.9 + wave * 0.5;
					let alpha = baseAlpha * (0.55 + wave * 0.6);
					let mix = 0; // 0 = base colour, 1 = accent
					let accent = primary;

					// pointer lens
					if (mouse.active) {
						const dx = x0 - mouse.sx;
						const dy = y0 - mouse.sy;
						const d = Math.sqrt(dx * dx + dy * dy);
						if (d < RADIUS) {
							const f = 1 - d / RADIUS;
							const e = f * f * (3 - 2 * f); // smoothstep
							size += e * 2.6;
							alpha += e * 0.75;
							mix = Math.max(mix, e);
							const push = e * 10;
							if (d > 0.001) {
								x += (dx / d) * push;
								y += (dy / d) * push;
							}
						}
					}

					// ripples
					for (const rp of ripples) {
						const age = now - rp.t;
						const front = age * RIPPLE_SPEED;
						const dx = x0 - rp.x;
						const dy = y0 - rp.y;
						const d = Math.sqrt(dx * dx + dy * dy);
						const band = 1 - Math.abs(d - front) / RIPPLE_WIDTH;
						if (band > 0) {
							const fade = 1 - age / RIPPLE_LIFE;
							const e = band * band * fade;
							size += e * 2.4;
							alpha += e * 0.8;
							if (e > mix) {
								mix = e;
								accent = rp.tone === 'highlight' ? highlight : primary;
							}
							const push = e * 6;
							if (d > 0.001) {
								x += (dx / d) * push;
								y += (dy / d) * push;
							}
						}
					}

					const cr = base[0] + (accent[0] - base[0]) * mix;
					const cg = base[1] + (accent[1] - base[1]) * mix;
					const cb = base[2] + (accent[2] - base[2]) * mix;
					ctx.fillStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${Math.min(1, alpha)})`;
					ctx.beginPath();
					ctx.arc(x, y, size, 0, Math.PI * 2);
					ctx.fill();
				}
			}
		};

		const loop = (now: number) => {
			if (visible) draw(now);
			raf = requestAnimationFrame(loop);
		};

		const onMove = (e: PointerEvent) => {
			const rect = parent.getBoundingClientRect();
			mouse.x = e.clientX - rect.left;
			mouse.y = e.clientY - rect.top;
			mouse.active = mouse.x >= 0 && mouse.y >= 0 && mouse.x <= w && mouse.y <= h;
		};
		const onLeave = () => {
			mouse.active = false;
			mouse.sx = -9999;
			mouse.sy = -9999;
		};
		const onDown = (e: PointerEvent) => {
			const target = e.target as HTMLElement;
			if (target.closest('a,button,input,textarea,select,[role="button"]')) return;
			const rect = parent.getBoundingClientRect();
			ripples.push({
				x: e.clientX - rect.left,
				y: e.clientY - rect.top,
				t: performance.now(),
				tone: 'primary',
			});
			if (ripples.length > 5) ripples.shift();
		};

		refreshColors();
		resize();

		const ro = new ResizeObserver(resize);
		ro.observe(parent);
		const mo = new MutationObserver(refreshColors);
		mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
		const io = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
		});
		io.observe(parent);

		if (interactive) {
			if (fine) {
				window.addEventListener('pointermove', onMove, { passive: true });
				parent.addEventListener('pointerleave', onLeave);
			}
			parent.addEventListener('pointerdown', onDown);
		}

		if (reduce) draw(0);
		else raf = requestAnimationFrame(loop);

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			mo.disconnect();
			io.disconnect();
			window.removeEventListener('pointermove', onMove);
			parent.removeEventListener('pointerleave', onLeave);
			parent.removeEventListener('pointerdown', onDown);
		};
	}, [spacing, interactive, intro, tone]);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden
			className={cn('pointer-events-none absolute inset-0', className)}
		/>
	);
}
