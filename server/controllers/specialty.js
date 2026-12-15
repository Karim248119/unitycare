const specialtyModel = require("../models/specialty");
const {
  validateSpecialty,
  validateUpdateSpecialty,
} = require("../utils/validators");

const getAllSpecialties = async (req, res) => {
  const specialties = await specialtyModel.find();
  res.json(specialties);
};

const getSpecialtyById = async (req, res) => {
  const specialty = await specialtyModel.findById(req.params.id);
  if (!specialty) return res.status(404).json({ message: "Specialty not found" });
  res.json(specialty);
};

const createSpecialty = async (req, res) => {
  const result = validateSpecialty(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.flatten() });
  }
  const { name, description, image } = result.data;
  const specialty = await specialtyModel.create({ name, description, image });
  res.status(201).json(specialty);
};

const updateSpecialty = async (req, res) => {
  const result = validateUpdateSpecialty(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.flatten() });
  }
  if (Object.keys(result.data).length === 0) {
    return res.status(400).json({ message: "No fields to update" });
  }

  const specialty = await specialtyModel.findByIdAndUpdate(
    req.params.id,
    result.data,
    { new: true, runValidators: true },
  );
  if (!specialty) return res.status(404).json({ message: "Specialty not found" });
  res.json(specialty);
};

const deleteSpecialty = async (req, res) => {
  const specialty = await specialtyModel.findByIdAndDelete(req.params.id);
  if (!specialty) return res.status(404).json({ message: "Specialty not found" });
  res.status(204).send();
};

module.exports = {
  getAllSpecialties,
  getSpecialtyById,
  createSpecialty,
  updateSpecialty,
  deleteSpecialty,
};
