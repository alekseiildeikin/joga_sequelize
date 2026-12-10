const Sequelize = require('sequelize');
const sequelize = new Sequelize('mysql://root:qwerty@localhost:3306/joga_sequelize');

const models = require('../../models');

const Article = require('../../models/article')(sequelize, Sequelize.DataTypes);

const createArticle = (req, res) => {
    let name = req.body.name;
    let slug = req.body.slug;
    let image = req.body.image;
    let body = req.body.body;

    models.Article.create({name, slug, image, body, published: new Date()})
    .then(article => {
        return res.status(201).json({article});
    })
    .catch(error => {
        return res.status(500).send(error.message);
    });
};

module .exports = {
    createArticle
};