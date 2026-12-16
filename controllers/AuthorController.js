class AuthorController {
    constructor(authorService) {
        this.authorService = authorService;
    }

    getAllAuthors = async (req, res, next) => {
        try {
            const authors = await this.authorService.getAllAuthors();
            res.status(200).json({ authors });
        } catch (error) {
            next(error);
        }
    };

    getAuthorById = async (req, res, next) => {
        try {
            const { id } = req.params;
            const author = await this.authorService.getAuthorById(id);
            res.status(200).json({ author });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = AuthorController;