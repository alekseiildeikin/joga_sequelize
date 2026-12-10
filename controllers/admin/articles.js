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

const updateArticle = (req, res) => {
    const articleId = req.params.id;

    if (req.method === 'GET') {
        Promise.all([
            models.Article.findByPk(articleId),
            models.Author.findAll()
        ])
        .then(([article, authors]) => {
            if (!article) {
                return res.status(404).send('Article not found');
            }
            return res.status(200).json({ article, authors });
        })
        .catch(error => {
            return res.status(500).send(error.message);
        });
    } else if (req.method === 'POST') {
        const { name, slug, image, body, author_id } = req.body;

        models.Article.findByPk(articleId)
        .then(article => {
            if (!article) {
                return res.status(404).send('Article not found');
            }
            return article.update({ name, slug, image, body, authorId: author_id });
        })
        .then(article => {
            return res.status(200).json({ article });
        })
        .catch(error => {
            return res.status(500).send(error.message);
        });
    }
};

const deleteArticle = (req, res) => {
    const articleId = req.params.id;

    models.Article.findByPk(articleId)
    .then(article => {
        if (!article) {
            return res.status(404).send('Article not found');
        }
        return article.destroy();
    })
    .then(() => {
        return res.status(200).json({ message: 'Article deleted successfully' });
    })
    .catch(error => {
        return res.status(500).send(error.message);
    });
};

module .exports = {
    createArticle,
    updateArticle,
    deleteArticle
};