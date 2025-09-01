import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";

function SellProduct() {
  const [authUser] = useAuth();
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('price', parseFloat(data.price));
    formData.append('category', data.category);
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('condition', data.condition);
    formData.append('sellerContact', data.sellerContact || authUser?.contactNumber);
    formData.append('sellerName', authUser?.fullname);
    
    if (selectedFile) {
      formData.append('image', selectedFile);
    }

    try {
      const res = await axios.post("http://localhost:4001/product", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data) {
        toast.success("Product uploaded successfully!");
        reset();
        setImagePreview(null);
        setSelectedFile(null);
        setTimeout(() => {
          navigate("/marketplace");
        }, 1500);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to upload product. Please try again.");
    }
  };

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-28">
        <div className="items-center justify-center text-center">
          <h1 className="text-2xl md:text-4xl font-bold">
            Sell Your <span className="text-pink-500">Products</span>
          </h1>
          <p className="mt-6 text-lg">
            Turn your unused items into cash! Upload your textbooks, electronics, furniture, and more.
          </p>
        </div>

        <div className="flex justify-center mt-12">
          <div className="w-full max-w-2xl">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Product Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Product Name *</label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:text-white"
                  {...register("name", { required: "Product name is required" })}
                />
                {errors.name && (
                  <span className="text-sm text-red-500">{errors.name.message}</span>
                )}
              </div>

              {/* Title/Short Description */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Short Description *</label>
                <input
                  type="text"
                  placeholder="Brief description of the product"
                  className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:text-white"
                  {...register("title", { required: "Short description is required" })}
                />
                {errors.title && (
                  <span className="text-sm text-red-500">{errors.title.message}</span>
                )}
              </div>

              {/* Detailed Description */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Detailed Description</label>
                <textarea
                  placeholder="Provide more details about the product, its condition, usage, etc."
                  className="w-full px-3 py-2 border rounded-md outline-none h-24 dark:bg-slate-800 dark:text-white"
                  {...register("description")}
                />
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Product Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100"
                />
                {imagePreview && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-600 mb-2">Image Preview:</p>
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-md border"
                    />
                  </div>
                )}
              </div>

              {/* Price and Category Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00 (Enter 0 for free items)"
                    className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:text-white"
                    {...register("price", { required: "Price is required", min: 0 })}
                  />
                  {errors.price && (
                    <span className="text-sm text-red-500">{errors.price.message}</span>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Category *</label>
                  <select
                    className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:text-white"
                    {...register("category", { required: "Category is required" })}
                  >
                    <option value="">Select category</option>
                    <option value="Textbooks">Textbooks</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Stationery">Stationery</option>
                    <option value="Sports">Sports & Recreation</option>
                    <option value="Free">Free Items</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.category && (
                    <span className="text-sm text-red-500">{errors.category.message}</span>
                  )}
                </div>
              </div>

              {/* Condition and Contact Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Condition *</label>
                  <select
                    className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:text-white"
                    {...register("condition", { required: "Condition is required" })}
                  >
                    <option value="">Select condition</option>
                    <option value="New">New</option>
                    <option value="Like New">Like New</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Poor">Poor</option>
                  </select>
                  {errors.condition && (
                    <span className="text-sm text-red-500">{errors.condition.message}</span>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Contact Number</label>
                  <input
                    type="tel"
                    placeholder={authUser?.contactNumber || "Enter contact number"}
                    className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-800 dark:text-white"
                    {...register("sellerContact")}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-6">
                <button
                  type="submit"
                  className="bg-pink-500 text-white px-8 py-3 rounded-md hover:bg-pink-700 duration-300 font-medium"
                >
                  Upload Product
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default SellProduct; 