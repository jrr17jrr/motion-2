// Sport Car "Como chegar" — timing source of truth (60 fps; seconds from the original).
// Word onsets: whisper.cpp medium on isolated speech windows, corrected on spectrograms.
export const FPS = 60;
export const SOURCE_FRAMES = 4649; // 77.48 s, untouched
export const LOGO_FRAMES = 132; // 2.2 s
export const DURATION = SOURCE_FRAMES + LOGO_FRAMES;
export const SOURCE = 'sportcar-work/source-sdr.mp4';
export const MASTER = 'sportcar-work/master.wav';

/** Real cuts inside the original. The effect lives on top of them; no frame is moved. */
export const CUTS: Cut[] = [
	{at: 463, kind: 'zoom', sweep: true},
	{at: 3996, kind: 'whip'},
	{at: 4130, kind: 'zoom', sweep: true},
];
/** Sped-up stretches of the original (measured from its frame timestamps). */
export const FAST: [number, number][] = [[1075, 1637], [2029, 2810], [2942, 3252], [3530, 3996]];

export type Style = 'sm' | 'md' | 'lg' | 'xl';
export type Line = {s: Style; gold?: boolean; arrow?: 'left' | 'right' | 'up'; w: [string, number][]};
export type Card = {lines: Line[]; end?: number; rule?: boolean};

export const cards: Card[] = [
	{lines: [{s: 'md', w: [['Fala,', 0.97], ['pessoal,', 1.33]]}, {s: 'lg', w: [['tudo', 1.62], ['bem?', 1.8]]}]},
	{lines: [{s: 'sm', w: [['Você', 2.4], ['que', 2.64], ['é', 2.78], ['de', 2.92]]}, {s: 'lg', gold: true, w: [['São', 3.03], ['Gonçalo,', 3.22]]}]},
	{lines: [{s: 'xl', w: [['Niterói,', 3.93]]}]},
	{lines: [{s: 'sm', w: [['vou', 4.79], ['te', 4.97], ['mostrar', 5.2]]}, {s: 'lg', w: [['como', 5.4], ['é', 5.57]]}, {s: 'xl', gold: true, w: [['fácil', 5.72]]}]},
	{lines: [{s: 'sm', w: [['chegar', 5.97], ['na', 6.38]]}, {s: 'xl', gold: true, w: [['Sport', 6.52], ['Car', 6.76]]}, {s: 'md', w: [['Veículos.', 7.02]]}], end: 7.717, rule: true},
	{lines: [{s: 'sm', w: [['Saindo', 8.9], ['da', 9.3]]}, {s: 'lg', w: [['rotatória', 9.42]]}]},
	{lines: [{s: 'sm', w: [['da', 9.97]]}, {s: 'md', gold: true, w: [['Praça', 10.1], ['do', 10.42]]}, {s: 'xl', gold: true, w: [['Zé', 10.54], ['Garoto', 10.69]]}]},
	{lines: [{s: 'sm', w: [['em', 11.5]]}, {s: 'lg', w: [['São', 11.72], ['Gonçalo,', 11.87]]}]},
	{lines: [{s: 'sm', w: [['com', 12.58], ['a', 12.78], ['praça', 12.87]]}, {s: 'md', w: [['à', 13.2], ['nossa', 13.37]]}, {s: 'xl', gold: true, arrow: 'right', w: [['direita,', 13.6]]}]},
	{lines: [{s: 'sm', w: [['e', 14.36], ['o', 14.47]]}, {s: 'lg', w: [['Pronto-Socorro', 14.56]]}, {s: 'lg', gold: true, arrow: 'left', w: [['à', 15.42], ['esquerda.', 15.5]]}]},
	{lines: [{s: 'sm', w: [['É', 16.46], ['só', 16.6]]}, {s: 'xl', gold: true, arrow: 'up', w: [['subir', 16.78]]}, {s: 'md', w: [['por', 17.12], ['essa', 17.35], ['rua.', 17.5]]}], end: 18.6},
	{lines: [{s: 'sm', w: [['Depois', 28.17], ['é', 28.85], ['só', 28.98]]}, {s: 'md', w: [['seguir', 29.14]]}, {s: 'xl', gold: true, arrow: 'up', w: [['reto,', 29.47]]}]},
	{lines: [{s: 'sm', w: [['sem', 29.92]]}, {s: 'lg', w: [['complicação.', 30.1]]}], end: 31.2},
	{lines: [{s: 'sm', w: [['Continue', 31.33], ['seguindo', 31.98]]}, {s: 'md', w: [['pela', 32.44], ['rua', 32.68]]}, {s: 'xl', gold: true, w: [['principal.', 32.92]]}], end: 34.4},
	{lines: [{s: 'sm', w: [['Chegando', 46.84], ['no', 47.3]]}, {s: 'xl', w: [['sinal,', 47.42]]}]},
	{lines: [{s: 'md', w: [['vire', 48.03], ['à', 48.32]]}, {s: 'xl', gold: true, arrow: 'right', w: [['direita.', 48.4]]}], end: 49.7},
	{lines: [{s: 'sm', w: [['Agora', 54.66], ['é', 54.98], ['só', 55.07]]}, {s: 'md', w: [['andar', 55.22], ['mais', 55.5]]}, {s: 'lg', w: [['um', 55.65], ['pouquinho', 55.78]]}]},
	{lines: [{s: 'xl', w: [['e', 56.22], ['pronto,', 56.34]]}]},
	{lines: [{s: 'sm', w: [['chegamos', 56.6], ['à', 57.27]]}, {s: 'xl', gold: true, w: [['Sport', 57.42], ['Car.', 57.57]]}], end: 59.0, rule: true},
	{lines: [{s: 'md', w: [['Viu', 69.03], ['como', 69.22], ['é', 69.45]]}, {s: 'xl', gold: true, w: [['fácil', 69.54]]}, {s: 'sm', w: [['chegar', 69.88], ['em', 70.06]]}, {s: 'md', w: [['nossa', 70.16], ['loja?', 70.35]]}]},
	{lines: [{s: 'md', w: [['Vamos', 70.88]]}, {s: 'lg', w: [['conhecer!', 71.15]]}], end: 72.15},
	{lines: [{s: 'md', w: [['E', 72.36], ['outra,', 72.46]]}]},
	{lines: [{s: 'sm', w: [['cliente', 73.12], ['que', 73.57], ['vier', 73.75], ['pelo', 74.17]]}, {s: 'lg', gold: true, w: [['Instagram', 74.3]]}]},
	{lines: [{s: 'lg', w: [['é', 75.02], ['IPVA', 75.1], ['2027', 75.58]]}, {s: 'xl', gold: true, w: [['grátis.', 76.3]]}], rule: true},
	{lines: [{s: 'xl', w: [['Bora!', 77.1]]}], end: 77.6},
];

export const cardStart = (c: Card) => c.lines[0].w[0][1];

export type Cut = {at: number; kind: 'zoom' | 'whip'; sweep?: boolean; k?: number};
/** Slow push-in: scale goes a -> b between two frames and applies until `until`
 * (finite on purpose: props are serialised to JSON, which has no Infinity). */
export type Push = {from: number; to: number; until: number; a: number; b: number; y: number};
/** Everything that changes from one Sport Car video to the next. */
export type Edit = {source: string; master: string; sourceFrames: number; cuts: Cut[]; fast: [number, number][]; pushes: Push[]; bump?: {from: number; to: number; amount: number}; cards: Card[]};

export const comoChegar: Edit = {
	source: SOURCE,
	master: MASTER,
	sourceFrames: SOURCE_FRAMES,
	cuts: CUTS,
	fast: FAST,
	pushes: [
		{from: 0, to: 463, until: 463, a: 1, b: 1.045, y: 48},
		{from: 4130, to: 4500, until: 1e6, a: 1, b: 1.03, y: 30},
	],
	bump: {from: 4504, to: 4600, amount: 0.03}, // "IPVA 2027 gratis"
	cards,
};
