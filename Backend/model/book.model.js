import mongoose from "mongoose";

const productSchema = mongoose.Schema({
    name: String,
    price: Number,
    category: String, // Electronics, Textbooks, Furniture, Clothing, etc.
    image: String,
    title: String,
    description: String,
    condition: String, // New, Like New, Good, Fair
    sellerContact: String,
    sellerName: String,
    isAvailable: {
        type: Boolean,
        default: true
    }
});
const Product = mongoose.model("Product", productSchema);

export default Product;