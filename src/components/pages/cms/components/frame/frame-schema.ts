import * as z from "zod";

export const frameSchema = z.object({
  name: z.string().min(1, { message: "Frame name is required" }),
  width: z.coerce.number().min(1, { message: "Width must be greater than 0" }),
  height: z.coerce.number().min(1, { message: "Height must be greater than 0" }),
  image: z.any().optional(),
});

export type FrameFormValues = z.infer<typeof frameSchema>;
