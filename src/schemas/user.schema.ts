import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().min(1, "Nomi bo'sh bo'lishi mumkin emas"),
  email: z.string().email("Noto'g'ri email manzili"),
  age: z.number().int().min(1, "Yosh musbat butun son bo'lishi kerak"),
});

export const updateUserSchema = z
  .object({
    name: z.string().min(1, "Nomi bo'sh bo'lishi mumkin emas").optional(),
    email: z.string().email("Noto'g'ri email manzili").optional(),
    age: z
      .number()
      .int()
      .min(1, "Yosh musbat butun son bo'lishi kerak")
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Hech qanday maydon yangilanmagan",
  });

export const idParamSchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/, "Id faqat raqam bo'lishi kerak"),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type IdParamInput = z.infer<typeof idParamSchema>;
