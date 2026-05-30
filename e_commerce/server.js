const express = require("express");
const mongoose = require("mongoose");

const Product = require("./models/Product");
const Order = require("./models/Order");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
.then(() => console.log("Database Connected!"))
.catch(err => console.log(err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});