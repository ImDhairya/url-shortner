import {xid, z} from "zod";

export const signupPostRequestBodySchema = z.object({
  firstname: z.string(),
  lastname: z.string().optional(),
  email: z.email(),
  password: z.string().min(3).max(50),
});

export const loginPostRequestBodySchema = z.object({
  email: z.string(),
  password: z.string(),
});

export const shortnUrlRequestBodySchema = z.object({
  url: z.url(),
  shortUrl: z.string().optional(),
});
