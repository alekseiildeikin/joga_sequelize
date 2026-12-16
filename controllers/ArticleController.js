class ArticleController {
    constructor(articleService) {
        this.articleService = articleService;
    }

    getAllArticles = async (req, res, next) => {
        try {
            const articles = await this.articleService.getAllArticles();
            res.status(200).json({ articles });
        } catch (error) {
            next(error);
        }
    };

    getArticleBySlug = async (req, res, next) => {
        try {
            const { slug } = req.params;
            const article = await this.articleService.getArticleBySlug(slug);
            if (!article) {
                return res.status(404).json({ message: "Article not found" });
            }
            res.status(200).json({ article });
        } catch (error) {
            next(error);
        }
    };
}
module.exports = ArticleController;