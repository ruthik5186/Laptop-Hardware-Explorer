export const parts = [
  { id: 'display', label: 'Display', lift: 0.046, detail: 'The screen turns graphics data into a visible image. Windows reports monitor ID CMN14D6 (U07).' },
  { id: 'keyboard', label: 'Keyboard', lift: 0.052, detail: 'The key legends use a Lenovo desktop keyboard reference. Lenovo lists an English (India) keyboard without backlighting (F07).' },
  { id: 'touchpad', label: 'Touchpad', lift: 0.034, detail: 'The pad senses finger movement and gestures. The platform guide describes multi-touch support (J08).' },
  { id: 'case', label: 'Enclosure', lift: -0.035, detail: 'The enclosure supports and protects the assemblies. Lenovo lists an Iron Grey PC-ABS case (F09).' },
] as const;

export type Part = typeof parts[number]['id'];

export const studies = [
  { id: 'cpu', label: 'Processor', detail: 'The Ryzen 3 3250U has two cores and four threads. The raised die illustrates where computation happens (D16).' },
  { id: 'memory', label: 'Memory', detail: 'Your two 8 GiB Samsung modules run in dual-channel mode (D10). The example surface shows a Micron DDR4 module.' },
  { id: 'hdd', label: 'Hard drive', detail: 'The Toshiba MQ04ABF100 spins at 5,400 rpm. The cutaway shows how the arm positions a head over a rotating platter (D05, T03).' },
  { id: 'fan', label: 'Fan', detail: 'The fan drives air through the cooling fins. Restricted airflow can reduce cooling even while the blades turn (J03, K05).' },
  { id: 'heatsink', label: 'Heatsink', detail: 'Fins increase the area available to transfer heat into moving air. The contact layer helps heat reach the cooler (J01–J02).' },
  { id: 'heatpipe', label: 'Heatpipe', detail: 'In a typical heatpipe, fluid evaporates near the hot end and condenses near the cooler end, transporting heat (J02).' },
] as const;

export type Study = typeof studies[number]['id'];
export type Selection = Part | Study;
export const assets = {
  overview: { file: 'overview.glb', nodes: parts.map(part => ({ ...part, node: part.id })) },
  studies: { file: 'studies.glb', nodes: studies.map(part => ({ ...part, node: 'study_' + part.id })) },
};
export type View = keyof typeof assets;
