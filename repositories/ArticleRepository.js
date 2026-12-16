class ArticleRepository {
    constructor(articleModel, authorModel) {
        this.articleModel = articleModel;
        this.authorModel = authorModel;
    }

    findAll = async () => {
        return await this.articleModel.findAll();
    };

    findBySlug = async (slug) => {
        return await this.articleModel.findOne({ where: { slug }, include: [ { model: this.authorModel, as: 'author', attributes: ['id', 'name'] } ] });
    }
}
module.exports = ArticleRepository;