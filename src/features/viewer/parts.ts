export const parts = [
  { id: 'display', label: 'Display', lift: 0.046, detail: 'The screen turns graphics data into a visible image. Windows reports monitor ID CMN14D6 (U07).' },
  { id: 'keyboard', label: 'Keyboard', lift: 0.052, detail: 'Key presses become input events. Lenovo lists an English (India) keyboard without backlighting (F07).' },
  { id: 'touchpad', label: 'Touchpad', lift: 0.034, detail: 'The pad senses finger movement and gestures. The platform guide describes multi-touch support (J08).' },
  { id: 'case', label: 'Enclosure', lift: -0.035, detail: 'The enclosure supports and protects the assemblies. Lenovo lists an Iron Grey PC-ABS case (F09).' },
] as const;

export type Part = typeof parts[number]['id'];
