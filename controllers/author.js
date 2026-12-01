const Sequelize = require('sequelize');
const sequelize = new Sequelize('mysql://root:qwerty@localhost:3306/joga_sequelize');

const models = require('../models');

const Article = require('../models/article')(sequelize, Sequelize.DataTypes);
const Author = require('../models/author')(sequelize, Sequelize.DataTypes);

const getAllArticlesByAuthor = (req, res) => {
    const authorId = req.params.id;
    models.Article.findAll({ where: { author_id: req.params.id }, include: [{ model: models.Author }] })
    .then(articles => {
        if (!articles || articles.length === 0) {
            return res.status(404).json({ message: 'No articles found for this author' });
        }
        return res.status(200).json({ articles });
    })
    .catch(error => {
        return res.status(500).send(error.message);
    });
};

module.exports = {
    getAllArticlesByAuthor
};