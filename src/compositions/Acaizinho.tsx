import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {Card, FPS, LOGO_FRAMES, Line, MASTER, SOURCE, SOURCE_FRAMES, Style, cardStart, cards, cuts, glides, pushes} from '../acaizinho/timeline';

// Median colour of the acai berry in logo/logoacai.png. The only colour added besides white.
const PURPLE = '#B70A75';
const rgba = (a: number) => `rgba(183,10,117,${a})`;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const io = Easing.inOut(Easing.cubic);

// ------------------------------------------------------------------ picture
const camera = (f: number) => {
	let scale = 1;
	let blur = 0;
	let whip = 0;
	let y = 48;
	const push = pushes.find((p) => f >= p.from && f < p.until);
	if (push) {
		scale = interpolate(f, [push.from, push.to], [push.a, push.b], clamp);
		y = push.y;
	}
	for (const c of cuts) {
		const d = f - c.at;
		if (d < -12 || d > 20) continue;
		const k = (c.k ?? 1) * (d < 0 ? Math.pow((d + 13) / 13, 2.4) : Math.pow(1 - d / 21, 3));
		if (c.kind === 'zoom') {
			scale += (d < 0 ? 0.2 : 0.14) * k;
			blur = Math.max(blur, 0.12 * k);
		} else {
			scale += 0.05 * k;
			whip = (d < 0 ? -1 : 1) * k;
		}
	}
	return {scale, blur, whip, y};
};

const Picture: React.FC = () => {
	const f = useCurrentFrame();
	const {scale, blur, whip, y} = camera(f);
	const layers = blur > 0.002 ? 9 : 1;
	return (
		<AbsoluteFill>
			{whip ? (
				<svg width="0" height="0" style={{position: 'absolute'}}>
					<filter id="acai-whip" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation={`${Math.abs(whip) * 46} 0`} edgeMode="duplicate" /></filter>
				</svg>
			) : null}
			{/* overscan outside the filter: the blur fades at its own borders */}
			<AbsoluteFill style={{filter: whip ? 'url(#acai-whip)' : undefined, transform: `translateX(${whip * 60}px) scale(${1 + 0.34 * Math.abs(whip)})`}}>
				{Array.from({length: layers}, (_, i) => (
					<AbsoluteFill key={i} style={{opacity: 1 / (i + 1), transform: `scale(${scale + (blur * i) / Math.max(1, layers - 1)})`, transformOrigin: `50% ${y}%`}}>
						<OffthreadVideo muted src={staticFile(SOURCE)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
					</AbsoluteFill>
				))}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** Soft band of brand purple crossing the frame. Normal blend: these scenes are too bright for "screen". */
const Sweep: React.FC = () => {
	const f = useCurrentFrame();
	const hit = [...cuts.filter((c) => c.sweep).map((c) => ({at: c.at, k: c.sweep as number, dir: c.dir ?? 1})), ...glides].find((c) => f >= c.at - 11 && f <= c.at + 19);
	if (!hit) return null;
	const p = (f - hit.at + 11) / 30;
	const x = interpolate(p, [0, 1], [-1250, 1500], {easing: Easing.inOut(Easing.sin)});
	return (
		<AbsoluteFill style={{opacity: hit.k * Math.pow(Math.sin(Math.PI * p), 0.7), overflow: 'hidden', transform: hit.dir < 0 ? 'scaleX(-1)' : undefined}}>
			<div style={{position: 'absolute', top: -350, height: 2620, width: 1000, left: x, transform: 'rotate(16deg)', background: `linear-gradient(90deg,transparent,${rgba(0.55)} 30%,${rgba(0.95)} 52%,${rgba(0.95)} 66%,${rgba(0.4)} 84%,transparent)`, filter: 'blur(22px)'}} />
			<div style={{position: 'absolute', top: -350, height: 2620, width: 60, left: x + 990, transform: 'rotate(16deg)', background: 'rgba(255,255,255,.4)', filter: 'blur(18px)'}} />
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ captions
const SIZE: Record<Style, number> = {sm: 62, md: 82, lg: 102, xl: 126};
const WEIGHT: Record<Style, number> = {sm: 600, md: 700, lg: 800, xl: 800};
const MAX_W = 800; // keeps clear of the Reels action column on the right
const CENTER_Y = 1335; // above the Reels caption/audio area (bottom ~20 %)
const SHADOW = 'drop-shadow(0 2px 2px rgba(0,0,0,.75)) drop-shadow(0 5px 16px rgba(0,0,0,.6))';
const upper = (l: Line) => l.s === 'xl' || l.s === 'lg';

const Word: React.FC<{t: string; age: number; size: number; line: Line}> = ({t, age, size, line}) => {
	const hero = line.hi || line.s === 'xl';
	const p = spring({frame: age, fps: FPS, config: {damping: 200, stiffness: 260, mass: 0.5}});
	const pop = hero ? spring({frame: age, fps: FPS, config: {damping: 14, stiffness: 210, mass: 0.7}}) : p;
	return (
		<span
			style={{
				position: 'relative',
				color: '#fff',
				display: 'inline-block',
				fontSize: size,
				margin: '0 0.12em',
				opacity: age < 0 ? 0 : Math.min(1, p * 1.8),
				transform: `translateY(${(1 - p) * size * 0.32}px) scale(${hero ? 0.8 + 0.2 * pop : 0.94 + 0.06 * p})`,
				transformOrigin: '50% 80%',
				filter: p < 0.98 ? `blur(${(1 - p) * 7}px)` : undefined,
			}}
		>
			{upper(line) ? t.toUpperCase() : t}
		</span>
	);
};

const CardView: React.FC<{card: Card; end: number}> = ({card, end}) => {
	const f = useCurrentFrame();
	const at = (s: number) => f - Math.round(s * FPS) + 2; // 33 ms lead
	const out = interpolate(f, [end - 7, end], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
	const inn = interpolate(at(cardStart(card)), [0, 10], [0, 1], clamp);
	const cy = card.y ?? CENTER_Y;
	return (
		<AbsoluteFill style={{opacity: 1 - out}}>
			<div style={{position: 'absolute', left: -80, right: -80, top: cy - 300, height: 600, opacity: inn, background: 'radial-gradient(closest-side,rgba(0,0,0,.46),rgba(0,0,0,.26) 55%,transparent)'}} />
			<div style={{position: 'absolute', left: 0, right: 0, top: cy, transform: `translateY(-50%) translateY(${-18 * out}px)`}}>
				{card.lines.map((l, i) => {
					const chars = l.w.map((x) => x[0]).join(' ').length;
					const est = chars * SIZE[l.s] * (upper(l) ? 0.7 : 0.58) + (l.hi ? 60 : 0);
					const size = est > MAX_W ? (SIZE[l.s] * MAX_W) / est : SIZE[l.s];
					// the purple label opens with the voice: each word uncovers its own share of it
					let seen = 0;
					let grow = 0;
					for (const [t, s] of l.w) {
						grow += ((t.length + 1) / (chars + 1)) * spring({frame: at(s) + 2, fps: FPS, config: {damping: 26, stiffness: 240, mass: 0.6}});
						if (at(s) >= -2) seen = 1;
					}
					return (
						<div key={i} style={{display: 'flex', justifyContent: 'center'}}>
							<div style={{position: 'relative', display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', lineHeight: 1.12, fontWeight: WEIGHT[l.s], letterSpacing: upper(l) ? '-0.015em' : '-0.02em', padding: l.hi ? '0.02em 26px 0.06em' : 0, margin: l.hi ? '12px 0' : 0, fontSize: size, transform: l.hi ? 'rotate(-1.6deg)' : undefined}}>
								{l.hi && seen ? <div style={{opacity: interpolate(grow, [0.06, 0.2], [0, 1], clamp), position: 'absolute', inset: 0, right: `${Math.max(0, 1 - grow) * 100}%`, borderRadius: 22, background: PURPLE, boxShadow: '0 10px 28px rgba(0,0,0,.38)'}} /> : null}
								<div style={{position: 'relative', filter: l.hi ? 'drop-shadow(0 2px 3px rgba(0,0,0,.35))' : SHADOW}}>
									{l.w.map(([t, s], k) => <Word key={k} t={t} age={at(s)} size={size} line={l} />)}
								</div>
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

const Captions: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			{cards.map((c, i) => {
				const start = Math.round(cardStart(c) * FPS) - 4;
				const next = cards[i + 1] ? Math.round(cardStart(cards[i + 1]) * FPS) - 4 : Infinity;
				const end = Math.min(next, c.end ? Math.round(c.end * FPS) : Infinity);
				return f >= start && f < end ? <CardView key={i} card={c} end={end} /> : null;
			})}
		</>
	);
};

// ------------------------------------------------------------------ closing logo
const LOGO_W = 720;
const LOGO_H = (LOGO_W * 1655) / 1222;
const Logo: React.FC = () => {
	const f = useCurrentFrame();
	const p = interpolate(f, [4, 34], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	const drift = interpolate(f, [34, LOGO_FRAMES], [0, 0.015], clamp);
	const g = interpolate(f, [30, 74], [-20, 120], {...clamp, easing: io});
	const img: React.CSSProperties = {position: 'absolute', width: LOGO_W, height: LOGO_H, left: (1080 - LOGO_W) / 2, top: (1920 - LOGO_H) / 2};
	const src = staticFile('assets/brand/acaizinho-logo.png');
	const mask = `linear-gradient(105deg,transparent ${g - 13}%,#000 ${g}%,transparent ${g + 13}%)`;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{opacity: p, transform: `scale(${0.88 + 0.12 * p + drift})`, filter: p < 1 ? `blur(${(1 - p) * 14}px)` : undefined}}>
				<Img src={src} style={img} />
				{g > -20 && g < 120 ? <Img src={src} style={{...img, filter: 'brightness(1.35)', WebkitMaskImage: mask, maskImage: mask}} /> : null}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** Acaizinho finish. Same motion language as SportCar.tsx, own identity; nothing shared is modified. */
export const Acaizinho: React.FC = () => (
	<AbsoluteFill style={{background: '#000', fontFamily: 'Manrope, Arial, sans-serif'}}>
		<style>{`@font-face{font-family:Manrope;src:url('${staticFile('assets/fonts/Manrope.ttf')}') format('truetype');font-weight:200 800;font-display:block;}`}</style>
		<Sequence durationInFrames={SOURCE_FRAMES}>
			<Picture />
			<Sweep />
			<Captions />
		</Sequence>
		<Sequence from={SOURCE_FRAMES} durationInFrames={LOGO_FRAMES}>
			<Logo />
		</Sequence>
		<Audio src={staticFile(MASTER)} />
	</AbsoluteFill>
);
