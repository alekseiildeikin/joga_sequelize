'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.bulkInsert('Authors', [
        {
          name: 'John Doe',
          createdAt: new Date(),
          updatedAt: new Date(),
        }]),
      queryInterface.bulkInsert('Authors', [
        {
          name: 'Jane Smith',
          createdAt: new Date(),
          updatedAt: new Date(),
        }]),
      queryInterface.bulkInsert('Authors', [
        {
          name: 'Alice Johnson',
          createdAt: new Date(),
          updatedAt: new Date(),
        }]),
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Authors', null, {});
  }
};
