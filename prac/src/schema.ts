import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(3, "Name бояд камаш 3 ҳарф бошад"),
});

export const loginSchema = z.object({
  email: z.string().email("Email нодуруст аст"),
  password: z.string().min(4, "Парол бояд камаш 4 ҳарф бошад"),
});

export type ProductForm = z.infer<typeof productSchema>;
export type LoginForm = z.infer<typeof loginSchema>;

export type Product = {
  id: number | string;
  name: string;
};