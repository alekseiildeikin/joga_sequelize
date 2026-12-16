'use strict';

const fs = require('fs').promises;
const path = require('path');
const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const loadModels = async () => {
  const db = {};

  const files = await fs.readdir(__dirname);

  const modelFiles = files.filter(file =>
    !file.startsWith(".") &&
    file !== "index.js" &&
    file.endsWith(".js") &&
    !file.endsWith(".test.js")
  );
  
  for (const file of modelFiles) {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  }

  for (const modelName of Object.keys(db)) {
    if (typeof db[modelName].associate === 'function') {
      db[modelName].associate(db);
    }
  }

  db.sequelize = sequelize;
  db.Sequelize = Sequelize;

  return db;
};

module.exports = loadModels;
