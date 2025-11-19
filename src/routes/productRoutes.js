// const express = require("express");
// const {
//   createProduct,
//   getProducts,
// } = require("../controllers/productController");

// const router = express.Router();

// router.post("/create", createProduct);
// router.get("/list", getProducts);

// module.exports = router;

const express = require("express");
const {
  createProduct,
  getProducts,
} = require("../controllers/productController");

const upload = require("../config/multer"); // <-- Import

const router = express.Router();

// Upload image + create product
router.post("/create", upload.single("image"), createProduct);

router.get("/list", getProducts);

module.exports = router;
