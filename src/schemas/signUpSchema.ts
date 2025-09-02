import { z } from "zod";

export const usernameValidation = z
  .string()
  .min(2, "username must have minimum of 2 characters")
  .max(20, "username must have maxmum of 20 characters")
  .regex(/^[a-zA-Z0-9_]+$/, "username must not contains special characters");


export const signUpSchema = z.object({
    username:usernameValidation,
    email: z.string().email({message:"email address is invalid"}),
    password: z.string().min(6, {message: "password must be of 6 characters"})
})