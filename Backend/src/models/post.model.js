const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    image: String,
    caption: String
})

const postModel = mongoose.model("post", postSchema);

module.exports = postModel;