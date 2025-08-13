// src/repository/user.repository.ts

// Importing models with CommonJS syntax
const db = require("../models") ;
const { User } = db;

// Create a new user
const createUser = async (data: any) => {
  return await User.create(data);
};

// Find a user by email
const findUserByEmail = async (email: string) => {
  console.log("email : ", email);
  
  return await User.findOne({ where: { email } });
};

// Get all users
const findAllUser = async () => {
  return await User.findAll({});
};

// Find a user by ID
const findById = async (userId: number | string) => {
  return await User.findByPk(userId);
};

const userRepository = {
  createUser,
  findUserByEmail,
  findAllUser,
  findById,
};

export = userRepository;
