const express = require("express");
const cors = require("cors");
const postRoutes = require("./routes/post.routes");
const errorHandler = require("./middlewares/error.middleware");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const auth = require("./middlewares/auth.middleware");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/auth", authRoutes);
app.use("/", auth, postRoutes);
app.use(errorHandler);

module.exports = app;