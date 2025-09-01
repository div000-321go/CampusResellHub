import express from "express";
import { getProducts, createProduct, upload } from "../controller/book.controller.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/", upload.single('image'), createProduct);

export default router;