class AuthorService {
    constructor(authorRepository) {
        this.authorRepository = authorRepository;
    }

    getAllAuthors = async () => {
        return await this.authorRepository.findAll();
    };

    getAuthorById = async (id) => {
        const author = await this.authorRepository.findById(id);
        if (!author) {
            const error = new Error("Author not found");
            error.status = 404;
            throw error;
        }
        return author;
    };
}

module.exports = AuthorService;