import specialtyModel from "../models/specialty";
import {
  validateSpecialty,
  validateUpdateSpecialty,
} from "../utils/validators";
import type { Request, Response } from "express";

const getAllSpecialties = async (req: Request, res: Response) => {
  const specialties = await specialtyModel.find();
  res.json(specialties);
};

const getSpecialtyById = async (req: Request, res: Response) => {
  const specialty = await specialtyModel.findById(req.params.id);
  if (!specialty)
    return res.status(404).json({ message: "Specialty not found" });
  res.json(specialty);
};

const createSpecialty = async (req: Request, res: Response) => {
  const result = validateSpecialty(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.flatten() });
  }
  const { name, description, image } = result.data;
  const specialty = await specialtyModel.create({ name, description, image });
  res.status(201).json(specialty);
};

const updateSpecialty = async (req: Request, res: Response) => {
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
  if (!specialty)
    return res.status(404).json({ message: "Specialty not found" });
  res.json(specialty);
};

const deleteSpecialty = async (req: Request, res: Response) => {
  const specialty = await specialtyModel.findByIdAndDelete(req.params.id);
  if (!specialty)
    return res.status(404).json({ message: "Specialty not found" });
  res.status(204).send();
};

export {
  getAllSpecialties,
  getSpecialtyById,
  createSpecialty,
  updateSpecialty,
  deleteSpecialty,
};
