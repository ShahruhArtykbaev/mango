const express = require("express");
const mongoose = require("mongoose");

const taskRoutes = require("./routes/tasks");

const app = express();

app.use(express.json());

mongoose.connect("mongodb+srv://shaha:arbuz@cluster0.4e4p8ad.mongodb.net/")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

app.use("/", taskRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});