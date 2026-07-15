import { z } from 'zod';

/**
 * Validated environment variables. All values are optional while the Supabase
 * backend is not configured — features that need them must check for presence
 * and degrade gracefully. See `.env.example` and docs/ARCHITECTURE.md.
 *
 * Only `EXPO_PUBLIC_*` variables are available in the client bundle. Never
 * put secrets (service role keys, private tokens) in any env file consumed
 * by the app.
 */
const envSchema = z.object({
  EXPO_PUBLIC_SUPABASE_URL: z.url().optional(),
  EXPO_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),
});

export const env = envSchema.parse({
  EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL || undefined,
  EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || undefined,
});
