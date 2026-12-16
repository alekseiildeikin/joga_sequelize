class AuthorRepository {
    constructor(authorModel, articleModel) {
        this.authorModel = authorModel;
        this.articleModel = articleModel;
    }

    findAll = async () => {
        return await this.authorModel.findAll();
    };

    findById = async (id) => {
        return await this.authorModel.findByPk(id, {
            include: [
                {
                    model: this.articleModel,
                    as: 'articles'
                }
            ]
        });
    };
}

module.exports = AuthorRepository;