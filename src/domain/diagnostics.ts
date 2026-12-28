import type { lessons, scenarios } from './content';

const text = (beginner: string, engineering: string) => ({ beginner, engineering });
type Copy = ReturnType<typeof text>;
type Finding = { id: string; label: Copy; focus: string[]; result: Copy };
type Diagnostic = {
  id: string;
  title: string;
  evidence: string[];
  focus: string[];
  objective: Copy;
  symptom: Copy;
  observe: Copy;
  findings: Finding[];
  question: Copy;
  answer: Copy;
};

export const diagnostics: Diagnostic[] = [
  {
    id: 'diagnose-startup', title: 'Blank screen at startup',
    evidence: ['K01', 'J05', 'B05'], focus: ['system', 'display', 'hdmi', 'adapter'],
    objective: text('Compare signs of power with what appears on a second screen.',
      'Separate input power and early initialization from internal display faults.'),
    symptom: text('The laptop screen stays dark after pressing the power button. It may lack power, or the computer may be running with a blank display.',
      'No internal image follows the power request. Input loss, inhibited initialization and a display-path fault remain possible.'),
    observe: text('Compare the power lights and the picture on a known working HDMI screen. Choose the simulated observation.',
      'Compare indicator activity with firmware video on a known working HDMI display. Select the recorded observation.'),
    findings: [
      { id: 'video', label: text('Logo on second screen', 'Firmware logo over HDMI'), focus: ['display', 'hdmi'],
        result: text('The laptop started far enough to show a logo. Check the brightness setting and record whether only the built-in screen stays dark.',
          'External firmware video confirms partial initialization. Compare brightness and output selection before suspecting the panel or cable. Windows startup remains unverified.') },
      { id: 'dark', label: text('No lights or picture', 'No indicators or video'), focus: ['adapter', 'system'],
        result: text('Check the outlet and look for visible adapter damage. Stop using damaged equipment. Missing power or an early startup problem could explain this.',
          'Verify the outlet and adapter identity externally. Absent indicators leave input loss and protection shutdown possible. Avoid board probing or a board diagnosis.') },
    ],
    question: text('Does the logo prove Windows started?', 'What does firmware video establish?'),
    answer: text('No. The logo can appear well before Windows loads.', 'Firmware reached video initialization. Boot selection and the OS handoff could still fail.'),
  },
  {
    id: 'diagnose-memory', title: 'Crashes and memory errors',
    evidence: ['K03', 'D03–D04'], focus: ['memory', 'memory-controller', 'cpu'],
    objective: text('Decide what repeated memory checks tell you about a crash.',
      'Weigh repeated mismatches against software and intermittent memory-path faults.'),
    symptom: text('Several apps close unexpectedly. A software bug or trouble moving data to and from RAM can look similar.',
      'Application crashes could reflect software faults or corruption along the DDR4 data path.'),
    observe: text('Compare saved memory check results and note which apps crashed. Choose what the reports show.',
      'Review existing memory-test logs and crash timestamps. If WHEA records exist, distinguish memory sections from PCIe sections.'),
    findings: [
      { id: 'repeat', label: text('Repeated errors', 'Repeatable mismatches'), focus: ['memory', 'memory-controller'],
        result: text('Repeated wrong values make the memory path worth checking. Save the reports for service. Either RAM or its connection to the processor could be involved.',
          'Repeated mismatches strengthen the memory-path hypothesis. Preserve test conditions and error addresses for service. Controller, contacts and modules remain candidates.') },
      { id: 'clean', label: text('Checks pass, one app crashes', 'Clean tests, one failing process'), focus: ['cpu', 'memory'],
        result: text('Compare the app version and recent changes. An app problem is plausible, but a memory fault that comes and goes could escape these checks.',
          'Correlate application logs with version changes. Process-specific recurrence favors software investigation. Test coverage cannot exclude intermittent corruption.') },
    ],
    question: text('Can a memory error tell you which stick to replace?', 'Does a mismatch identify a failing SO-DIMM?'),
    answer: text('No. Several parts work together to store and fetch data.', 'A mismatch implicates the tested path. Isolating a module requires independent evidence.'),
  },
  {
    id: 'diagnose-storage', title: 'Storage delays and read errors',
    evidence: ['K04', 'D05', 'T09'], focus: ['hdd', 'sata', 'uefi'],
    objective: text('Compare a slow drive with repeated trouble reading files.',
      'Distinguish workload latency from repeated I/O failures on the MQ04ABF100 path.'),
    symptom: text('Files open slowly on the Toshiba hard drive. A busy disk, a connection problem or damaged data could explain the delay.',
      'Long read latency can reflect seek-heavy traffic, transport retries or media trouble. Preserve important data before further testing.'),
    observe: text('Review existing drive reports and error messages. Avoid repeated reads or repair scans on a struggling drive.',
      'Compare existing disk activity, drive identity and retry records. Avoid stress tests and write-based repairs on suspect media.'),
    findings: [
      { id: 'busy', label: text('Slow only during copying', 'Latency tracks competing I/O'), focus: ['hdd'],
        result: text('A busy drive spends time moving between files. Compare normal use after the copy finishes. Keep backups current even if the slowdown disappears.',
          'Competing requests can increase seek and queue delays. Compare idle and busy intervals in existing logs. A quiet interval cannot establish drive health.') },
      { id: 'retry', label: text('Repeated read failures', 'Recurring I/O retries and errors'), focus: ['sata', 'hdd'],
        result: text('Stop unnecessary use and protect important files. If irreplaceable files are inaccessible, seek recovery help. The drive or its connection may be involved.',
          'Prioritize data preservation and professional recovery for inaccessible critical data. Correlate saved errors by device and time. Media, SATA transport and controller faults remain possible.') },
    ],
    question: text('Does seeing the drive in setup mean every file is safe?', 'Does firmware enumeration prove data integrity?'),
    answer: text('No. The laptop can recognize the drive even when some files cannot be read.', 'Identification and successful sector reads are distinct operations.'),
  },
  {
    id: 'diagnose-heat', title: 'Overheating and slowdowns',
    evidence: ['K05', 'J01', 'J02', 'J03'], focus: ['cpu', 'fan', 'heatsink', 'thermal-interface'],
    objective: text('Compare a busy CPU with a cooling problem.', 'Correlate load, clocks and heat rejection under comparable conditions.'),
    symptom: text('The fan gets loud and the laptop slows down. Heavy work, blocked vents or poor contact with the cooler can cause similar symptoms.',
      'Fan noise and reduced performance can accompany higher dissipation, restricted convection or increased interface resistance.'),
    observe: text('Check for covered vents from outside. Compare earlier light and heavy tasks. Stop use if heat is excessive. Do not recreate overheating.',
      'Compare saved load, clock and temperature trends at similar ambient conditions. Inspect external vent clearance. Avoid thermal stress testing.'),
    findings: [
      { id: 'load', label: text('Settles after work ends', 'Recovers as load falls'), focus: ['cpu', 'fan'],
        result: text('The task may explain the extra heat. Keep vents clear and note whether this happens during light work too.',
          'Load-dependent heat production fits the recovery. Compare similar sessions before inferring throttling from a clock sample.') },
      { id: 'persistent', label: text('Stays hot during light work', 'Persistent heat at low load'), focus: ['heatsink', 'fan', 'thermal-interface'],
        result: text('Shut down and let it cool. If the problem returns with clear vents, seek service. Air may be blocked inside, or heat may struggle to reach the cooler.',
          'Stop use and let the system cool. Persistent symptoms warrant service to distinguish airflow restriction from poor interface conduction. Fan rotation alone resolves neither.') },
    ],
    question: text('Why can a spinning fan fail to cool the CPU?', 'Which two parts of the heat path can limit cooling?'),
    answer: text('Heat must reach the fins, and moving air must carry it away.', 'Interface resistance limits conduction to the fins. Restricted airflow limits convection to ambient air.'),
  },
  {
    id: 'diagnose-charging', title: 'Plugged in but not charging',
    evidence: ['K06', 'D07', 'N23', 'N25'], focus: ['battery', 'adapter', 'charging'],
    objective: text('Compare a pause near full charge with a low battery that stays low.',
      'Distinguish recharge policy from input budget, thermal limits and pack protection.'),
    symptom: text('The laptop runs on its adapter but the battery level stays steady. A charging rule, a heavy task or battery trouble might explain it.',
      'External power supports system loads without an observed charge increase. Charge policy, power sharing and pack protection remain plausible.'),
    observe: text('Compare recent charge levels, work and adapter label. Stop using a swollen battery or damaged adapter and seek service.',
      'Review charge history, load, ambient conditions and adapter rating. Stop use and seek service for swelling or adapter damage.'),
    findings: [
      { id: 'full', label: text('97% after a full charge', '97% after reaching full'), focus: ['battery', 'charging'],
        result: text('The laptop may wait before topping up again. Watch the trend during ordinary use. This pause alone is no reason to replace the battery.',
          'The shared Lenovo guide allows recharge to wait until 94% or below after full charge. This fits hysteresis. The actual firmware threshold is unverified.') },
      { id: 'low', label: text('Stays low during light work', 'Persistent low charge at light load'), focus: ['adapter', 'charging', 'battery'],
        result: text('Compare the adapter label and charge history. If this keeps happening under ordinary conditions, seek service. The adapter, charging circuit or battery may be involved.',
          'Check the adapter identity against the observed 45 W label and preserve battery history. Persistent low charge warrants service. Input limits, controller policy and pack protection remain candidates.') },
    ],
    question: text('Does running on the adapter prove the battery is charging?', 'Does external system power establish positive battery current?'),
    answer: text('No. The adapter can power the laptop while charging is paused.', 'System supply and pack charging are separate functions. A rating or power icon cannot establish charge current.'),
  },
];

export const diagnosticFlows = diagnostics.map(({ id, title, objective, question, answer, focus, evidence, symptom, observe, findings }) => {
  const lesson: typeof lessons[number] = { scenario: id, title, objective, question, answer };
  const scenario: typeof scenarios[number] = {
    id, start: 'symptom',
    steps: [
      { id: 'symptom', focus, evidence, transcript: symptom,
        choices: [{ action: 'observe', target: 'observe', label: text('Review observations', 'Review evidence') }] },
      { id: 'observe', focus, evidence, transcript: observe,
        choices: findings.map(item => ({ action: item.id, target: item.id, label: item.label })) },
      ...findings.map(item => ({ id: item.id, focus: item.focus, evidence, transcript: item.result, choices: [] })),
    ],
  };
  return { lesson, scenario };
});
