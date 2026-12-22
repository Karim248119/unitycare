import type { Request, Response } from "express";
import appointmentModel from "../models/appointment";
import doctorModel from "../models/doctor";
import userModel from "../models/user";
import {
  validateCreateAppointment,
  validateUpdateAppointment,
} from "../utils/validators";

const appointmentPopulate = [
  { path: "patient", select: "name email" },
  { path: "doctor", populate: { path: "user", select: "name email" } },
];

const getAllAppointments = async (_req: Request, res: Response) => {
  const appointments = await appointmentModel
    .find()
    .populate(appointmentPopulate);
  res.json(appointments);
};

const getAppointmentById = async (req: Request, res: Response) => {
  const appointment = await appointmentModel
    .findById(req.params.id)
    .populate(appointmentPopulate);
  if (!appointment) {
    return res.status(404).json({ message: "Appointment not found" });
  }
  res.json(appointment);
};

const createAppointment = async (req: Request, res: Response) => {
  const result = validateCreateAppointment(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.issues });
  }

  const { patient, doctor, ...appointmentData } = result.data;
  const patientExists = await userModel.exists({
    _id: patient,
    role: "patient",
  });
  if (!patientExists) {
    return res.status(400).json({ message: "Patient not found" });
  }
  const doctorExists = await doctorModel.exists({ _id: doctor });
  if (!doctorExists) {
    return res.status(400).json({ message: "Doctor not found" });
  }

  const appointment = await appointmentModel.create({
    patient,
    doctor,
    ...appointmentData,
  });
  await appointment.populate(appointmentPopulate);
  res.status(201).json(appointment);
};

const updateAppointment = async (req: Request, res: Response) => {
  const result = validateUpdateAppointment(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.issues });
  }
  if (Object.keys(result.data).length === 0) {
    return res.status(400).json({ message: "No fields to update" });
  }

  const appointment = await appointmentModel.findById(req.params.id);
  if (!appointment) {
    return res.status(404).json({ message: "Appointment not found" });
  }

  if (result.data.patient) {
    const patientExists = await userModel.exists({
      _id: result.data.patient,
      role: "patient",
    });
    if (!patientExists) {
      return res.status(400).json({ message: "Patient not found" });
    }
  }
  if (result.data.doctor) {
    const doctorExists = await doctorModel.exists({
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

const deleteAppointment = async (req: Request, res: Response) => {
  const appointment = await appointmentModel.findByIdAndDelete(req.params.id);
  if (!appointment) {
    return res.status(404).json({ message: "Appointment not found" });
  }
  res.status(204).send();
};

export {
  getAllAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment,
};