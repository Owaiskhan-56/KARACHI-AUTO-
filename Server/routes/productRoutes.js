
import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);

// Signed-in users can manage products
router.post("/",  upload.array("images", 5), createProduct);
router.put("/:id",  upload.array("images", 5), updateProduct);
router.delete("/:id",  deleteProduct);

export default router;
