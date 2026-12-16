class ArticleRepository {
    constructor(articleModel) {
        this.articleModel = articleModel;
    }

    findAll = async () => {
        return await this.articleModel.findAll();
    };
}
module.exports = ArticleRepository;