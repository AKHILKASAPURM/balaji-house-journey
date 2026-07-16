import { z } from 'zod';
export const briefSchema=z.object({
 id:z.string().uuid(), name:z.string().trim().min(2).max(100), mobile:z.string().trim().regex(/^[0-9+() -]{8,20}$/), email:z.string().trim().email().or(z.literal('')).optional(),
 consent:z.literal(true), answers:z.record(z.string(),z.unknown()), score:z.number().int().min(0).max(100), classification:z.enum(['Hot','Warm','Nurture']), flags:z.array(z.string()).max(8),
});
