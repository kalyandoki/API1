const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// DB
connectDB();

// test api
app.get("/", (req, res) => {
  res.send("API Working...");
});

// routes
const productRoute = require("./routes/productRoutes");
app.use("/api/products", productRoute);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
