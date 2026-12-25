import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {LOGO_FRAMES} from '../acaizinho/timeline';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SIDE = 1920; // the square artwork covers the full height; only plain background leaves the sides
const LEFT = 540 - (617.5 / 1254) * SIDE; // centres the artwork, which sits 9.5 px left of the PNG's centre

/** Closing scene of v3: the complete logo image, revealed over the last frame of the approved video. Silent on purpose. */
export const AcaizinhoEncerramento: React.FC = () => {
	const f = useCurrentFrame();
	const p = interpolate(f, [0, 30], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
	const edge = 129 * p;
	const settle = interpolate(f, [0, 44], [1.1, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	const drift = interpolate(f, [44, LOGO_FRAMES], [0, 0.015], clamp);
	const mask = `linear-gradient(106deg,#000 ${edge - 28}%,transparent ${edge}%)`;
	return (
		<AbsoluteFill style={{background: '#E40277', overflow: 'hidden'}}>
			{p < 1 ? <Img src={staticFile('acaizinho-work/last-frame.png')} style={{position: 'absolute', width: 1080, height: 1920, transform: `scale(${1 + 0.05 * p})`}} /> : null}
			<AbsoluteFill style={p < 1 ? {WebkitMaskImage: mask, maskImage: mask} : undefined}>
				<AbsoluteFill style={{transform: `scale(${settle + drift})`}}>
					<Img src={staticFile('assets/brand/acaizinho-logo-full.png')} style={{position: 'absolute', width: SIDE, height: SIDE, maxWidth: 'none', left: LEFT, top: 0}} />
				</AbsoluteFill>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
