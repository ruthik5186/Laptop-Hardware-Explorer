import { additionalGuides } from './additionalGuides';

export type Passage = {
  heading: string;
  beginner: string;
  engineering: string;
  source: { file: string; label: string };
};

const processorEvidence = { file: 'CPU_Z_RESULTS.md#cpu-and-cache-panel-d16', label: 'CPU-Z processor capture · U09 / D16' };
const memoryEvidence = { file: 'CPU_Z_RESULTS.md#memory-and-both-spd-tabs-d10', label: 'CPU-Z memory capture · U09 / D10' };
const storageEvidence = { file: 'TOSHIBA_MQ04ABF100.md#published-ratings', label: 'Toshiba MQ04ABF100 specifications · D05 / T01–T06' };
const coolingEvidence = { file: 'ASSEMBLIES.md#moving-heat-from-the-processor-to-the-air', label: 'Cooling assembly research · J01–J03' };

export const guides: Partial<Record<string, readonly Passage[]>> = {
  ...additionalGuides,
  cpu: [
    {
      heading: 'Processor in this Lenovo',
      beginner: 'The Ryzen 3 3250U runs the instructions for Windows and your apps. It has two physical cores, each of which can work on two streams of instructions.',
      engineering: 'CPU-Z identifies Dali B1 with two cores and four logical threads. It reports 32 KB L1 data, 64 KB L1 instruction and 512 KB L2 per core, plus 4 MB L3. These readings establish cache sizes. Latency and replacement policy remain unmeasured.',
      source: processorEvidence,
    },
    {
      heading: 'How instructions run',
      beginner: 'The processor fetches an instruction, works out what it asks for and performs the operation. A nearby copy in cache can save a trip to RAM.',
      engineering: 'A teaching model follows fetch, decode, execution and retirement. A load can use cached data before a miss reaches the memory controller. Two logical threads on one core can share execution resources. The exact pipeline widths for this unit are unverified.',
      source: { file: 'CPU_ARCHITECTURE_BASELINE.md', label: 'CPU instruction execution and applicability' },
    },
  ],
  memory: [
    {
      heading: 'RAM in this Lenovo',
      beginner: 'RAM holds the information your apps are using right now. This laptop has two 8 GiB Samsung modules, and CPU-Z showed both memory channels active.',
      engineering: 'CPU-Z reported 16 GiB DDR4 and 2 × 64-bit channels. Its 1197.6 MHz DRAM clock corresponds to 2395.2 MT/s, consistent with DDR4-2400. At the nominal rate, both channels together have a theoretical peak of 38.4 GB/s. Actual bandwidth requires a benchmark.',
      source: memoryEvidence,
    },
    {
      heading: 'How a DDR4 read works',
      beginner: 'Memory cells are arranged in rows. The controller opens a row when needed, then picks a column to fetch a group of values. The cells also need regular refresh to retain data.',
      engineering: 'The controller addresses a rank and bank. ACTIVATE brings a row into the sense amplifiers if needed. READ selects a column and returns a burst. A matching open row can skip activation. Refresh preserves cell charge over time.',
      source: { file: 'DDR4_FOUNDATIONS.md', label: 'DDR4 organization, commands and timing · M01–M09' },
    },
  ],
  hdd: [
    {
      heading: 'Drive in this Lenovo',
      beginner: 'The Toshiba 1 TB hard drive keeps Windows and files when power is off. A head reads the surface as the disk spins. Finding the right place takes time.',
      engineering: 'The observed Toshiba MQ04ABF100 is rated at 5,400 rpm and presents 512-byte logical sectors over 4096-byte physical sectors. Half a turn takes about 5.56 ms on average. Seek, queueing and transfer add time. SATA supports up to 6 Gbit/s, with the actual link speed and throughput unmeasured.',
      source: storageEvidence,
    },
    {
      heading: 'How a read reaches RAM',
      beginner: 'When Windows needs a file, it requests the blocks holding the file. The drive finds the blocks and sends the data to the computer so it can be used in RAM.',
      engineering: 'In an illustrative SATA read, the host issues an ATA command. The drive returns data and reports status, while the host controller can move the data into RAM with DMA. The startup lab follows this drive as a possible source of boot files.',
      source: { file: 'STORAGE_PATHS.md', label: 'HDD mechanics and the SATA read path · T09–T12' },
    },
  ],
  fan: [{
    heading: 'How airflow removes heat',
    beginner: 'The fan moves air through the heatsink fins so heat can leave the laptop. Blocked airflow can reduce cooling even when the fan still spins.',
    engineering: 'The fan supports forced convection through the fin stack. A restriction can reduce airflow and raise fin-to-air thermal resistance at a given load. The fan is documented for this assembly, with RPM and control policy unverified on this unit.',
    source: coolingEvidence,
  }],
  heatpipe: [{
    heading: 'How heat moves to the fins',
    beginner: 'The heatpipe carries heat away from the processor to the fins. Fluid inside picks up heat near the processor and releases it near the cooler end.',
    engineering: 'In a typical heatpipe, working fluid evaporates at the hot end and condenses at the cool end. A wick returns the liquid by capillary action. The modeled pipe follows the service photo. Its fluid and wick construction remain unverified.',
    source: coolingEvidence,
  }],
  heatsink: [{
    heading: 'How fins transfer heat to air',
    beginner: 'The heatsink spreads heat over many thin fins. Their extra surface area gives passing air more room to pick up heat.',
    engineering: 'The heatsink conducts heat to fins that enlarge the effective area for convection. Fin-to-air thermal resistance depends on airflow and surface area. This lesson uses qualitative comparisons because the assembly’s thermal resistance is unmeasured.',
    source: coolingEvidence,
  }],
  'thermal-interface': [{
    heading: 'How heat crosses the contact',
    beginner: 'A layer between the processor and cooler helps fill tiny gaps where air would otherwise remain. Poor contact can keep heat from reaching the fins efficiently.',
    engineering: 'Thermal interface material fills surface irregularities. Poor mounting or an uneven interface can raise contact resistance before the heatpipe. The installed material and interface thickness remain unverified.',
    source: coolingEvidence,
  }],
};

export const coolingParts = ['fan', 'heatpipe', 'heatsink', 'thermal-interface'] as const;
