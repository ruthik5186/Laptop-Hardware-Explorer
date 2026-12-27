import { z } from 'zod';
import catalogData from '../../architecture/catalog.json';
import learningData from '../../architecture/learning.json';

// The architecture JSON Schemas validate full records in the test suite.
// These parsers project the fields consumed by the development shell.
const catalog = z.object({
  mtm: z.string(),
  components: z.array(z.object({ id: z.string(), label: z.string() })),
});
const modeText = z.object({ beginner: z.string(), engineering: z.string() });
const learning = z.object({
  lessons: z.array(z.object({
    scenario: z.string(),
    title: z.string(),
    objective: modeText,
    question: modeText,
    answer: modeText,
  })),
  scenarios: z.array(z.object({
    id: z.string(),
    start: z.string(),
    steps: z.array(z.object({
      id: z.string(),
      focus: z.array(z.string()),
      evidence: z.array(z.string()),
      transcript: modeText,
      choices: z.array(z.object({ action: z.string(), target: z.string(), label: modeText })),
    })),
  })),
  bindings: z.array(z.object({
    component: z.string(),
    label: modeText,
  })),
});

export const hardware = catalog.parse(catalogData);
export const { lessons, scenarios, bindings } = learning.parse(learningData);
