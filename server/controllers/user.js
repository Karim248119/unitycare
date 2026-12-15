const userModel = require("../models/user");
const {
  validateCreateUser,
  validateUpdateUser,
} = require("../utils/validators");
const bcrypt = require("bcrypt");

const getAllUsers = async (req, res) => {
  const users = await userModel.find().select("-password");
  res.json(users);
};

const getUserById = async (req, res) => {
  const user = await userModel.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

const createUser = async (req, res) => {
  const result = validateCreateUser(req.body);
  if (!result.success)
    return res.status(400).json({ errors: result.error.issues });

  const { name, email, password, role } = result.data;
  const hashed = await bcrypt.hash(password, 10);
  const user = await userModel.create({ name, email, password: hashed, role });

  res.status(201).json({
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  });
};

const updateUser = async (req, res) => {
  const result = validateUpdateUser(req.body);
  if (!result.success)
    return res.status(400).json({ errors: result.error.issues });

  const data = { ...result.data };
  if (data.password) data.password = await bcrypt.hash(data.password, 10);

  const user = await userModel
    .findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true })
    .select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
};

const deleteUser = async (req, res) => {
  const { id } = req.params;
  if (id === req.user.id) {
    return res
      .status(400)
      .json({ message: "You cannot delete your own account" });
  }
  const user = await userModel.findByIdAndDelete(id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.status(204).send();
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
