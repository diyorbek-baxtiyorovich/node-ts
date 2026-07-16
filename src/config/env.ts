import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce.number().int().min(1).max(65_535).default(3000),
  MONGODB_URI: z.string().min(1, "MONGODB_URI kiritilishi shart"),
  JWT_SECRET: z.string().min(16, "JWT_SECRET kamida 16 belgidan iborat bo'lishi kerak"),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Environment konfiguratsiyasi noto'g'ri", result.error.flatten().fieldErrors);
  throw new Error("Environment konfiguratsiyasi noto'g'ri");
}

export const env = result.data;
