"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function AddPlantModal({ isOpen, onClose, onPlantAdded }) {
  const [imageFile, setImageFile] = useState(null);
  const [imageFile2, setImageFile2] = useState(null);
  const [imageFile3, setImageFile3] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
  });

  const resetForm = () => {
    setForm({
      name: "",
      category: "",
      price: "",
    });

    setImageFile(null);
    setImageFile2(null);
    setImageFile3(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const uploadOneImage = async (file) => {
    const fd = new FormData();
    fd.append("image", file);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/upload`, {
      method: "POST",
      body: fd,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Image upload failed");
    return data.imagePath;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) return alert("Main image is required!");

    setLoading(true);

    try {
      // 1. Upload Main Image
      const mainImagePath = await uploadOneImage(imageFile);

      // 2. Insert Plant
      const plantRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/plants`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            category: form.category,
            price: form.price,
            main_image: mainImagePath,
          }),
        }
      );

      const plantData = await plantRes.json();
      if (!plantRes.ok)
        throw new Error(plantData.message || "Plant insert failed!");

      const plantId = plantData.plantId;

      // 3. Upload Optional Images
      const optionalPaths = [];
      if (imageFile2) optionalPaths.push(await uploadOneImage(imageFile2));
      if (imageFile3) optionalPaths.push(await uploadOneImage(imageFile3));

      // 4. Save Optional Images
      if (optionalPaths.length > 0) {
        await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/plants/${plantId}/images`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ images: optionalPaths }),
          }
        );
      }

      alert("✅ Plant added successfully!");

      // Refresh the parent table and close modal
      onPlantAdded();
      onClose();
      resetForm();

    } catch (err) {
      console.log(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }


  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">

        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-10">
          <h2 className="text-2xl font-bold text-green-900">Add New Plant 🌱</h2>
          <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="name"
                placeholder="Plant Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
                required
              />
              <input
                name="category"
                placeholder="Category"
                value={form.category}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
                required
              />
            </div>

            <input
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
              required
            />

            {/* Main Image */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Main Image *</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                required
              />
              {imageFile && (
                <img src={URL.createObjectURL(imageFile)} className="h-32 rounded-lg object-cover" alt="Preview" />
              )}
            </div>

            {/* Optional Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Optional 2</label>
                <input type="file" accept="image/*" onChange={(e) => setImageFile2(e.target.files[0])} className="w-full text-xs  file:bg-green-50 file:text-green-700 hover:file:bg-green-100" />
                {imageFile2 && (
                  <img src={URL.createObjectURL(imageFile2)} className="h-32 rounded-lg object-cover" alt="Preview" />
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Optional 3</label>
                <input type="file" accept="image/*" onChange={(e) => setImageFile3(e.target.files[0])} className="w-full text-xs  file:bg-green-50 file:text-green-700 hover:file:bg-green-100" />
                {imageFile3 && (
                  <img src={URL.createObjectURL(imageFile3)} className="h-32 rounded-lg object-cover" alt="Preview" />
                )}
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold hover:bg-green-800 disabled:opacity-60 transition-all shadow-lg"
            >
              {loading ? "Uploading..." : "Add Plant"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}