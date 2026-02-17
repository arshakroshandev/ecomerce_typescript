import { z } from "zod";

export const createOrderSchema = z.object({
  body: z.object({
    user: z.string().min(1),
    items: z
      .array(
        z.object({ product: z.string().min(1), amount: z.number().positive() }),
      )
      .min(1),
    total: z.number().positive(),
  }),
});

export type createOrderInput = z.infer<typeof createOrderSchema>["body"];
