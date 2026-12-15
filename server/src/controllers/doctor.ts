import bcrypt from "bcrypt";
import doctorModel from "../models/doctor";
import specialtyModel from "../models/specialty";
import userModel from "../models/user";
import {
  validateCreateDoctor,
  validateUpdateDoctor,
} from "../utils/validators";
import type { Request, Response } from "express";

const doctorPopulate = [
  { path: "user", select: "name" },
  { path: "specialty", select: "name description image" },
];

const getAllDoctors = async (req: Request, res: Response) => {
  const doctors = await doctorModel.find().populate(doctorPopulate);
  res.json(doctors);
};

const getDoctorById = async (req: Request, res: Response) => {
  const doctor = await doctorModel
    .findById(req.params.id)
    .populate(doctorPopulate);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  res.json(doctor);
};

const createDoctor = async (req: Request, res: Response) => {
  const result = validateCreateDoctor(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.issues });
  }

  const {
    name,
    email,
    password,
    specialty,
    bio,
    phone,
    fee,
    image,
    availability,
  } = result.data;
  const specialtyExists = await specialtyModel.exists({ _id: specialty });
  if (!specialtyExists) {
    return res.status(400).json({ message: "Specialty not found" });
  }

  let user;
  user = await userModel.create({
    name,
    email,
    password: await bcrypt.hash(password, 10),
    role: "doctor",
  });

  let doctor;
  doctor = await doctorModel.create({
    user: user._id,
    specialty,
    bio,
    phone,
    fee,
    image,
    availability,
  });
  const populatedDoctor = await doctorModel
    .findById(doctor._id)
    .populate(doctorPopulate);
  res.status(201).json(populatedDoctor);
};

const updateDoctor = async (req: Request, res: Response) => {
  const result = validateUpdateDoctor(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.issues });
  }
  if (Object.keys(result.data).length === 0) {
    return res.status(400).json({ message: "No fields to update" });
  }
  if (result.data.specialty) {
    const specialtyExists = await specialtyModel.exists({
      _id: result.data.specialty,
    });
    if (!specialtyExists) {
      return res.status(400).json({ message: "Specialty not found" });
    }
  }

  const doctor = await doctorModel
    .findByIdAndUpdate(req.params.id, result.data, {
      new: true,
      runValidators: true,
    })
    .populate(doctorPopulate);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  res.json(doctor);
};

const deleteDoctor = async (req: Request, res: Response) => {
  const doctor = await doctorModel.findByIdAndDelete(req.params.id);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  res.status(204).send();
};

export {
  getAllDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor,
};
