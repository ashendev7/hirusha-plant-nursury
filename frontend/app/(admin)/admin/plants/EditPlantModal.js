"use client";

import { useState, useEffect } from "react";
import { X, Upload, Plus, AlertCircle } from "lucide-react";

export default function EditPlantModal({
  isOpen,
  onClose,
  plant,
  onPlantUpdated,
}) {
  const [loading, setLoading] = useState(false);

  // Data States
  const [formData, setFormData] = useState({ name: "", category: "", price: "" });
  const [currentMainImage, setCurrentMainImage] = useState("");
  const [currentImages, setCurrentImages] = useState([]);

  // File Selection States
  const [newMainFile, setNewMainFile] = useState(null);
  const [newExtraFiles, setNewExtraFiles] = useState([]);

  // Constraint
  const MAX_IMAGES = 2;
  const remainingSlots = MAX_IMAGES - newExtraFiles.length;

  // ✅ Fetch plant details when modal opens
  useEffect(() => {
    if (isOpen && plant?.id) {
      setNewMainFile(null);
      setNewExtraFiles([]);

      const fetchPlantDetails = async () => {
        try {
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/plants/${plant.id}`
          );

          const data = await res.json();

          setFormData({
            name: data.name || "",
            category: data.category || "",
            price: data.price || "",
          });

          setCurrentMainImage(data.main_image || "");
          setCurrentImages(data.images || []);
        } catch (error) {
          console.error("Failed to fetch plant details", error);
        }
      };

      fetchPlantDetails();
    }
  }, [isOpen, plant]);

  if (!isOpen || !plant) return null;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Add new extra files with max 2
  const handleAddExtraFiles = (files) => {
    if (!files || files.length === 0) return;

    if (remainingSlots <= 0) {
      alert(`You can only add a maximum of ${MAX_IMAGES} photos.`);
      return;
    }

    const filesToAdd = Array.from(files).slice(0, remainingSlots);
    setNewExtraFiles((prev) => [...prev, ...filesToAdd]);

    if (files.length > remainingSlots) {
      alert(`Only the first ${remainingSlots} file(s) were added due to the limit.`);
    }
  };

  // ✅ Upload one image file
  const uploadOneImage = async (file) => {
    const fd = new FormData();
    fd.append("image", file);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/upload`, {
      method: "POST",
      body: fd,
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Image upload failed");
    }

    return data.imagePath; // ex: /images/123.jpg
  };

  // ✅ Submit (UPDATED to match backend updatePlant)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ 1) Main image update
      let finalMainImage = currentMainImage;
      if (newMainFile) {
        finalMainImage = await uploadOneImage(newMainFile);
      }

      // ✅ 2) Upload new optional images (if selected)
      let uploadedExtraPaths = [];
      if (newExtraFiles.length > 0) {
        uploadedExtraPaths = await Promise.all(
          newExtraFiles.map((file) => uploadOneImage(file))
        );
      }

      // ✅ 3) Decide final optional images
      // ✅ If user selects new images -> replace existing gallery
      // ✅ Else keep current images
      let finalImages =
        uploadedExtraPaths.length > 0 ? uploadedExtraPaths : currentImages;

      // limit optional images
      finalImages = (finalImages || []).slice(0, MAX_IMAGES);

      // ✅ 4) Update Plant in one request
      const updateRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/plants/${plant.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            category: formData.category,
            price: formData.price,
            main_image: finalMainImage,
            images: finalImages,
          }),
        }
      );

      const updateData = await updateRes.json();

      if (!updateRes.ok) {
        throw new Error(updateData.message || "Failed to update plant");
      }

      alert("✅ Plant updated successfully!");
      onPlantUpdated();
      onClose();
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-10">
          <h2 className="text-2xl font-bold text-green-900">Edit Plant ✏️</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-8 space-y-8">
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Name
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>
                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price
              </label>
              <input
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
                required
              />
            </div>

            <hr className="border-gray-100" />

            {/* Main Image */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-3">
                Main Image (Cover)
              </label>

              <div className="flex items-start gap-6">
                <div className="relative w-40 h-40 rounded-2xl overflow-hidden border border-gray-200 shrink-0">
                  <img
  src={
    newMainFile
      ? URL.createObjectURL(newMainFile)
      : `${process.env.NEXT_PUBLIC_API_URL}${currentMainImage}`
  }
  className="w-full h-full object-cover"
  alt="Main Preview"
/>

                </div>

                <div className="flex-1">
                  <label className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-green-200 rounded-xl h-40 hover:bg-green-50 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setNewMainFile(e.target.files[0])}
                    />
                    <Upload className="text-green-600 mb-2" size={24} />
                    <span className="text-sm text-green-700 font-medium">
                      Change Cover Image
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Optional Images */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-bold text-gray-800">
                  Additional Images Gallery (Optional)
                </label>
                <span className="text-xs font-medium text-gray-500 flex items-center gap-1">
                  {remainingSlots === 0 && (
                    <AlertCircle size={14} className="text-amber-500" />
                  )}
                  You can add {remainingSlots} more photos.
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {/* Existing images (removable) */}
                {currentImages.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="relative group aspect-square rounded-xl overflow-hidden border border-gray-200"
                  >
                    <img
                      src={`${process.env.NEXT_PUBLIC_API_URL}${imgUrl}`}
                      alt={`gallery-${idx}`}
                      className="w-full h-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setCurrentImages((prev) =>
                          prev.filter((_, i) => i !== idx)
                        )
                      }
                      className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition shadow-md"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}

                {/* New Selected Images */}
                {newExtraFiles.map((file, idx) => (
                  <div
                    key={`new-${idx}`}
                    className="relative aspect-square rounded-xl overflow-hidden border-2 border-blue-400 shadow-sm"
                  >
                    <img
                      src={URL.createObjectURL(file)}
                      alt="new-preview"
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute bottom-0 inset-x-0 bg-blue-500/80 text-white text-[10px] font-bold text-center py-1">
                      NEW
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setNewExtraFiles((prev) =>
                          prev.filter((_, i) => i !== idx)
                        )
                      }
                      className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors shadow-sm"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}

                {/* Add new */}
                {remainingSlots > 0 && (
                  <label className="cursor-pointer flex flex-col items-center justify-center aspect-square border-2 border-dashed border-green-300 rounded-xl hover:bg-green-50 hover:border-green-500 transition-all group">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleAddExtraFiles(e.target.files)}
                    />
                    <div className="bg-green-100 text-green-600 p-3 rounded-full mb-2 group-hover:bg-green-200 transition-colors">
                      <Plus size={24} />
                    </div>
                    <span className="text-xs text-green-700 font-bold">
                      Add New
                    </span>
                  </label>
                )}
              </div>

              {remainingSlots === 0 && (
                <p className="text-xs text-amber-600 mt-2 bg-amber-50 p-2 rounded-lg border border-amber-100 flex items-center gap-2">
                  <AlertCircle size={16} />
                  Limit reached. Remove a new photo to add more.
                </p>
              )}
            </div>

            {/* Footer */}
            <div className="pt-4 border-t flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-xl font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-green-700 text-white rounded-xl font-bold hover:bg-green-800 disabled:opacity-60 shadow-lg flex items-center gap-2 transition-all"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
