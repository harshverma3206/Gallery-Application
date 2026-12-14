const multer = require("multer");

module.exports = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) return cb(null, true);
        cb(Object.assign(new Error("Only images are allowed"), { status: 400 }));
    },
});