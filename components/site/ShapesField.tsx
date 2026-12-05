'use client';

import { cn } from '@/lib/utils';
import { useEffect, useRef } from 'react';

type Kind = 'circle' | 'square' | 'triangle' | 'plus' | 'diamond' | 'ring';
type Tone = 'line' | 'primary' | 'highlight' | 'solid';

interface Shape {
	kind: Kind;
	tone: Tone;
	bx: number; // base position, 0..1 of canvas
	by: number;
	size: number;
	depth: number;
	rot: number;
	spin: number;
	phase: number;
	ox: number; // repel offset + velocity
	oy: number;
	vx: number;
	vy: number;
	life?: number; // transient burst particles
	fx?: number;
	fy?: number;
}

const KINDS: Kind[] = ['circle', 'square', 'triangle', 'plus', 'diamond', 'ring'];

function readColor(name: string, alpha = 1) {
	const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
	return `hsla(${v.replace(/ /g, ', ')}, ${alpha})`;
}

/**
 * Interactive field of geometric shapes. Shapes sit at different depths,
 * drift on their own, parallax with the pointer and get nudged away when
 * the pointer comes close. Clicking inside the parent spawns a small burst.
 */
export function ShapesField({
	className,
	density = 1,
	interactive = true,
}: {
	className?: string;
	density?: number;
	interactive?: boolean;
}) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const parent = canvas?.parentElement;
		if (!canvas || !parent) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let w = 0;
		let h = 0;
		let dpr = 1;
		let shapes: Shape[] = [];
		let bursts: Shape[] = [];
		const mouse = { x: -9999, y: -9999, px: 0, py: 0, tx: 0, ty: 0 };
		let colors = { line: '', primary: '', highlight: '', solid: '' };
		let raf = 0;
		let visible = true;

		const refreshColors = () => {
			colors = {
				line: readColor('--foreground', 0.22),
				primary: readColor('--primary', 0.9),
				highlight: readColor('--highlight', 0.95),
				solid: readColor('--foreground', 0.85),
			};
		};

		const seed = () => {
			const count = Math.min(42, Math.round(((w * h) / 30000) * density));
			shapes = Array.from({ length: count }, (_, i) => {
				const r = Math.random();
				const tone: Tone =
					r < 0.14 ? 'primary' : r < 0.2 ? 'highlight' : r < 0.24 ? 'solid' : 'line';
				return {
					kind: KINDS[i % KINDS.length],
					tone,
					bx: Math.random(),
					by: Math.random(),
					size: 8 + Math.random() * (tone === 'line' ? 26 : 14),
					depth: 0.25 + Math.random(),
					rot: Math.random() * Math.PI * 2,
					spin: (Math.random() - 0.5) * 0.006,
					phase: Math.random() * Math.PI * 2,
					ox: 0,
					oy: 0,
					vx: 0,
					vy: 0,
				};
			});
		};

		const resize = () => {
			const rect = parent.getBoundingClientRect();
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = rect.width;
			h = rect.height;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			canvas.style.width = `${w}px`;
			canvas.style.height = `${h}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			if (!shapes.length) seed();
		};

		const drawShape = (s: Shape, x: number, y: number, alpha = 1) => {
			const filled =
				s.tone !== 'line' &&
				(s.kind === 'circle' || s.kind === 'square' || s.kind === 'diamond');
			const color = colors[s.tone];
			ctx.save();
			ctx.globalAlpha = alpha;
			ctx.translate(x, y);
			ctx.rotate(s.rot);
			ctx.strokeStyle = color;
			ctx.fillStyle = color;
			ctx.lineWidth = s.tone === 'line' ? 1.25 : 2;
			const r = s.size / 2;
			ctx.beginPath();
			switch (s.kind) {
				case 'circle':
					ctx.arc(0, 0, r, 0, Math.PI * 2);
					break;
				case 'ring':
					ctx.arc(0, 0, r, 0, Math.PI * 2);
					ctx.moveTo(r * 0.25, 0);
					ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
					break;
				case 'square':
					ctx.rect(-r, -r, s.size, s.size);
					break;
				case 'diamond':
					ctx.moveTo(0, -r);
					ctx.lineTo(r, 0);
					ctx.lineTo(0, r);
					ctx.lineTo(-r, 0);
					ctx.closePath();
					break;
				case 'triangle':
					ctx.moveTo(0, -r);
					ctx.lineTo(r * 0.94, r * 0.7);
					ctx.lineTo(-r * 0.94, r * 0.7);
					ctx.closePath();
					break;
				case 'plus':
					ctx.moveTo(-r, 0);
					ctx.lineTo(r, 0);
					ctx.moveTo(0, -r);
					ctx.lineTo(0, r);
					break;
			}
			if (filled) ctx.fill();
			else ctx.stroke();
			ctx.restore();
		};

		let t = 0;
		const frame = () => {
			t += 1;
			ctx.clearRect(0, 0, w, h);
			// ease pointer parallax target
			mouse.px += (mouse.tx - mouse.px) * 0.06;
			mouse.py += (mouse.ty - mouse.py) * 0.06;

			for (const s of shapes) {
				const floatY = Math.sin(t * 0.012 + s.phase) * 6 * s.depth;
				const floatX = Math.cos(t * 0.009 + s.phase) * 4 * s.depth;
				const baseX = s.bx * w + floatX - mouse.px * 36 * s.depth;
				const baseY = s.by * h + floatY - mouse.py * 36 * s.depth;

				if (interactive) {
					const dx = baseX + s.ox - mouse.x;
					const dy = baseY + s.oy - mouse.y;
					const dist = Math.hypot(dx, dy);
					const R = 150;
					if (dist < R && dist > 0.01) {
						const force = (1 - dist / R) * 1.6;
						s.vx += (dx / dist) * force;
						s.vy += (dy / dist) * force;
						s.spin += (Math.random() - 0.5) * 0.002;
					}
				}
				// spring back to base
				s.vx += -s.ox * 0.02;
				s.vy += -s.oy * 0.02;
				s.vx *= 0.88;
				s.vy *= 0.88;
				s.ox += s.vx;
				s.oy += s.vy;
				s.rot += s.spin;
				s.spin *= 0.999;
				if (Math.abs(s.spin) < 0.0015) s.spin = Math.sign(s.spin || 1) * 0.0015;

				drawShape(s, baseX + s.ox, baseY + s.oy, Math.min(1, 0.35 + s.depth * 0.6));
			}

			bursts = bursts.filter((b) => (b.life ?? 0) > 0);
			for (const b of bursts) {
				b.vy += 0.08;
				b.vx *= 0.98;
				b.fx! += b.vx;
				b.fy! += b.vy;
				b.rot += b.spin;
				b.life! -= 0.012;
				drawShape(b, b.fx!, b.fy!, Math.max(0, b.life!));
			}

			if (visible) raf = requestAnimationFrame(frame);
		};

		const onMove = (e: PointerEvent) => {
			const rect = canvas.getBoundingClientRect();
			mouse.x = e.clientX - rect.left;
			mouse.y = e.clientY - rect.top;
			mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
			mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
		};
		const onLeave = () => {
			mouse.x = -9999;
			mouse.y = -9999;
		};
		const onClick = (e: MouseEvent) => {
			if ((e.target as HTMLElement).closest('a, button, input, textarea, select')) return;
			const rect = canvas.getBoundingClientRect();
			const x = e.clientX - rect.left;
			const y = e.clientY - rect.top;
			for (let i = 0; i < 9; i++) {
				const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.4;
				const sp = 3 + Math.random() * 4;
				bursts.push({
					kind: KINDS[Math.floor(Math.random() * KINDS.length)],
					tone: (['primary', 'highlight', 'line', 'solid'] as Tone[])[i % 4],
					bx: 0,
					by: 0,
					size: 8 + Math.random() * 10,
					depth: 1,
					rot: Math.random() * 6,
					spin: (Math.random() - 0.5) * 0.2,
					phase: 0,
					ox: 0,
					oy: 0,
					vx: Math.cos(a) * sp,
					vy: Math.sin(a) * sp - 2,
					fx: x,
					fy: y,
					life: 1,
				});
			}
		};

		refreshColors();
		resize();

		if (reduce) {
			frame();
			cancelAnimationFrame(raf);
			return;
		}

		raf = requestAnimationFrame(frame);
		const ro = new ResizeObserver(resize);
		ro.observe(parent);
		const mo = new MutationObserver(refreshColors);
		mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
		const io = new IntersectionObserver(([entry]) => {
			const was = visible;
			visible = entry.isIntersecting && !document.hidden;
			if (visible && !was) raf = requestAnimationFrame(frame);
		});
		io.observe(canvas);

		window.addEventListener('pointermove', onMove, { passive: true });
		document.addEventListener('pointerleave', onLeave);
		if (interactive) parent.addEventListener('click', onClick);

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			mo.disconnect();
			io.disconnect();
			window.removeEventListener('pointermove', onMove);
			document.removeEventListener('pointerleave', onLeave);
			parent.removeEventListener('click', onClick);
		};
	}, [density, interactive]);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden
			className={cn('pointer-events-none absolute inset-0', className)}
		/>
	);
}
