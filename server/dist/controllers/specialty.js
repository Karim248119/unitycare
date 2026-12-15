"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSpecialty = exports.updateSpecialty = exports.createSpecialty = exports.getSpecialtyById = exports.getAllSpecialties = void 0;
const specialty_1 = __importDefault(require("../models/specialty"));
const validators_1 = require("../utils/validators");
const getAllSpecialties = async (req, res) => {
    const specialties = await specialty_1.default.find();
    res.json(specialties);
};
exports.getAllSpecialties = getAllSpecialties;
const getSpecialtyById = async (req, res) => {
    const specialty = await specialty_1.default.findById(req.params.id);
    if (!specialty)
        return res.status(404).json({ message: "Specialty not found" });
    res.json(specialty);
};
exports.getSpecialtyById = getSpecialtyById;
const createSpecialty = async (req, res) => {
    const result = (0, validators_1.validateSpecialty)(req.body);
    if (!result.success) {
        return res.status(400).json({ errors: result.error.flatten() });
    }
    const { name, description, image } = result.data;
    const specialty = await specialty_1.default.create({ name, description, image });
    res.status(201).json(specialty);
};
exports.createSpecialty = createSpecialty;
const updateSpecialty = async (req, res) => {
    const result = (0, validators_1.validateUpdateSpecialty)(req.body);
    if (!result.success) {
        return res.status(400).json({ errors: result.error.flatten() });
    }
    if (Object.keys(result.data).length === 0) {
        return res.status(400).json({ message: "No fields to update" });
    }
    const specialty = await specialty_1.default.findByIdAndUpdate(req.params.id, result.data, { new: true, runValidators: true });
    if (!specialty)
        return res.status(404).json({ message: "Specialty not found" });
    res.json(specialty);
};
exports.updateSpecialty = updateSpecialty;
const deleteSpecialty = async (req, res) => {
    const specialty = await specialty_1.default.findByIdAndDelete(req.params.id);
    if (!specialty)
        return res.status(404).json({ message: "Specialty not found" });
    res.status(204).send();
};
exports.deleteSpecialty = deleteSpecialty;
