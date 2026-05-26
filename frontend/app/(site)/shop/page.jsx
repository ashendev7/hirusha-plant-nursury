"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import PlantCard from "@/components/PlantCard";
import plants from "@/data/plants";

const categories = [
  "All",
  "Flower Plants",
  "Fruit Plants",
  "Decorative Plants",
  "Medicinal Plants",
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPlants =
    selectedCategory === "All"
      ? plants
      : plants.filter(
          plant => plant.category === selectedCategory
        );

  return (
    <>
      <Navbar />

      <main className="bg-green-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-16">
          
          {/* Title */}
          <h1 className="text-4xl font-bold text-green-900">
            Our Plants 🌿
          </h1>
          <p className="text-gray-600 mt-2">
            Choose from our healthy and fresh plants
          </p>

          {/* Categories */}
          <div className="flex flex-wrap gap-3 mt-8">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition
                  ${
                    selectedCategory === category
                      ? "bg-green-700 text-white"
                      : "bg-white text-gray-700 hover:bg-green-100"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Plants Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            {filteredPlants.map(plant => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
