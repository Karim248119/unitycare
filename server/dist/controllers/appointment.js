"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAppointment = exports.updateAppointment = exports.createAppointment = exports.getAppointmentById = exports.getAllAppointments = void 0;
const appointment_1 = __importDefault(require("../models/appointment"));
const doctor_1 = __importDefault(require("../models/doctor"));
const user_1 = __importDefault(require("../models/user"));
const validators_1 = require("../utils/validators");
const appointmentPopulate = [
    { path: "patient", select: "name email" },
    { path: "doctor", populate: { path: "user", select: "name email" } },
];
const getAllAppointments = async (_req, res) => {
    const appointments = await appointment_1.default
        .find()
        .populate(appointmentPopulate);
    res.json(appointments);
};
exports.getAllAppointments = getAllAppointments;
const getAppointmentById = async (req, res) => {
    const appointment = await appointment_1.default
        .findById(req.params.id)
        .populate(appointmentPopulate);
    if (!appointment) {
        return res.status(404).json({ message: "Appointment not found" });
    }
    res.json(appointment);
};
exports.getAppointmentById = getAppointmentById;
const createAppointment = async (req, res) => {
    const result = (0, validators_1.validateCreateAppointment)(req.body);
    if (!result.success) {
        return res.status(400).json({ errors: result.error.issues });
    }
    const { patient, doctor, ...appointmentData } = result.data;
    const patientExists = await user_1.default.exists({
        _id: patient,
        role: "patient",
    });
    if (!patientExists) {
        return res.status(400).json({ message: "Patient not found" });
    }
    const doctorExists = await doctor_1.default.exists({ _id: doctor });
    if (!doctorExists) {
        return res.status(400).json({ message: "Doctor not found" });
    }
    const appointment = await appointment_1.default.create({
        patient,
        doctor,
        ...appointmentData,
    });
    await appointment.populate(appointmentPopulate);
    res.status(201).json(appointment);
};
exports.createAppointment = createAppointment;
const updateAppointment = async (req, res) => {
    const result = (0, validators_1.validateUpdateAppointment)(req.body);
    if (!result.success) {
        return res.status(400).json({ errors: result.error.issues });
    }
    if (Object.keys(result.data).length === 0) {
        return res.status(400).json({ message: "No fields to update" });
    }
    const appointment = await appointment_1.default.findById(req.params.id);
    if (!appointment) {
        return res.status(404).json({ message: "Appointment not found" });
    }
    if (result.data.patient) {
        const patientExists = await user_1.default.exists({
            _id: result.data.patient,
            role: "patient",
        });
        if (!patientExists) {
            return res.status(400).json({ message: "Patient not found" });
        }
    }
    if (result.data.doctor) {
        const doctorExists = await doctor_1.default.exists({
            _id: result.data.doctor,
        });
        if (!doctorExists) {
            return res.status(400).json({ message: "Doctor not found" });
        }
    }
    appointment.set(result.data);
    await appointment.save();
    await appointment.populate(appointmentPopulate);
    res.json(appointment);
};
exports.updateAppointment = updateAppointment;
const deleteAppointment = async (req, res) => {
    const appointment = await appointment_1.default.findByIdAndDelete(req.params.id);
    if (!appointment) {
        return res.status(404).json({ message: "Appointment not found" });
    }
    res.status(204).send();
};
exports.deleteAppointment = deleteAppointment;
