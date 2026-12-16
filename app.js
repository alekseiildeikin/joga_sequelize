const express = require("express");
const ArticleRouter = require("./routes/article");
const ArticleController = require("./controllers/ArticleController");
const ArticleService = require("./services/ArticleService");
const ArticleRepository = require("./repositories/ArticleRepository");

const AuthorRouter = require("./routes/author");
const AuthorController = require("./controllers/AuthorController");
const AuthorService = require("./services/AuthorService");
const AuthorRepository = require("./repositories/AuthorRepository");

const ErrorHandler = require("./middleware/ErrorHandler");

class Application {
    constructor(database) {
        this.database = database;
        this.app = express();
        this.configureMiddleware();
        this.configureRoutes();
        this.configureErrorHandling();
    }

    configureMiddleware() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    configureRoutes() {
        const articleRepository = new ArticleRepository(this.database.Article, this.database.Author);
        const articleService = new ArticleService(articleRepository);
        const articleController = new ArticleController(articleService);
        const articleRouter = new ArticleRouter(articleController);

        const authorRepository = new AuthorRepository(this.database.Author, this.database.Article);
        const authorService = new AuthorService(authorRepository);
        const authorController = new AuthorController(authorService);
        const authorRouter = new AuthorRouter(authorController);

        this.app.use("/", articleRouter.getRouter());
        this.app.use("/", authorRouter.getRouter());
    }

    configureErrorHandling() {
        const errorHandler = new ErrorHandler();
        this.app.use(errorHandler.handle);
    }

    getApp() {
        return this.app;
    }
}

module.exports = Application;