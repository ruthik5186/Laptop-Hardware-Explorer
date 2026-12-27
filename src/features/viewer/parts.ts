import { identity } from './projection';

export const parts = [
  { id: 'display', label: 'Display', lift: 0.046, detail: 'The screen turns graphics data into a visible image. Windows reports monitor ID CMN14D6 (U07).' },
  { id: 'keyboard', label: 'Keyboard', lift: 0.052, detail: 'The key legends use a Lenovo desktop keyboard reference. Lenovo lists an English (India) keyboard without backlighting (F07).' },
  { id: 'touchpad', label: 'Touchpad', lift: 0.034, detail: 'The pad senses finger movement and gestures. The platform guide describes multi-touch support (J08).' },
  { id: 'case', label: 'Enclosure', lift: -0.035, detail: 'The enclosure supports and protects the assemblies. Lenovo lists an Iron Grey PC-ABS case (F09).' },
] as const;

export type Part = typeof parts[number]['id'];

export const studies = [
  { id: 'cpu', label: 'Processor', detail: 'The Ryzen 3 3250U has two cores and four threads. The CPU sits under the copper plate. Isolate it to see the die, then turn it over to inspect the solder balls (D16). The trace paths and solder pattern are illustrative.' },
  { id: 'memory', label: 'Memory', detail: 'Your two 8 GiB Samsung modules run in dual-channel mode (D10). The loose module in the service photo records an earlier moment. The model shows the installed pair with reconstructed Samsung labels.' },
  { id: 'hdd', label: 'Hard drive', detail: 'The installed 1 TB Toshiba MQ04ABF100 spins at 5,400 rpm. Its 100 × 69.85 × 7 mm enclosure carries an illustrative label. Use the virtual cutaway to inspect the platter and arm. Keep physical drives sealed. The controller layout is illustrative (D05, T03).' },
  { id: 'fan', label: 'Fan', detail: 'The fan drives air through the cooling fins. The shroud follows the service photo. Blade count is estimated. Restricted airflow can reduce cooling even while the blades turn (J03, K05).' },
  { id: 'heatsink', label: 'Heatsink', detail: 'Fins increase the area available to transfer heat into moving air. The contact layer helps heat reach the cooler (J01–J02).' },
  { id: 'heatpipe', label: 'Heatpipe', detail: 'In a typical heatpipe, fluid evaporates near the hot end and condenses near the cooler end, transporting heat (J02).' },
  { id: 'board', label: 'System board', detail: 'Isolate the board to inspect the power stages and ribbon connector. The blue solder mask follows the service photo. Circuit placement is illustrative (D06, S02).' },
  { id: 'battery', label: 'Main battery', detail: 'The SMP LNV-5B10 report recorded 45.28 Wh design capacity and 39.63 Wh at full charge (87.52% retention, U08). The label is reconstructed. Look for the connector near the drive-side corner (S02 p. 41).' },
  { id: 'wifi', label: 'Wi-Fi card', detail: 'The two antenna leads carry radio signals. The laptop reports a Realtek 8822CE. Cable paths are illustrative (J04).' },
  { id: 'rtc', label: 'RTC battery', detail: 'This small backup cell supports the real-time clock while main power is absent. Its exact type is unknown (J09).' },
] as const;

// Millimetres from the front left in the underside view, aligned with the GLB.
export const layout = {
  cpu: [252, 102, 33, 28], memory: [220, 142, 78, 71],
  hdd: [6, 150, 100, 70], fan: [185, 23, 80, 70],
  heatsink: [197, 6, 82, 12], heatpipe: [268, 23, 29, 76],
  board: [301, 65, 25, 142], battery: [9, 29, 159, 104],
  wifi: [125, 147, 30, 24], rtc: [130, 198, 22, 22],
} as const;

export type Study = typeof studies[number]['id'];
export type Selection = Part | Study;
export const assets = {
  overview: { file: 'overview.glb', nodes: parts.map(part => ({ ...part, node: part.id })) },
  studies: { file: 'studies.glb', nodes: studies.map(part => ({ ...part, node: 'study_' + part.id })) },
};
export type View = keyof typeof assets;

export const closeups = {
  power: { label: 'Power stages', x: 121, y: 49, detail: 'The grey blocks represent inductors. They work with switching devices and capacitors to supply regulated voltage.' },
  sockets: { label: 'RAM sockets', x: 94, y: -62, detail: 'Two spring clips hold each module. Look for the split between contact banks. Contact count and pitch are illustrative.' },
  bay: { label: 'Drive connector', x: -54, y: -78, detail: 'The contact bridge meets the covered drive beside the mounting ears. The visible pads do not establish a SATA pinout.' },
  ribbon: { label: 'Ribbon connector', x: 19, y: -44, detail: 'The dark latch holds a flat cable against a row of contacts. The pin count here is illustrative.' },
  ports: { label: 'Edge ports', x: 151, y: -45, detail: 'Metal shells surround the external connectors. Look for the smaller USB-C opening beside the two USB-A ports.' },
} as const;
export type Angle = 'orbit' | 'top' | 'bottom' | keyof typeof closeups;
export type Alignment = { horizontal: number; vertical: number; zoom: number; transform: number[] };
export const centered: Alignment = { horizontal: 0, vertical: 0, zoom: 100, transform: identity };
