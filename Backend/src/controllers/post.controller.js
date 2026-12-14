const { isValidObjectId } = require("mongoose");
const postModel = require("../models/post.model");
const uploadFile = require("../services/storage.service");

const createPost = async (req, res, next) => {
    try {
        if (!req.file) return res.status(400).json({
            message: "Image is required"
        });

        const result = await uploadFile(req.file.buffer);
        const post = await postModel.create({
            user: req.userId,
            image: result.url,
            caption: req.body.caption
        });

        res.status(201).json({
            message: "Post Created", result, post
        });
    } catch (err) {
        next(err);
    }
};

const getPosts = async (req, res, next) => {
    try {
        const data = await postModel.find({ user: req.userId }).sort({ _id: -1 }).lean();
        res.json({
            message: "fetched", data
        });
    } catch (err) {
        next(err);
    }
};

const deletePost = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) return res.status(400).json({
            message: "Invalid ID"
        });

        const post = await postModel.findOneAndDelete({ _id: id, user: req.userId });
        if (!post) return res.status(404).json({
            message: "Post not found"
        });

        res.json({
            message: "Deleted"
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { createPost, getPosts, deletePost };