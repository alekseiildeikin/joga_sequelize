'use strict';

const author = require('../models/author');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.bulkInsert('Articles', [
        {
          name: 'Introduction to Ashtanga',
          slug: 'introduction-to-ashtanga',
          image: 'ashtanga.jpg',
          body: 'This is a simple introduction to Ashtanga yoga...',
          published: '2020-01-08 15:02:41',
          author_id: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        }]),
      queryInterface.bulkInsert('Articles', [
        {
          name: 'Morning vinyasa flow routine',
          slug: 'morning-vinyasa-flow-routine',
          image: 'vinyasa.jpg',
          body: 'A great way to start your day with movement and mindfulness...',
          published: '2020-04-14 15:02:41',
          author_id: 3,
          createdAt: new Date(),
          updatedAt: new Date(),
        }]),
      queryInterface.bulkInsert('Articles', [
        {
          name: 'Secrets of a yoga teacher',
          slug: 'secrets-of-a-yoga-teacher',
          image: 'yoga-teacher.jpg',
          body: 'Learn the tips and tricks from an experienced yoga instructor...',
          published: '2060-05-28 15:02:55',
          author_id: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        }]),
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Articles', null, {}); 
  }
};
