'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return Promise.all([
    queryInterface.changeColumn('Authors', 'id', {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    }),
    queryInterface.changeColumn('Authors', 'name', {
      type: Sequelize.STRING,
      allowNull: true
    }),
  ]);
},

  async down (queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.dropTable('Authors')
    ]);
  }
};
