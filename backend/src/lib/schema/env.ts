import { z } from "zod";
import "dotenv/config";

const envSchema = z.object({
  DATABASE_URL: z.url(),
  PORT: z.coerce.number(),

});

const _env = envSchema.parse(process.env);

export const env = _env;
