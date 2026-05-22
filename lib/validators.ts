import { z } from "zod";

export const chatSchema = z.object({
  name: z.string().min(2).optional().or(z.literal("")),
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().min(3)
});
