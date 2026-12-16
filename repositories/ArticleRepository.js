class ArticleRepository {
    constructor(articleModel) {
        this.articleModel = articleModel;
    }

    findAll = async () => {
        return await this.articleModel.findAll();
    };

    findBySlug = async (slug) => {
        return await this.articleModel.findOne({ where: { slug } });
    }
}
module.exports = ArticleRepository;