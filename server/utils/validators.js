const { z } = require("zod");
const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid id");
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:MM");

//user
const registerSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(100, "Name must be at most 100 characters"),
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email("Invalid email address")
    .transform((email) => email.toLowerCase()),
  password: z
    .string({ required_error: "Password is required" })
    .min(6, "Password must be at least 6 characters")
    .max(128, "Password must be at most 128 characters"),
});

const loginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email("Invalid email address")
    .transform((email) => email.toLowerCase()),
  password: z
    .string({ required_error: "Password is required" })
    .min(1, "Password is required")
    .max(128, "Password must be at most 128 characters"),
});

const createUserSchema = registerSchema;
const updateUserSchema = createUserSchema.partial();

const validateRegister = (data) => registerSchema.safeParse(data);
const validateLogin = (data) => loginSchema.safeParse(data);
const validateCreateUser = (data) => createUserSchema.safeParse(data);
const validateUpdateUser = (data) => updateUserSchema.safeParse(data);

//speciality

const specialtySchema = z.object({
  name: z.string().trim().min(2).max(60),
  description: z.string().trim().max(500).optional(),
  image: z.string().trim().optional(),
});

const updateSpecialtySchema = specialtySchema.partial();

const validateSpecialty = (data) => specialtySchema.safeParse(data);
const validateUpdateSpecialty = (data) => updateSpecialtySchema.safeParse(data);

//doctor

const createDoctorSchema = z.object({
  name: z.string().trim().min(3).max(100),
  email: z
    .string()
    .trim()
    .email()
    .transform((e) => e.toLowerCase()),
  password: z.string().min(8).max(128),
  specialty: objectId,
  bio: z.string().trim().max(1000).optional(),
  phone: z.string().trim().optional(),
  fee: z.number().min(0).optional(),
  image: z.string().trim().url().optional(),
  availability: z
    .array(
      z.object({ day: z.number().int().min(0).max(6), start: time, end: time }),
    )
    .optional(),
});

// في التعديل: بيانات الـ profile بس (الحساب نفسه من /api/users)
const updateDoctorSchema = createDoctorSchema
  .omit({ name: true, email: true, password: true })
  .partial();

const validateCreateDoctor = (data) => createDoctorSchema.safeParse(data);
const validateUpdateDoctor = (data) => updateDoctorSchema.safeParse(data);

module.exports = {
  validateRegister,
  validateLogin,
  validateCreateUser,
  validateUpdateUser,
  validateSpecialty,
  validateUpdateSpecialty,
  validateCreateDoctor,
  validateUpdateDoctor,
};
