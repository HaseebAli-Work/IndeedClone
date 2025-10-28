import z from "zod";

export type Gender='male'| 'female' |'other';
const GenderSchema = z.union([
  z.literal("male"),
  z.literal("female"),
  z.literal("other"),
]);
export type Status='active'| "offline";
const StatusSchema= z.union([
  z.literal("active"),
  z.literal('offline')
])
export const userFormSchema = z
  .object({
    // id: z.number().nullable().optional(),
    name: z.string().min(1, "Name is required!"),
    email: z
      .string()
      .min(1, "Email is required!")
      // .email("Please enter a valid email address!"),
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Please enter a valid email address!"
      ),
   gender: GenderSchema,
   password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .nullable()
      .optional(),
      status:StatusSchema,
       phone: z
      .number().refine((val)=>val.toString().length===10,{message: "Phone number must be exactly 11 digits",})
      
    // gender_id: z.number({}),
    // roles: z.array(z.number()).min(1, "Please select any role!"),
    // cnic: z.coerce
    //   .string()
    //   .min(1, "CNIC is required!")
    //   .length(13, "CNIC must be exactly 13 digits")
    //   .regex(
    //     /^\d{13}$/,
    //     "CNIC must be exactly 13 digits and contain only numbers"
    //   ),
    // phone: z.string().min(1, 'Contact no is required!').regex(/^\+92\d{10}$/, {
    //     message: "Phone number must be in the format +92xxxxxxxxxx",
    // }),
   
    // education_id: z.number().nullable().optional(),
    // dob: DOBSchema,
    // districts: z
    //   .array(z.number())
    //   .min(1, "Please select at least one district!"),
    // bio: z.string().nullable().nullable().optional(),
    // department_id: z.number({ error: 'Department id is required' }),
    // designation_id: z.number({ error: "Designation is required!" }),
    // profile_image: z.string().nullable().optional(),
    // blood_group_id: z.number().nullable().optional(),
    // status: z.number({ error: "Status is required!" }),
    // report_to_id: z.number().nullable().optional(),
    
  })
// .superRefine((values, ctx) => {
//   if (!values.id && !values.password) {
//     ctx.addIssue({
//       code: z.ZodIssueCode.custom,
//       message: "Password is required",
//       path: ["password"],
//     });
//   }
// });

export type UserFormValuesType = z.infer<typeof userFormSchema>;