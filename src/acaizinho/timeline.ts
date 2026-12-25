// Acaizinho — timing source of truth (60 fps; seconds from the original pre-edit).
// Word onsets: whisper.cpp (medium DTW + large-v3-turbo text) corrected on spectrograms.
export const FPS = 60;
export const SOURCE_FRAMES = 5319; // 88.65 s, untouched
export const LOGO_FRAMES = 132; // 2.2 s
export const DURATION = SOURCE_FRAMES + LOGO_FRAMES;
export const SOURCE = 'acaizinho-work/source-sdr.mp4';
export const MASTER = 'acaizinho-work/master.wav';

export type Style = 'sm' | 'md' | 'lg' | 'xl';
/** hi = white words on the brand-purple label. */
export type Line = {s: Style; hi?: boolean; w: [string, number][]};
export type Card = {lines: Line[]; end?: number; y?: number};

/** Real cuts of the pre-edit; effects lie on top of them, no frame is moved.
 * 1809–1815 is a 7-frame leftover shot between two cuts: one transition covers both. */
export const cuts: {at: number; kind: 'zoom' | 'whip'; k?: number; sweep?: number; dir?: 1 | -1}[] = [
	{at: 646, kind: 'zoom', sweep: 0.9},
	{at: 1592, kind: 'whip', k: 0.8, sweep: 0.55},
	{at: 1812, kind: 'zoom', sweep: 0.95, dir: -1},
	{at: 2181, kind: 'whip', k: 0.8, sweep: 0.6},
	{at: 2732, kind: 'zoom', k: 0.8, sweep: 0.85},
	{at: 3153, kind: 'zoom', k: 0.9, sweep: 0.85, dir: -1},
	{at: 4413, kind: 'zoom', sweep: 0.95},
];
/** Camera pans already inside the takes: only a light purple veil rides along. */
export const glides: {at: number; k: number; dir: 1 | -1}[] = [
	{at: 742, k: 0.4, dir: 1},
	{at: 3541, k: 0.45, dir: 1},
	{at: 4314, k: 0.45, dir: -1},
];
export const pushes = [
	{from: 0, to: 646, until: 646, a: 1, b: 1.045, y: 45},
	{from: 1040, to: 1140, until: 1141, a: 1, b: 1.04, y: 55}, // into the freezer
	{from: 1141, to: 1240, until: 1241, a: 1.04, b: 1, y: 55},
	{from: 1816, to: 2110, until: 2181, a: 1, b: 1.035, y: 40},
	{from: 4413, to: 5180, until: 1e6, a: 1, b: 1.04, y: 45},
];

const LAST = 1090; // final scene: between the ice pop and the open box, so the product stays visible
export const cards: Card[] = [
	{lines: [{s: 'lg', w: [['Fala', 0.32], ['galera,', 0.52]]}]},
	{lines: [{s: 'sm', w: [['hoje', 0.9], ['é', 1.1]]}, {s: 'xl', hi: true, w: [['dia', 1.2], ['23,', 1.38]]}]},
	{lines: [{s: 'sm', w: [['estamos', 1.8], ['aqui', 2.02], ['presentes', 2.2], ['no', 2.47]]}, {s: 'lg', w: [['futebol', 2.58]]}, {s: 'lg', hi: true, w: [['beneficente', 2.85]]}]},
	{lines: [{s: 'sm', w: [['do', 3.82]]}, {s: 'lg', w: [['Lucas', 3.94], ['Jornal', 4.1]]}, {s: 'md', w: [['e', 4.42], ['Pagode', 4.48], ['da', 4.9], ['Adame,', 4.97]]}]},
	{lines: [{s: 'sm', w: [['e', 5.5], ['não', 5.58], ['podia', 5.72], ['ser', 5.92]]}, {s: 'lg', w: [['diferente,', 6.12], ['né?', 6.78]]}]},
	{lines: [{s: 'sm', w: [['o', 7.0]]}, {s: 'xl', hi: true, w: [['Açaizinho', 7.12]]}, {s: 'md', w: [['tá', 7.6], ['na', 7.8], ['casa!', 7.94]]}]},
	{lines: [{s: 'sm', w: [['Então', 8.32]]}, {s: 'lg', w: [['curte', 8.6], ['aí,', 8.82]]}]},
	{lines: [{s: 'lg', w: [['comenta,', 9.17]]}, {s: 'xl', hi: true, w: [['segue', 10.17], ['lá!', 10.5]]}], end: 11.2},
	{lines: [{s: 'sm', w: [['E', 11.72], ['olha', 11.84], ['quem', 11.97], ['tá', 12.08]]}, {s: 'lg', w: [['presente', 12.22], ['aí,', 12.53], ['ó!', 12.75]]}], end: 13.7},
	{lines: [{s: 'xl', hi: true, w: [['Açaizinho', 15.27], ['RJ', 15.95]]}], end: 17.3},
	{lines: [{s: 'md', w: [['Bagulho', 30.68]]}, {s: 'xl', hi: true, w: [['top,', 31.28]]}, {s: 'md', w: [['papo', 31.58], ['reto.', 31.85]]}], end: 32.8},
	{lines: [{s: 'md', w: [['Deu', 33.05], ['um', 33.22]]}, {s: 'xl', hi: true, w: [['grau,', 33.3], ['né?', 33.58]]}]},
	{y: 1470, lines: [{s: 'lg', w: [['Calorzão,', 33.76]]}, {s: 'sm', w: [['aí', 34.5], ['dá', 34.72], ['um', 34.8]]}, {s: 'md', w: [['momento.', 34.93]]}], end: 35.95},
	{lines: [{s: 'sm', w: [['Porque', 49.95], ['tá', 50.12]]}, {s: 'xl', hi: true, w: [['viciando', 50.26]]}, {s: 'md', w: [['os', 50.6], ['outros!', 50.75]]}]},
	{lines: [{s: 'lg', w: [['Esquece!', 51.32]]}], end: 52.4},
	{lines: [{s: 'sm', w: [['O', 53.08], ['que', 53.18], ['você', 53.36], ['falou', 53.46]]}, {s: 'lg', w: [['do', 53.62], ['açaí?', 53.73]]}]},
	{y: 1430, lines: [{s: 'xl', hi: true, w: [['Açaí', 54.3], ['gostoso,', 54.72]]}, {s: 'md', w: [['mano!', 55.1]]}]},
	{lines: [{s: 'lg', w: [['Tá', 55.92], ['bom,', 56.05], ['né?', 56.28]]}], end: 57.1},
	{lines: [{s: 'sm', w: [['Aí,', 59.4], ['o', 59.58], ['que', 59.66], ['você', 59.76], ['falou', 59.86]]}, {s: 'lg', w: [['do', 60.05], ['açaí?', 60.17]]}]},
	{lines: [{s: 'sm', w: [['Tá', 61.3]]}, {s: 'xl', hi: true, w: [['muito', 61.66], ['bom,', 61.95]]}, {s: 'md', w: [['mano,', 62.08], ['papo', 62.46], ['reto.', 62.65]]}]},
	{lines: [{s: 'lg', w: [['Top,', 63.35], ['né?', 63.58]]}]},
	{lines: [{s: 'xl', hi: true, w: [['O', 63.8], ['melhor', 63.9]]}, {s: 'md', w: [['que', 64.12], ['eu', 64.23], ['já', 64.42], ['comi!', 64.5]]}]},
	{lines: [{s: 'sm', w: [['Aí,', 64.82]]}, {s: 'lg', w: [['açaizinho', 65.15], ['bom?', 65.55]]}], end: 66.5},
	{lines: [{s: 'xl', hi: true, w: [['Nível', 66.92], ['master!', 67.24]]}, {s: 'md', w: [['Não', 68.02], ['tem', 68.12], ['como,', 68.3], ['não.', 68.46]]}]},
	{lines: [{s: 'lg', w: [['Gostou?', 68.93]]}], end: 69.9},
	{lines: [{s: 'sm', w: [['Esse', 70.08], ['é', 70.2], ['o', 70.25]]}, {s: 'xl', hi: true, w: [['melhor', 70.32]]}, {s: 'md', w: [['que', 70.55], ['tem,', 70.72], ['tá?', 70.98]]}], end: 71.75},
	{y: LAST, lines: [{s: 'sm', w: [['Ele', 73.62], ['pediu', 73.82], ['pra', 74.02], ['eu', 74.17]]}, {s: 'md', w: [['falar', 74.3], ['um', 74.5], ['pouco,', 74.62]]}]},
	{y: LAST, lines: [{s: 'sm', w: [['não', 75.8], ['tem', 76.0], ['nem', 76.14]]}, {s: 'lg', w: [['palavra', 76.36]]}]},
	{y: LAST, lines: [{s: 'sm', w: [['pra', 76.76], ['descrever', 76.92], ['essa', 77.6]]}, {s: 'xl', hi: true, w: [['gostosura,', 77.8]]}]},
	{y: LAST, lines: [{s: 'md', w: [['tá', 78.8], ['bom?', 78.96]]}]},
	{y: LAST, lines: [{s: 'sm', w: [['Em', 79.5], ['breve', 79.68], ['vocês', 79.9], ['vão', 80.05], ['ver', 80.15], ['os', 80.26]]}, {s: 'lg', w: [['melhores', 80.36]]}, {s: 'xl', hi: true, w: [['mercados,', 80.8]]}]},
	{y: LAST, lines: [{s: 'md', w: [['melhores', 82.12]]}, {s: 'lg', hi: true, w: [['conveniências', 82.42]]}, {s: 'sm', w: [['do', 83.0], ['país.', 83.12]]}]},
	{y: LAST, lines: [{s: 'md', w: [['Bom', 83.64], ['pra', 83.76], ['car*lho!', 83.88]]}]},
	{y: LAST, lines: [{s: 'md', w: [['Bom', 84.36], ['pra', 84.56], ['car*lho', 84.7]]}, {s: 'sm', w: [['sou', 85.18], ['eu,', 85.38], ['pô!', 85.6]]}]},
	{y: LAST, lines: [{s: 'sm', w: [['Isso', 86.08], ['aqui', 86.22], ['é', 86.38]]}, {s: 'xl', hi: true, w: [['maravilhoso!', 86.52]]}], end: 88.2},
];

export const cardStart = (c: Card) => c.lines[0].w[0][1];
