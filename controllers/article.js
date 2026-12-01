const Sequelize = require('sequelize');
const sequelize = new Sequelize('mysql://root:qwerty@localhost:3306/joga_sequelize');

const models = require('../models');

const Article = require('../models/article')(sequelize, Sequelize.DataTypes);

const getAllArticles = (req, res) => {
    models.Article.findAll()
    .then(articles => {
        console.log(articles);
        return res.status(200).json({articles});
    })
    .catch(error => {
        return res.status(500).send(error.message);
    });
};

const getArticleBySlug = (req, res) => {
    const slug = req.params.slug;
    models.Article.findOne({ where: { slug: req.params.slug }, include: [{ model: models.Author }, { model: models.Tags, through: { model: models.ArticleTags } }] })
    .then(article => {
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }
        return res.status(200).json({ article });
    })
    .catch(error => {
        return res.status(500).send(error.message);
    });
};

module.exports = {
    getAllArticles,
    getArticleBySlug
};