import { z } from "zod";

export const strongPassword = z
  .string()
  .min(10, "Le mot de passe doit comporter 10 caractères minimum.")
  .regex(/[A-Z]/, "Le mot de passe doit contenir une majuscule.")
  .regex(/[a-z]/, "Le mot de passe doit contenir une minuscule.")
  .regex(/[0-9]/, "Le mot de passe doit contenir un chiffre.");
