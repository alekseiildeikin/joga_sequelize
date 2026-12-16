class ArticleService {
    constructor(articleRepository) {
        this.articleRepository = articleRepository;
    }

    async getAllArticles() {
        return await this.articleRepository.findAll();
    }
}
module.exports = ArticleService;