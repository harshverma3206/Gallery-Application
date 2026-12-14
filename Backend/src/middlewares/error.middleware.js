module.exports = (err, req, res, next) => {
    console.error(err);
    const status = err.name === "MulterError" ? 400 : err.status || 500;
    res.status(status).json({
        message: status === 500 ? "Server error" : err.message
    });
};