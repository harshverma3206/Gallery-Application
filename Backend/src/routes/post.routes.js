const router = require("express").Router();
const upload = require("../middlewares/upload.middleware");
const { createPost, getPosts, deletePost } = require("../controllers/post.controller");

router.post("/create-post", upload.single("image"), createPost);
router.get("/", getPosts);
router.delete("/:id", deletePost);

module.exports = router;