import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string().min(3, "Title is required").
    max(100, "Title is too long"),
  description: z.string().min(3, "Description is required").
    max(255, "Description is too long"),
});


export const idParamSchema = z.object({ id: z.uuid() });

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type IdParamInput = z.infer<typeof idParamSchema>;
