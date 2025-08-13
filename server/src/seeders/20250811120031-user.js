export default {
  // Define the migration for inserting sample data into the Users table
  up: async (queryInterface, Sequelize) => {
    // Insert a sample user into the Users table
    await queryInterface.bulkInsert("Users", [
      {
        name: "Anom",
        email: "anomwarbhuvan91.com",
        phone: "3546787564536476",
        password: "xyz321",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  // Define the migration for deleting all data from the Users table
  down: async (queryInterface , Sequelize ) => {
    // Delete all rows from the Users table
    await queryInterface.bulkDelete("Users", null, {});
  },
};
