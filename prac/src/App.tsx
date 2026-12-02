import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email нодуруст аст"),
  password: z.string().min(4, "Парол бояд камаш 4 ҳарф бошад"),
});

export const userSchema = z.object({
  name: z.string().min(3, "Name бояд камаш 3 ҳарф бошад"),
  email: z.string().email("Email нодуруст аст"),
  role: z.enum(["admin", "user"]),
  city: z.string().min(2, "City бояд камаш 2 ҳарф бошад"),
  password: z.string().optional(),
});

export type LoginForm = z.infer<typeof loginSchema>;
export type UserForm = z.infer<typeof userSchema>;

export type Product = {
  id: number | string;
  name: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  city: string;
};