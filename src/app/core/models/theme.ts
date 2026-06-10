import { z } from 'zod';

const theme = z.enum(['dark', 'light']);

export type Theme = z.infer<typeof theme>;
