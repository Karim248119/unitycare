"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUpdateAppointment = exports.validateCreateAppointment = exports.validateUpdateDoctor = exports.validateCreateDoctor = exports.validateUpdateSpecialty = exports.validateSpecialty = exports.validateUpdateUser = exports.validateCreateUser = exports.validateLogin = exports.validateRegister = void 0;
const zod_1 = require("zod");
const appointment_1 = require("../models/appointment");
const roles_1 = require("../types/roles");
const objectId = zod_1.z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid id");
const time = zod_1.z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:MM");
const appointmentDate = zod_1.z
    .union([zod_1.z.string().min(1), zod_1.z.date()])
    .pipe(zod_1.z.coerce.date());
//user
const registerSchema = zod_1.z.object({
    name: zod_1.z
        .string({ error: "Name is required" })
        .trim()
        .min(3, "Name must be at least 3 characters")
        .max(100, "Name must be at most 100 characters"),
    email: zod_1.z
        .string({ error: "Email is required" })
        .trim()
        .email("Invalid email address")
        .transform((email) => email.toLowerCase()),
    password: zod_1.z
        .string({ error: "Password is required" })
        .min(6, "Password must be at least 6 characters")
        .max(128, "Password must be at most 128 characters"),
});
const loginSchema = zod_1.z.object({
    email: zod_1.z
        .string({ error: "Email is required" })
        .trim()
        .email("Invalid email address")
        .transform((email) => email.toLowerCase()),
    password: zod_1.z
        .string({ error: "Password is required" })
        .min(1, "Password is required")
        .max(128, "Password must be at most 128 characters"),
});
const createUserSchema = registerSchema.extend({
    role: zod_1.z.enum(roles_1.ROLES).optional(),
});
const updateUserSchema = createUserSchema.partial();
const validateRegister = (data) => registerSchema.safeParse(data);
exports.validateRegister = validateRegister;
const validateLogin = (data) => loginSchema.safeParse(data);
exports.validateLogin = validateLogin;
const validateCreateUser = (data) => createUserSchema.safeParse(data);
exports.validateCreateUser = validateCreateUser;
const validateUpdateUser = (data) => updateUserSchema.safeParse(data);
exports.validateUpdateUser = validateUpdateUser;
//speciality
const specialtySchema = zod_1.z.object({
    name: zod_1.z.string().trim().min(2).max(60),
    description: zod_1.z.string().trim().max(500).optional(),
    image: zod_1.z.string().trim().optional(),
});
const updateSpecialtySchema = specialtySchema.partial();
const validateSpecialty = (data) => specialtySchema.safeParse(data);
exports.validateSpecialty = validateSpecialty;
const validateUpdateSpecialty = (data) => updateSpecialtySchema.safeParse(data);
exports.validateUpdateSpecialty = validateUpdateSpecialty;
//doctor
const createDoctorSchema = zod_1.z.object({
    name: zod_1.z.string().trim().min(3).max(100),
    email: zod_1.z
        .string()
        .trim()
        .email()
        .transform((e) => e.toLowerCase()),
    password: zod_1.z.string().min(8).max(128),
    specialty: objectId,
    bio: zod_1.z.string().trim().max(1000).optional(),
    phone: zod_1.z.string().trim().optional(),
    fee: zod_1.z.number().min(0).optional(),
    image: zod_1.z.string().trim().url().optional(),
    availability: zod_1.z
        .array(zod_1.z.object({ day: zod_1.z.number().int().min(0).max(6), start: time, end: time }))
        .optional(),
});
// في التعديل: بيانات الـ profile بس (الحساب نفسه من /api/users)
const updateDoctorSchema = createDoctorSchema
    .omit({ name: true, email: true, password: true })
    .partial();
const validateCreateDoctor = (data) => createDoctorSchema.safeParse(data);
exports.validateCreateDoctor = validateCreateDoctor;
const validateUpdateDoctor = (data) => updateDoctorSchema.safeParse(data);
exports.validateUpdateDoctor = validateUpdateDoctor;
//appointment
const appointmentFields = {
    patient: objectId,
    doctor: objectId,
    start: appointmentDate,
    end: appointmentDate,
    status: zod_1.z.enum(appointment_1.APPOINTMENT_STATUS),
    notes: zod_1.z.string().trim().max(500),
};
const createAppointmentSchema = zod_1.z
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
const updateAppointmentSchema = zod_1.z
    .object(appointmentFields)
    .partial()
    .refine((appointment) => !appointment.start ||
    !appointment.end ||
    appointment.end > appointment.start, {
    path: ["end"],
    message: "End must be after start",
});
const validateCreateAppointment = (data) => createAppointmentSchema.safeParse(data);
exports.validateCreateAppointment = validateCreateAppointment;
const validateUpdateAppointment = (data) => updateAppointmentSchema.safeParse(data);
exports.validateUpdateAppointment = validateUpdateAppointment;
