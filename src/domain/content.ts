import { z } from 'zod';
import catalogData from '../../architecture/catalog.json';
import learningData from '../../architecture/learning.json';

// The architecture JSON Schemas validate full records in the test suite.
// These parsers project the fields consumed by the development shell.
const catalog = z.object({
  mtm: z.string(),
  components: z.array(z.object({ id: z.string(), label: z.string() })),
});
const learning = z.object({
  lessons: z.array(z.object({
    scenario: z.string(),
    title: z.string(),
    objective: z.object({ beginner: z.string(), engineering: z.string() }),
  })),
});

export const hardware = catalog.parse(catalogData);
export const lessons = learning.parse(learningData).lessons;
