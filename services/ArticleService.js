class ArticleService {
    constructor(articleRepository) {
        this.articleRepository = articleRepository;
    }

    async getAllArticles() {
        return await this.articleRepository.findAll();
    }

    async getArticleBySlug(slug) {
        return await this.articleRepository.findBySlug(slug);
    }
}
module.exports = ArticleService;