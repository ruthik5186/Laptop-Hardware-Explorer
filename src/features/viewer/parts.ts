export const parts = [
  { id: 'display', label: 'Display', lift: 0.046, detail: 'The screen turns graphics data into a visible image. Windows reports monitor ID CMN14D6 (U07).' },
  { id: 'keyboard', label: 'Keyboard', lift: 0.052, detail: 'The key legends use a Lenovo desktop keyboard reference. Lenovo lists an English (India) keyboard without backlighting (F07).' },
  { id: 'touchpad', label: 'Touchpad', lift: 0.034, detail: 'The pad senses finger movement and gestures. The platform guide describes multi-touch support (J08).' },
  { id: 'case', label: 'Enclosure', lift: -0.035, detail: 'The enclosure supports and protects the assemblies. Lenovo lists an Iron Grey PC-ABS case (F09).' },
] as const;

export type Part = typeof parts[number]['id'];

export const studies = [
  { id: 'cpu', label: 'Processor', detail: 'The Ryzen 3 3250U has two cores and four threads. The CPU sits under the copper plate. Isolate it to see the die, then turn it over to inspect the solder balls (D16).' },
  { id: 'memory', label: 'Memory', detail: 'Your two 8 GiB Samsung modules run in dual-channel mode (D10). The example surface shows a Micron DDR4 module.' },
  { id: 'hdd', label: 'Hard drive', detail: 'The Toshiba MQ04ABF100 spins at 5,400 rpm. Inspect the arm above the platter, then turn the drive over. The example controller photo comes from a ThinkPad X230 (D05, T03).' },
  { id: 'fan', label: 'Fan', detail: 'The fan drives air through the cooling fins. The impeller photo comes from a ThinkPad E335. Restricted airflow can reduce cooling even while the blades turn (J03, K05).' },
  { id: 'heatsink', label: 'Heatsink', detail: 'Fins increase the area available to transfer heat into moving air. The contact layer helps heat reach the cooler (J01–J02).' },
  { id: 'heatpipe', label: 'Heatpipe', detail: 'In a typical heatpipe, fluid evaporates near the hot end and condenses near the cooler end, transporting heat (J02).' },
  { id: 'board', label: 'System board', detail: 'Isolate the board to inspect the power stages and ribbon connector. Surface details use ThinkPad X230 photos. Circuit placement is illustrative (D06, S02).' },
  { id: 'battery', label: 'Main battery', detail: 'Look for the pack connector beside the fan. The pack powers the laptop when unplugged. Its surface divisions do not establish cell count (S02 p. 41).' },
  { id: 'wifi', label: 'Wi-Fi card', detail: 'The two antenna leads carry radio signals. The laptop reports a Realtek 8822CE. Cable paths are illustrative (J04).' },
  { id: 'rtc', label: 'RTC battery', detail: 'This small backup cell supports the real-time clock while main power is absent. Its exact type is unknown (J09).' },
] as const;

// Millimetres from the front left in the underside view, aligned with the GLB.
export const layout = {
  cpu: [245, 90, 33, 28], memory: [205, 140, 78, 71],
  hdd: [9, 149, 100, 70], fan: [175, 21, 74, 74],
  heatsink: [187, 5, 68, 12], heatpipe: [260, 17, 32, 78],
  board: [297, 65, 25, 142], battery: [9, 29, 159, 104],
  wifi: [116, 150, 23, 32], rtc: [142, 193, 22, 22],
} as const;

export type Study = typeof studies[number]['id'];
export type Selection = Part | Study;
export const assets = {
  overview: { file: 'overview.glb', nodes: parts.map(part => ({ ...part, node: part.id })) },
  studies: { file: 'studies.glb', nodes: studies.map(part => ({ ...part, node: 'study_' + part.id })) },
};
export type View = keyof typeof assets;

export const closeups = {
  power: { label: 'Power stages', x: 110, y: 49, detail: 'The grey blocks represent inductors. They work with switching devices and capacitors to supply regulated voltage.' },
  ribbon: { label: 'Ribbon connector', x: 25, y: -32, detail: 'The dark latch holds a flat cable against a row of contacts. The pin count here is illustrative.' },
  ports: { label: 'Edge ports', x: 151, y: -24, detail: 'Metal shells surround the external connectors. Look for the smaller USB-C opening beside the two USB-A ports.' },
} as const;
export type Angle = 'orbit' | 'top' | 'bottom' | keyof typeof closeups;
export type Alignment = { horizontal: number; vertical: number; zoom: number };
export const centered: Alignment = { horizontal: 0, vertical: 0, zoom: 100 };
