"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDoctor = exports.updateDoctor = exports.createDoctor = exports.getDoctorById = exports.getAllDoctors = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const doctor_1 = __importDefault(require("../models/doctor"));
const specialty_1 = __importDefault(require("../models/specialty"));
const user_1 = __importDefault(require("../models/user"));
const validators_1 = require("../utils/validators");
const doctorPopulate = [
    { path: "user", select: "name" },
    { path: "specialty", select: "name description image" },
];
const getAllDoctors = async (req, res) => {
    const doctors = await doctor_1.default.find().populate(doctorPopulate);
    res.json(doctors);
};
exports.getAllDoctors = getAllDoctors;
const getDoctorById = async (req, res) => {
    const doctor = await doctor_1.default
        .findById(req.params.id)
        .populate(doctorPopulate);
    if (!doctor)
        return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
};
exports.getDoctorById = getDoctorById;
const createDoctor = async (req, res) => {
    const result = (0, validators_1.validateCreateDoctor)(req.body);
    if (!result.success) {
        return res.status(400).json({ errors: result.error.issues });
    }
    const { name, email, password, specialty, bio, phone, fee, image, availability, } = result.data;
    const specialtyExists = await specialty_1.default.exists({ _id: specialty });
    if (!specialtyExists) {
        return res.status(400).json({ message: "Specialty not found" });
    }
    let user;
    user = await user_1.default.create({
        name,
        email,
        password: await bcrypt_1.default.hash(password, 10),
        role: "doctor",
    });
    let doctor;
    doctor = await doctor_1.default.create({
        user: user._id,
        specialty,
        bio,
        phone,
        fee,
        image,
        availability,
    });
    const populatedDoctor = await doctor_1.default
        .findById(doctor._id)
        .populate(doctorPopulate);
    res.status(201).json(populatedDoctor);
};
exports.createDoctor = createDoctor;
const updateDoctor = async (req, res) => {
    const result = (0, validators_1.validateUpdateDoctor)(req.body);
    if (!result.success) {
        return res.status(400).json({ errors: result.error.issues });
    }
    if (Object.keys(result.data).length === 0) {
        return res.status(400).json({ message: "No fields to update" });
    }
    if (result.data.specialty) {
        const specialtyExists = await specialty_1.default.exists({
            _id: result.data.specialty,
        });
        if (!specialtyExists) {
            return res.status(400).json({ message: "Specialty not found" });
        }
    }
    const doctor = await doctor_1.default
        .findByIdAndUpdate(req.params.id, result.data, {
        new: true,
        runValidators: true,
    })
        .populate(doctorPopulate);
    if (!doctor)
        return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
};
exports.updateDoctor = updateDoctor;
const deleteDoctor = async (req, res) => {
    const doctor = await doctor_1.default.findByIdAndDelete(req.params.id);
    if (!doctor)
        return res.status(404).json({ message: "Doctor not found" });
    res.status(204).send();
};
exports.deleteDoctor = deleteDoctor;
