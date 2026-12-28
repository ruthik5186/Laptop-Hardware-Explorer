import type { lessons, scenarios } from './content';

type Scenario = typeof scenarios[number];
type Step = Scenario['steps'][number];
const copy = (beginner: string, engineering: string) => ({ beginner, engineering });
const choice = (target: string, beginner: string, engineering = beginner) =>
  ({ action: target, target, label: copy(beginner, engineering) });
const next = (target: string) => [choice(target, 'Next step')];
function step(id: string, focus: string[], evidence: string[], beginner: string, engineering: string,
  choices: Step['choices'] = []): Step {
  return { id, focus, evidence, transcript: copy(beginner, engineering), choices };
}

export const flows: { lesson: typeof lessons[number]; scenario: Scenario }[] = [
  {
    lesson: {
      scenario: 'power', title: 'Power flow',
      objective: copy('Find out what keeps the laptop running when you unplug it.',
        'Trace source selection, voltage regulation and load supply on the E41-55.'),
      question: copy('Does the laptop always use 45 watts?', 'What does the adapter rating tell you about system demand?'),
      answer: copy('No. The label tells you how much the adapter can supply. Demand changes with the work and battery charging.',
        '20 V × 2.25 A gives a 45 W rating. Load, charging and conversion losses determine actual input power.'),
    },
    scenario: {
      id: 'power', start: 'input',
      steps: [
        step('input', ['adapter'], ['D07', 'R01'],
          'Start with the round plug connected. The adapter converts wall power to 20 volts for the laptop.',
          'The observed adapter is rated 20 V DC at 2.25 A. This example uses the dedicated power input.', next('select')),
        step('select', ['charging'], ['C02', 'N23'],
          'The board needs a usable source of power. Choose what happens to the plug and battery.',
          'Model the power management circuit selecting an eligible source. Actual thresholds and switching delays are unknown.',
          [choice('external', 'Keep plugged in'), choice('pack', 'Unplug with battery available'),
            choice('off', 'Unplug with empty battery')]),
        step('external', ['adapter', 'charging'], ['N23', 'N25'],
          'The adapter supplies the system. If power is available, the battery may charge too.',
          'Assume the adapter covers demand. Charging current may be reduced as system demand rises.', next('convert')),
        step('pack', ['battery'], ['D08', 'C02'],
          'The battery now supplies the board. Running the laptop uses some of its stored energy.',
          'Assume the pack permits discharge and the source transition succeeds. Pack current and remaining runtime are unknown.', next('convert')),
        step('off', ['battery', 'adapter'], ['C02'],
          'With the adapter disconnected and no usable battery energy, the laptop cannot keep running.',
          'Neither source can sustain the load. The model stops before regulation and makes no prediction about shutdown timing.'),
        step('convert', ['regulator'], ['C02', 'N08'],
          'Different parts need different voltages. The board adjusts the supply before it reaches them.',
          'Regulators convert the selected supply into load voltages. The rail values and enable order are unknown.', next('load')),
        step('load', ['cpu', 'memory'], ['C02', 'D02', 'D03'],
          'The processor and RAM have power. They can now support work such as opening a document.',
          'Assume stable supplies for the Ryzen 3 3250U and DDR4. Power availability alone cannot establish successful startup.'),
      ],
    },
  },
  {
    lesson: {
      scenario: 'data', title: 'Data flow',
      objective: copy('Follow a 4 KiB read from the Toshiba hard drive into RAM.',
        'Trace a non-queued AHCI read from the MQ04ABF100 to DDR4. Controller mode is assumed.'),
      question: copy('When is it safe to use the bytes?', 'Does DMA activity prove a successful read?'),
      answer: copy('Wait until the whole read finishes successfully. A failed read can leave missing or outdated bytes.',
        'No. Validate command completion and error status before exposing the destination buffer to the requester.'),
    },
    scenario: {
      id: 'data', start: 'prepare',
      steps: [
        step('prepare', ['memory', 'cpu'], ['N15', 'T04'],
          'A program needs data that is missing from memory. The system sets aside space in RAM for the result.',
          'Assume a cache miss. The driver maps a 4096-byte destination and prepares the AHCI command table with DMA buffer descriptors.', next('issue')),
        step('issue', ['sata', 'hdd'], ['N15', 'T12', 'T04'],
          'The storage controller asks the Toshiba drive for eight blocks of 512 bytes each.',
          'The driver sets PxCI. The controller sends READ DMA EXT (0x25) in a Register FIS for eight logical sectors.', next('read')),
        step('read', ['hdd'], ['T09', 'N15'],
          'The drive tries to find and read the requested blocks. Choose a result.',
          'Assume a drive cache miss requiring media access. Compare a successful transfer with an unrecoverable read error.',
          [choice('transfer', 'Read succeeds'), choice('failed', 'Simulate read error')]),
        step('failed', ['sata', 'hdd'], ['N15'],
          'The drive reports a problem. The system cannot treat the space in RAM as a complete result.',
          'Error status invalidates the read result even if some bytes arrived. This example stops before retries or recovery.'),
        step('transfer', ['sata', 'memory'], ['N15', 'T12'],
          'The drive sends the bytes back. The controller puts them into the space reserved in RAM.',
          'Data FIS payloads travel from drive to controller. DMA writes 8 × 512 = 4096 bytes into the mapped buffer.', next('complete')),
        step('complete', ['cpu', 'memory'], ['N15'],
          'The system checks that the read finished without errors. The program can now use the data in RAM.',
          'After successful final status and slot completion, the driver checks for errors and returns the buffer for CPU access.'),
      ],
    },
  },
  {
    lesson: {
      scenario: 'startup', title: 'Power-on to Windows startup',
      objective: copy('Follow a full Windows 10 startup. Compare a failed hardware check with a missing startup option.',
        'Trace a full UEFI boot on the E41-55 through POST, boot selection and Windows initialization. Excludes Fast Startup and resume.'),
      question: copy('If the hardware checks pass, why might Windows still fail to start?',
        'Which handoff can fail after POST but before Windows Boot Manager runs?'),
      answer: copy('The laptop still needs a usable startup option pointing to the Windows startup files. Passing the checks alone cannot guarantee that.',
        'UEFI must resolve a boot option and start bootmgfw.efi. Successful POST establishes neither a usable boot entry nor a readable EFI image.'),
    },
    scenario: {
      id: 'startup', start: 'power-on',
      steps: [
        step('power-on', ['system', 'cpu', 'memory'], ['C02', 'C03'],
          'Press the power button. In this example, the adapter or battery can supply enough power for the processor and memory.',
          'Assume a power-on request and stable regulated supplies for the Ryzen processor and DDR4. The board-specific enable sequence is unknown.',
          next('post')),
        step('post', ['uefi', 'memory', 'cpu'], ['B05', 'K01–K04'],
          'The built-in startup software prepares hardware and runs a power-on self-test (POST). Choose whether the checks finish.',
          'UEFI firmware initializes hardware and performs POST. Choose a result. A pass cannot rule out intermittent faults.',
          [choice('choose', 'Checks pass', 'POST completes'), choice('stalled', 'Checks stop', 'POST halts')]),
        step('stalled', ['uefi', 'system'], ['B05', 'K01–K04'],
          'The hardware checks stopped before the laptop looked for Windows. This alone cannot tell you which part caused the stop.',
          'POST halted before boot selection. No Windows code ran. This example assumes no specific diagnostic code or failed component.'),
        step('choose', ['uefi', 'hdd'], ['B05', 'B06', 'D06', 'D09'],
          'UEFI, the startup software, checks the boot options in order. Can it find a working way to start Windows on the hard drive?',
          'UEFI evaluates boot options in priority order. Assume a Windows 10 installation on the Toshiba HDD. Actual firmware entries and partition layout are unknown.',
          [choice('manager', 'Find Windows startup files', 'Boot option resolves'),
            choice('missing', 'No usable startup option', 'No usable boot entry')]),
        step('missing', ['uefi', 'hdd'], ['B05', 'K01–K04'],
          'The checks passed, but Windows Boot Manager never started. A working drive can still lack a usable startup option.',
          'POST completed. UEFI exhausted the modeled options before launching an EFI image. Drive detection and boot-entry validity are separate checks.'),
        step('manager', ['hdd', 'uefi'], ['B01–B04', 'B06'],
          'UEFI starts Windows Boot Manager. It looks up the selected Windows installation and starts its loader.',
          'UEFI launches Windows Boot Manager (bootmgfw.efi). It reads Boot Configuration Data (BCD) and selects the Windows OS loader.', next('loader')),
        step('loader', ['memory', 'hdd'], ['B01–B04', 'B06'],
          'The Windows loader copies the kernel, the core of Windows, and the first drivers into RAM.',
          'The OS loader (winload.efi) prepares the kernel (ntoskrnl.exe) and boot-start drivers in RAM.', next('handoff')),
        step('handoff', ['uefi', 'cpu'], ['B06'],
          'The loader finishes using the temporary startup tools provided by UEFI. Control passes to the Windows kernel.',
          'The loader calls ExitBootServices() before transferring control to the kernel. UEFI runtime services remain available.', next('kernel')),
        step('kernel', ['cpu', 'memory', 'system'], ['B01–B04', 'C03'],
          'The Windows kernel starts drivers and prepares the system for user sessions. This simulation ends before sign-in.',
          'The kernel initializes subsystems and boot-start drivers. Session Manager continues initialization. The simulation ends before sign-in.'),
      ],
    },
  },
];
