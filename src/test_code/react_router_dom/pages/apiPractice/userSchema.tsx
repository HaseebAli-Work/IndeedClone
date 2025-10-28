import * as z from "zod";


const nameRegex = /^[A-Za-z\s]+$/;

export const apiUserSchema = z.object({
  userName: z.string().max(50).regex(nameRegex, "Only letters allowed"),
  email: z.email("Invalid email"),
  role: z.enum([
    "Admin",
    "User",
    "Moderator",
  ]),
});

export type ApiUserForm = z.infer<typeof apiUserSchema>;