const bcrypt = require("bcrypt");
const doctorModel = require("../models/doctor");
const specialtyModel = require("../models/specialty");
const userModel = require("../models/user");
const {
  validateCreateDoctor,
  validateUpdateDoctor,
} = require("../utils/validators");

const doctorPopulate = [
  { path: "user", select: "name" },
  { path: "specialty", select: "name description image" },
];

const getAllDoctors = async (req, res) => {
  const doctors = await doctorModel.find().populate(doctorPopulate);
  res.json(doctors);
};

const getDoctorById = async (req, res) => {
  const doctor = await doctorModel
    .findById(req.params.id)
    .populate(doctorPopulate);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  res.json(doctor);
};

const createDoctor = async (req, res) => {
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
  try {
    user = await userModel.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role: "doctor",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email is already in use" });
    }
    throw error;
  }

  let doctor;
  try {
    doctor = await doctorModel.create({
      user: user._id,
      specialty,
      bio,
      phone,
      fee,
      image,
      availability,
    });
  } catch (error) {
    await userModel.findByIdAndDelete(user._id);
    throw error;
  }

  const populatedDoctor = await doctorModel
    .findById(doctor._id)
    .populate(doctorPopulate);
  res.status(201).json(populatedDoctor);
};

const updateDoctor = async (req, res) => {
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

const deleteDoctor = async (req, res) => {
  const doctor = await doctorModel.findByIdAndDelete(req.params.id);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  res.status(204).send();
};

module.exports = {
  getAllDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor,
};
