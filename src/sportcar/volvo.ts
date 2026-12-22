// Sport Car "Volvo" — same finish as "Como chegar"; only timing and content live here.
// Seconds from the original pre-edit (2102 frames @60 fps); onsets checked on spectrograms.
import type {Edit} from './timeline';

export const volvo: Edit = {
	source: 'sportcar-volvo-work/source-sdr.mp4',
	master: 'sportcar-volvo-work/master.wav',
	sourceFrames: 2102,
	// The original also dips to black by itself around frame 1345; that one is left alone.
	cuts: [
		{at: 400, kind: 'zoom', sweep: true},
		{at: 604, kind: 'whip', k: 0.7},
		{at: 716, kind: 'zoom', k: 0.6},
		{at: 938, kind: 'whip', k: 0.8},
		{at: 1139, kind: 'zoom', sweep: true},
		{at: 1283, kind: 'whip', k: 0.7},
		{at: 1529, kind: 'zoom', k: 0.7},
		{at: 1675, kind: 'zoom', sweep: true},
	],
	fast: [[806, 1139]],
	pushes: [
		{from: 0, to: 400, until: 400, a: 1, b: 1.045, y: 45},
		{from: 1139, to: 1283, until: 1283, a: 1, b: 1.05, y: 55},
		{from: 1529, to: 1675, until: 1675, a: 1, b: 1.05, y: 50},
		{from: 1675, to: 2060, until: 1e6, a: 1, b: 1.045, y: 35},
	],
	cards: [
		{lines: [{s: 'sm', w: [['Se', 2.07], ['você', 2.16], ['está', 2.4]]}, {s: 'md', w: [['procurando', 2.56], ['um', 3.08], ['carro', 3.2]]}, {s: 'xl', w: [['econômico,', 3.72]]}]},
		{lines: [{s: 'sm', w: [['esse', 4.9], ['aqui', 5.12]]}, {s: 'xl', gold: true, w: [['não', 5.61], ['é', 5.76]]}, {s: 'md', w: [['para', 5.88], ['você.', 6.01]]}], end: 6.667},
		{lines: [{s: 'sm', w: [['Se', 7.18], ['você', 7.34], ['não', 7.74], ['gosta', 7.97], ['de', 8.4]]}, {s: 'lg', gold: true, w: [['conforto,', 8.66]]}, {s: 'lg', gold: true, w: [['tecnologia,', 9.06]]}]},
		{lines: [{s: 'xl', gold: true, w: [['segurança', 9.98]]}]},
		{lines: [{s: 'md', w: [['e', 10.6], ['acabamento', 10.71]]}, {s: 'xl', gold: true, w: [['premium,', 11.26]]}], rule: true},
		{lines: [{s: 'sm', w: [['também', 11.92]]}, {s: 'xl', w: [['não', 12.32], ['é', 12.5]]}, {s: 'md', w: [['pra', 12.6], ['você.', 12.74]]}], end: 14},
		{lines: [{s: 'lg', w: [['Agora,', 19.79]]}, {s: 'md', w: [['se', 20.3], ['você', 20.41]]}, {s: 'md', w: [['gosta', 20.72], ['de', 20.97]]}]},
		{lines: [{s: 'sm', w: [['chamar', 21.04], ['a', 21.42]]}, {s: 'xl', gold: true, w: [['atenção', 21.5]]}, {s: 'md', w: [['por', 21.95], ['onde', 22.07], ['passe,', 22.3]]}]},
		{lines: [{s: 'sm', w: [['dirigir', 22.66], ['com', 23.14]]}, {s: 'xl', gold: true, w: [['conforto', 23.28]]}]},
		{lines: [{s: 'sm', w: [['e', 23.94], ['ter', 24.03], ['um', 24.18]]}, {s: 'xl', gold: true, w: [['Volvo', 24.29]]}, {s: 'md', w: [['na', 24.56], ['garagem.', 24.66]]}], end: 26, rule: true},
		{lines: [{s: 'lg', w: [['Aí,', 28.7], ['amigo,', 28.95]]}]},
		{lines: [{s: 'sm', w: [['você', 29.32], ['acabou', 29.55], ['de', 29.9]]}, {s: 'lg', w: [['encontrar', 29.97]]}]},
		{lines: [{s: 'md', w: [['seu', 30.38], ['próximo', 30.45]]}, {s: 'xl', gold: true, w: [['carro.', 30.82]]}]},
		{lines: [{s: 'md', w: [['Já', 31.49], ['segue', 31.72], ['a', 32.02]]}, {s: 'xl', gold: true, w: [['Sport', 32.1], ['Car', 32.54]]}], rule: true},
		{lines: [{s: 'sm', w: [['para', 33], ['você', 33.2]]}, {s: 'md', w: [['não', 33.42], ['perder', 33.56], ['nenhuma', 33.72]]}, {s: 'xl', gold: true, w: [['oportunidade.', 33.88]]}], end: 35.1},
	],
};
