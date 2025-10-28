import * as z from "zod";


const nameRegex = /^[A-Za-z\s]+$/;
const passwordRegex =
  /^(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

export const addressSchema = z.object({
  district: z.string().min(1, "District is required"),
  city: z.string().min(1, "City is required"),
  street: z.string().min(1, "Street is required"),
});

export const userSchema = z.object({
  firstName: z.string().max(50).regex(nameRegex, "Only letters allowed"),
  lastName: z.string().max(50).regex(nameRegex, "Only letters allowed"),
  age: z.coerce.number().min(18).max(60),
  email: z.email("Invalid email"),
  address: addressSchema,
  designation: z.enum([
    "Front-end developer",
    "Back-end developer",
    "Full-stack",
    "Designer",
    "Tester",
  ]),
  password: z.string().regex(
    passwordRegex,
    "≥8 chars, include at least one number & one special character"
  ),
});

export type UserForm = z.infer<typeof userSchema>;