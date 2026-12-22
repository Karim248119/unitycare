import { z } from "zod";
import { UserDoc } from "../models/user";
import { SpecialtyDoc } from "../models/specialty";
import { DoctorDoc } from "../models/doctor";
import { APPOINTMENT_STATUS, AppointmentDoc } from "../models/appointment";
import { ROLES } from "../types/roles";

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid id");
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:MM");
const appointmentDate = z
  .union([z.string().min(1), z.date()])
  .pipe(z.coerce.date());

//user
const registerSchema = z.object({
  name: z
    .string({ error: "Name is required" })
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(100, "Name must be at most 100 characters"),
  email: z
    .string({ error: "Email is required" })
    .trim()
    .email("Invalid email address")
    .transform((email) => email.toLowerCase()),
  password: z
    .string({ error: "Password is required" })
    .min(6, "Password must be at least 6 characters")
    .max(128, "Password must be at most 128 characters"),
});

const loginSchema = z.object({
  email: z
    .string({ error: "Email is required" })
    .trim()
    .email("Invalid email address")
    .transform((email) => email.toLowerCase()),
  password: z
    .string({ error: "Password is required" })
    .min(1, "Password is required")
    .max(128, "Password must be at most 128 characters"),
});

const createUserSchema = registerSchema.extend({
  role: z.enum(ROLES).optional(),
});
const updateUserSchema = createUserSchema.partial();

const validateRegister = (data: UserDoc) => registerSchema.safeParse(data);
const validateLogin = (data: UserDoc) => loginSchema.safeParse(data);
const validateCreateUser = (data: UserDoc) => createUserSchema.safeParse(data);
const validateUpdateUser = (data: UserDoc) => updateUserSchema.safeParse(data);

//speciality

const specialtySchema = z.object({
  name: z.string().trim().min(2).max(60),
  description: z.string().trim().max(500).optional(),
  image: z.string().trim().optional(),
});

const updateSpecialtySchema = specialtySchema.partial();

const validateSpecialty = (data: SpecialtyDoc) =>
  specialtySchema.safeParse(data);
const validateUpdateSpecialty = (data: SpecialtyDoc) =>
  updateSpecialtySchema.safeParse(data);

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

const validateCreateDoctor = (data: DoctorDoc) =>
  createDoctorSchema.safeParse(data);
const validateUpdateDoctor = (data: DoctorDoc) =>
  updateDoctorSchema.safeParse(data);

//appointment

const appointmentFields = {
  patient: objectId,
  doctor: objectId,
  start: appointmentDate,
  end: appointmentDate,
  status: z.enum(APPOINTMENT_STATUS),
  notes: z.string().trim().max(500),
};

const createAppointmentSchema = z
  .object({
    patient: appointmentFields.patient,
    doctor: appointmentFields.doctor,
    start: appointmentFields.start,
    end: appointmentFields.end,
    notes: appointmentFields.notes.optional(),
  })
  .refine((appointment) => appointment.end > appointment.start, {
    path: ["end"],
    message: "End must be after start",
  });

const updateAppointmentSchema = z
  .object(appointmentFields)
  .partial()
  .refine(
    (appointment) =>
      !appointment.start ||
      !appointment.end ||
      appointment.end > appointment.start,
    {
      path: ["end"],
      message: "End must be after start",
    },
  );

const validateCreateAppointment = (data: AppointmentDoc) =>
  createAppointmentSchema.safeParse(data);
const validateUpdateAppointment = (data: AppointmentDoc) =>
  updateAppointmentSchema.safeParse(data);

export {
  validateRegister,
  validateLogin,
  validateCreateUser,
  validateUpdateUser,
  validateSpecialty,
  validateUpdateSpecialty,
  validateCreateDoctor,
  validateUpdateDoctor,
  validateCreateAppointment,
  validateUpdateAppointment,
};
