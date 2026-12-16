class ErrorHandler {
    handle = (error, req, res, next) => {
        console.error(error);

        const status = error.status || 500;
        const message = status === 500 ? "Internal Server Error" : error.message;
        res.status(status).json({ message });
    };
}

module.exports = ErrorHandler;