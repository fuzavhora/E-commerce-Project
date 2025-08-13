const userRepository = require("../repository/user.repository");

const createUser = async (data: any) => {
  let user = await userRepository.findUserByEmail(data.email);

  if (user) {
    return {
      success: false,
      message: "User already exists",
    };
  }

  user = await userRepository.createUser(data);
  return user;
};

const userServices = {
  createUser,
};

module.exports = userServices;
