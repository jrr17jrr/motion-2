import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {Card, Edit, FPS, LOGO_FRAMES, Line, Style, cardStart} from '../sportcar/timeline';

// Sampled from the logo's own gold (10th–90th luminance percentiles).
const GOLD = 'linear-gradient(180deg,#FEED82 8%,#F0BE43 52%,#D89E2B 92%)';
const GOLD_FLAT = '#F0BE43';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const io = Easing.inOut(Easing.cubic);

// ------------------------------------------------------------------ picture
const camera = (f: number, {cuts, fast, pushes, bump}: Edit) => {
	let scale = 1;
	let blur = 0; // radial blur amount
	let whip = 0; // -1..1
	let y = 48;
	for (const [a, b] of fast) {
		scale = Math.max(scale, 1 + 0.06 * interpolate(f, [a - 14, a + 34, b - 30, b + 26], [0, 1, 1, 0], {...clamp, easing: io}));
		blur = Math.max(blur, 0.03 * interpolate(f, [a - 8, a + 6, a + 30], [0, 1, 0], clamp));
	}
	const push = pushes.find((p) => f >= p.from && f < p.until);
	if (push) {
		scale = Math.max(scale, interpolate(f, [push.from, push.to], [push.a, push.b], clamp));
		y = push.y;
	}
	if (bump) scale += bump.amount * interpolate(f, [bump.from, bump.to], [0, 1], {...clamp, easing: io});
	for (const c of cuts) {
		const d = f - c.at;
		if (d < -12 || d > 20) continue;
		const k = (c.k ?? 1) * (d < 0 ? Math.pow((d + 13) / 13, 2.4) : Math.pow(1 - d / 21, 3));
		if (c.kind === 'zoom') {
			scale += (d < 0 ? 0.2 : 0.14) * k;
			blur = Math.max(blur, 0.13 * k);
		} else {
			scale += 0.16 * k;
			whip = (d < 0 ? -1 : 1) * k;
		}
	}
	return {scale, blur, whip, y};
};

const Picture: React.FC<{edit: Edit}> = ({edit}) => {
	const f = useCurrentFrame();
	const {scale, blur, whip, y} = camera(f, edit);
	const layers = blur > 0.002 ? 7 : 1;
	return (
		<AbsoluteFill style={{filter: 'contrast(1.06) saturate(1.06)'}}>
			{whip ? (
				<svg width="0" height="0" style={{position: 'absolute'}}>
					<filter id="whip" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation={`${Math.abs(whip) * 46} 0`} edgeMode="duplicate" /></filter>
				</svg>
			) : null}
			<AbsoluteFill style={{filter: whip ? 'url(#whip)' : undefined}}>
				{Array.from({length: layers}, (_, i) => (
					<AbsoluteFill key={i} style={{opacity: 1 / (i + 1), transform: `translateX(${whip * 70}px) scale(${scale + (blur * i) / Math.max(1, layers - 1)})`, transformOrigin: `50% ${y}%`}}>
						<OffthreadVideo muted src={staticFile(edit.source)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
					</AbsoluteFill>
				))}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** Soft gold light crossing the frame over a cut. */
const Sweep: React.FC<{edit: Edit}> = ({edit}) => {
	const f = useCurrentFrame();
	const c = edit.cuts.find((x) => x.sweep && f >= x.at - 10 && f <= x.at + 22);
	if (!c) return null;
	const p = (f - c.at + 10) / 32;
	return (
		<AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.5 * Math.sin(Math.PI * p), overflow: 'hidden'}}>
			<div style={{position: 'absolute', top: -300, height: 2520, width: 620, left: interpolate(p, [0, 1], [-800, 1250]), transform: 'rotate(16deg)', background: 'linear-gradient(90deg,transparent,rgba(216,158,43,.55) 40%,rgba(254,237,130,.9) 50%,rgba(216,158,43,.55) 60%,transparent)', filter: 'blur(26px)'}} />
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ captions
const SIZE: Record<Style, number> = {sm: 62, md: 82, lg: 104, xl: 134};
const WEIGHT: Record<Style, number> = {sm: 600, md: 700, lg: 800, xl: 800};
const MAX_W = 820; // keeps clear of the Reels action column on the right
const CENTER_Y = 1335; // above the Reels caption/audio area (bottom ~20 %)
const SHADOW = 'drop-shadow(0 2px 2px rgba(0,0,0,.75)) drop-shadow(0 5px 16px rgba(0,0,0,.6))';
const upper = (l: Line) => l.s === 'xl' || l.s === 'lg';

const Arrow: React.FC<{dir: 'left' | 'right' | 'up'; age: number; size: number}> = ({dir, age, size}) => {
	const p = spring({frame: age, fps: FPS, config: {damping: 18, stiffness: 170, mass: 0.7}});
	const nudge = age > 18 ? Math.sin((age - 18) / 9) * 5 : 0;
	const rot = {right: 0, left: 180, up: -90}[dir];
	return (
		<svg width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24" style={{flex: 'none', opacity: Math.min(1, p * 1.6), transform: `rotate(${rot}deg) translateX(${(1 - p) * -36 + nudge}px)`}}>
			<path d="M3 12h17M13 5l7 7-7 7" fill="none" stroke={GOLD_FLAT} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
};

const Word: React.FC<{t: string; age: number; size: number; line: Line}> = ({t, age, size, line}) => {
	const hero = line.gold || line.s === 'xl';
	const p = spring({frame: age, fps: FPS, config: {damping: 200, stiffness: 260, mass: 0.5}});
	const pop = hero ? spring({frame: age, fps: FPS, config: {damping: 14, stiffness: 210, mass: 0.7}}) : p;
	const gold: React.CSSProperties = line.gold ? {backgroundImage: GOLD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'} : {color: '#fff'};
	return (
		<span
			style={{
				...gold,
				display: 'inline-block',
				fontSize: size,
				padding: '0.04em 0.03em 0.1em',
				margin: '-0.04em 0.1em -0.1em',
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
	const f = useCurrentFrame(); // absolute
	const at = (s: number) => f - Math.round(s * FPS) + 2; // 33 ms lead
	const out = interpolate(f, [end - 7, end], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
	const inn = interpolate(at(cardStart(card)), [0, 10], [0, 1], clamp);
	const last = card.lines[card.lines.length - 1].w.slice(-1)[0][1];
	const rule = interpolate(at(last), [6, 30], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	return (
		<AbsoluteFill style={{opacity: 1 - out}}>
			<div style={{position: 'absolute', left: -80, right: -80, top: CENTER_Y - 330, height: 660, opacity: inn, background: 'radial-gradient(closest-side,rgba(0,0,0,.5),rgba(0,0,0,.3) 55%,transparent)'}} />
			<div style={{position: 'absolute', left: 0, right: 0, top: CENTER_Y, transform: `translateY(-50%) translateY(${-18 * out}px)`, filter: SHADOW}}>
				{card.lines.map((l, i) => {
					const text = l.w.map((x) => x[0]).join(' ');
					const est = text.length * SIZE[l.s] * (upper(l) ? 0.7 : 0.58) + (l.arrow ? SIZE[l.s] * 0.9 : 0);
					const size = est > MAX_W ? (SIZE[l.s] * MAX_W) / est : SIZE[l.s];
					const arrow = l.arrow ? <Arrow dir={l.arrow} size={size} age={at(l.w[l.w.length - 1][1]) - 5} /> : null;
					return (
						<div key={i} style={{display: 'flex', justifyContent: 'center', alignItems: 'center', whiteSpace: 'nowrap', lineHeight: 1.1, fontWeight: WEIGHT[l.s], letterSpacing: upper(l) ? '-0.015em' : '-0.02em'}}>
							{l.arrow === 'left' ? arrow : null}
							{l.w.map(([t, s], k) => <Word key={k} t={t} age={at(s)} size={size} line={l} />)}
							{l.arrow && l.arrow !== 'left' ? arrow : null}
						</div>
					);
				})}
				{card.rule ? <div style={{margin: '20px auto 0', width: 420, height: 5, borderRadius: 3, background: `linear-gradient(90deg,transparent,${GOLD_FLAT} 25%,#FEED82 50%,${GOLD_FLAT} 75%,transparent)`, transform: `scaleX(${rule})`, opacity: rule}} /> : null}
			</div>
		</AbsoluteFill>
	);
};

const Captions: React.FC<{edit: Edit}> = ({edit: {cards}}) => {
	const f = useCurrentFrame();
	return (
		<>
			{cards.map((c, i) => {
				const start = Math.round(cardStart(c) * FPS) - 2;
				const next = cards[i + 1] ? Math.round(cardStart(cards[i + 1]) * FPS) - 2 : Infinity;
				const end = Math.min(next, c.end ? Math.round(c.end * FPS) : Infinity);
				return f >= start && f < end ? <CardView key={i} card={c} end={end} /> : null;
			})}
		</>
	);
};

// ------------------------------------------------------------------ closing logo
const Logo: React.FC = () => {
	const f = useCurrentFrame();
	const p = interpolate(f, [4, 34], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	const drift = interpolate(f, [34, LOGO_FRAMES], [0, 0.015], clamp);
	const g = interpolate(f, [30, 74], [-20, 120], {...clamp, easing: io});
	const img: React.CSSProperties = {position: 'absolute', width: 1080, height: 1080, left: 0, top: 420 + 21}; // +21: artwork sits above the PNG's centre
	const src = staticFile('assets/brand/sportcar-logo.png');
	const mask = `linear-gradient(105deg,transparent ${g - 13}%,#000 ${g}%,transparent ${g + 13}%)`;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{opacity: p, transform: `scale(${0.88 + 0.12 * p + drift})`, filter: p < 1 ? `blur(${(1 - p) * 14}px)` : undefined}}>
				<Img src={src} style={img} />
				<Img src={src} style={{...img, filter: 'brightness(1.6)', WebkitMaskImage: mask, maskImage: mask}} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** Shared Sport Car finish: same type, gold, transitions and closing logo for every video. */
export const SportCar: React.FC<{edit: Edit}> = ({edit}) => (
	<AbsoluteFill style={{background: '#000', fontFamily: 'Manrope, Arial, sans-serif'}}>
		<style>{`@font-face{font-family:Manrope;src:url('${staticFile('assets/fonts/Manrope.ttf')}') format('truetype');font-weight:200 800;font-display:block;}`}</style>
		<Sequence durationInFrames={edit.sourceFrames}>
			<Picture edit={edit} />
			<Sweep edit={edit} />
			<Captions edit={edit} />
		</Sequence>
		<Sequence from={edit.sourceFrames} durationInFrames={LOGO_FRAMES}>
			<Logo />
		</Sequence>
		<Audio src={staticFile(edit.master)} />
	</AbsoluteFill>
);
