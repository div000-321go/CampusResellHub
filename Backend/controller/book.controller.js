import Product from "../model/book.model.js";
import multer from "multer";
import path from "path";

// Configure multer for image uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'), false);
    }
};

export const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});

export const getProducts = async(req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        console.log("Error: ", error);
        res.status(500).json(error);
    }
};

export const createProduct = async(req, res) => {
    try {
        const { name, price, category, title, description, condition, sellerContact, sellerName } = req.body;
        
        // Get the uploaded file path
        const imagePath = req.file ? `/uploads/${req.file.filename}` : null;
        
        const newProduct = new Product({
            name,
            price,
            category,
            image: imagePath,
            title,
            description,
            condition,
            sellerContact,
            sellerName,
            isAvailable: true
        });
        
        await newProduct.save();
        res.status(201).json({
            message: "Product uploaded successfully",
            product: newProduct
        });
    } catch (error) {
        console.log("Error: ", error);
        res.status(500).json({ message: "Failed to upload product" });
    }
};